# What Is the Transactional Outbox Pattern? Reliable Events Between Microservices

When `order-service` creates a new order, it needs to save the record in PostgreSQL and publish an `OrderCreated` event to RabbitMQ so `notification-service` can react. Writing to the database and publishing to the broker are two separate network calls. If the database commits and the process crashes before RabbitMQ receives the message, downstream services never learn that the order exists. How do we keep the database state and the outgoing event consistent without distributed transactions?

## Why does writing to the database and broker together fail?

A local database transaction cannot include a message broker like RabbitMQ or Kafka. When application code updates a table and then calls `rabbitTemplate.convertAndSend(...)`, there is a gap between the two operations.

![Dual-write failure vs. Transactional Outbox flow](/images/blog/transactional-outbox-flow-en.svg)

Reversing the order does not fix the gap either. If the service publishes the event first and the database transaction rolls back afterwards, downstream services act on an order that never existed. Relying on two-phase commit (2PC) across a relational database and a message broker adds operational coupling and availability bottlenecks that most microservice architectures avoid. [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html)

## How does the Transactional Outbox pattern work?

The Transactional Outbox pattern turns a dual-write across two systems into a single local ACID transaction. Instead of publishing directly to the broker during the request, the service inserts the event payload into an `outbox_events` table inside the same database and the same transaction as the business state change. Because both writes share one transaction, they commit together or roll back together. [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html)

A separate background relay then reads unpublished rows from the outbox table and delivers them to the message broker. If the service restarts or the broker is temporarily unreachable, the unpublished rows stay safely on disk in PostgreSQL and the relay picks them up on the next run.

## Implementing an outbox table and polling publisher in Spring Boot

In a PostgreSQL-backed Spring Boot service, the outbox table lives alongside the domain tables. Including `next_attempt_at` and `attempts` columns lets the publisher back off when the broker is unavailable, while a partial index keeps polling queries focused on pending rows.

```sql
CREATE TABLE outbox_events (
    event_id uuid PRIMARY KEY,
    aggregate_id uuid NOT NULL,
    event_type varchar(80) NOT NULL,
    exchange_name varchar(100) NOT NULL,
    routing_key varchar(100) NOT NULL,
    payload jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    published_at timestamptz,
    attempts integer NOT NULL DEFAULT 0,
    next_attempt_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_outbox_pending
    ON outbox_events (next_attempt_at, created_at)
    WHERE published_at IS NULL;
```

When the domain service inserts into `orders`, it calls `outbox.append(...)` inside the same transaction. Checking `TransactionSynchronizationManager.isActualTransactionActive()` prevents callers from accidentally writing to the outbox outside a transaction boundary.

```java
public void append(UUID aggregateId, String eventType, String routingKey, Object event) {
    if (!TransactionSynchronizationManager.isActualTransactionActive()) {
        throw new IllegalStateException("Outbox write must join an active transaction");
    }
    UUID id = event instanceof EventEnvelope envelope ? envelope.eventId() : UUID.randomUUID();
    jdbc.update("""
            INSERT INTO outbox_events
                (event_id, aggregate_id, event_type, exchange_name, routing_key, payload)
            VALUES (?, ?, ?, ?, ?, ?::jsonb)
            """,
            id, aggregateId, eventType, "order.exchange", routingKey, json.writeValueAsString(event));
}
```

Next, a scheduled relay polls for pending rows. Two details matter when running in production:

1. **Row locking across multiple instances:** Adding `FOR UPDATE SKIP LOCKED` ensures that if two instances of `order-service` poll at the same time, they claim disjoint batches without blocking each other. [PostgreSQL SELECT locking](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE)
2. **Broker acknowledgements:** Standard fire-and-forget publishing can silently drop messages on network blips. Enabling `rabbit.setMandatory(true)` and waiting on `CorrelationData` publisher confirms verifies that RabbitMQ both routed and accepted the message before marking `published_at`. [RabbitMQ Publisher Confirms](https://www.rabbitmq.com/docs/confirms)

```java
@Scheduled(fixedDelayString = "${outbox.poll-delay-ms:2000}")
public void publishPending() {
    transactions.executeWithoutResult(tx -> {
        var rows = jdbc.queryForList("""
                SELECT * FROM outbox_events
                WHERE published_at IS NULL AND next_attempt_at <= now()
                ORDER BY created_at, event_id
                LIMIT 20 FOR UPDATE SKIP LOCKED
                """);
        for (var row : rows) {
            UUID id = (UUID) row.get("event_id");
            try {
                var correlation = new CorrelationData(id.toString());
                rabbit.convertAndSend(
                        (String) row.get("exchange_name"),
                        (String) row.get("routing_key"),
                        json.readTree(row.get("payload").toString()),
                        message -> {
                            message.getMessageProperties().setMessageId(id.toString());
                            message.getMessageProperties().setDeliveryMode(MessageDeliveryMode.PERSISTENT);
                            return message;
                        },
                        correlation);
                var confirmation = correlation.getFuture().get(5, TimeUnit.SECONDS);
                if (!confirmation.isAck() || correlation.getReturned() != null) {
                    throw new IllegalStateException("Broker did not route and confirm event");
                }
                jdbc.update("""
                        UPDATE outbox_events
                        SET published_at = now(), attempts = attempts + 1
                        WHERE event_id = ?
                        """, id);
            } catch (Exception e) {
                if (e instanceof InterruptedException) {
                    Thread.currentThread().interrupt();
                }
                jdbc.update("""
                        UPDATE outbox_events
                        SET attempts = attempts + 1,
                            next_attempt_at = now() + least(60, 2 + attempts * 5) * interval '1 second'
                        WHERE event_id = ?
                        """, id);
            }
        }
    });
}
```

If RabbitMQ is down or returns a `nack`, the catch block increments `attempts` and pushes `next_attempt_at` forward (capped at 60 seconds here). For events that fail repeatedly over a longer period, adding a `DEAD` status after a maximum retry threshold prevents a single malformed payload from stalling the queue indefinitely.

## Why must consumers still be idempotent?

The Transactional Outbox pattern guarantees **at-least-once** delivery, not exactly-once delivery. If the publisher receives a confirmation from RabbitMQ and the process crashes right before executing `UPDATE outbox_events SET published_at = now()`, the row remains unpublished. On restart, the relay sends the exact same `event_id` a second time.

To handle duplicate deliveries safely, downstream services track processed event IDs in their own database inside the consumer's local transaction:

```java
@RabbitListener(queues = "order.created.queue")
@Transactional
public void consume(EventEnvelope envelope) {
    ProcessedEventId eventId = new ProcessedEventId(envelope.eventId(), "notification-service");
    if (processedEvents.existsById(eventId)) {
        return;
    }

    // Apply domain logic (for example, send confirmation or update read model)
    ...

    ProcessedEvent processed = new ProcessedEvent();
    processed.setId(eventId);
    processed.setEventType(envelope.eventType());
    processed.setProcessedAt(Instant.now());
    processedEvents.save(processed);
}
```

Because the domain update and the `processed_events` insert happen in the same local transaction, a duplicate message is ignored immediately without side effects.

## Polling Publisher vs. Transaction Log Tailing (CDC)

Once events are stored in the outbox table, there are two established ways to relay them to a broker: querying the table on a schedule (**Polling Publisher**) or tailing the database write-ahead log (**Transaction Log Tailing** with tools such as Debezium). [Microservices.io: Polling Publisher](https://microservices.io/patterns/data/polling-publisher.html), [Microservices.io: Transaction Log Tailing](https://microservices.io/patterns/data/transaction-log-tailing.html)

| Dimension | Polling Publisher | Transaction Log Tailing (CDC / Debezium) |
| --- | --- | --- |
| **Mechanism** | Scheduled worker runs `SELECT` queries on the outbox table | Connector reads PostgreSQL WAL / MySQL binlog directly |
| **Latency** | Bounded by the polling interval (for example, 1 to 2 seconds) | Near real-time as commits hit the transaction log |
| **Database load** | Periodic read queries and `UPDATE` / `DELETE` writes | Minimal query overhead; reads sequential log stream |
| **Infrastructure** | Lives inside the application service; no extra middleware | Requires Kafka Connect and Debezium connector management |
| **Ordering** | Needs `ORDER BY` and careful batching across workers | Preserves commit order from the transaction log |

For services with moderate event volume that already run PostgreSQL and RabbitMQ, a Polling Publisher with `FOR UPDATE SKIP LOCKED` and publisher confirms keeps the operational footprint small. When write throughput grows or polling latency becomes a bottleneck, moving to Debezium's Outbox Event Router lets you keep the exact same outbox table schema while replacing the polling loop with log-based streaming. [Debezium Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html)
