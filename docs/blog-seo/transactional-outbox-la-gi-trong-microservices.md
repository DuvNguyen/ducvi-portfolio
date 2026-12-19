# Transactional Outbox là gì? Giữ sự kiện đồng bộ giữa các microservice

Khi `order-service` tạo một đơn hàng mới, service cần lưu bản ghi vào PostgreSQL và gửi sự kiện `OrderCreated` sang RabbitMQ để `notification-service` xử lý tiếp. Ghi vào database và gửi message ra broker là hai thao tác mạng tách biệt. Nếu database đã commit nhưng tiến trình sập trước khi RabbitMQ nhận được message, các service phía sau sẽ không bao giờ biết đơn hàng đó đã được tạo. Vậy làm sao để dữ liệu trong database và sự kiện gửi đi luôn đi cùng nhau mà không cần dùng giao dịch phân tán?

## Vì sao ghi đồng thời vào database và broker dễ mất dữ liệu?

Một transaction cục bộ của database không thể bao trùm cả message broker như RabbitMQ hay Kafka. Khi code ứng dụng cập nhật bảng dữ liệu rồi mới gọi `rabbitTemplate.convertAndSend(...)`, luôn tồn tại một khoảng hở giữa hai bước này.

![So sánh Dual-write và luồng Transactional Outbox](/images/blog/transactional-outbox-flow-vi.svg)

Đảo ngược thứ tự cũng không giải quyết được vấn đề. Nếu gửi message trước rồi transaction trong database bị rollback sau đó, các service khác sẽ xử lý một đơn hàng thực tế chưa từng tồn tại. Còn nếu dùng giao dịch phân tán (two-phase commit) giữa database và broker, hệ thống sẽ bị ràng buộc chặt về hạ tầng và giảm khả năng chịu lỗi. [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html)

## Transactional Outbox giải quyết bài toán này như thế nào?

Transactional Outbox biến thao tác ghi ở hai hệ thống thành một ACID transaction duy nhất trên database cục bộ. Thay vì gửi message thẳng tới broker ngay trong request, service ghi bản ghi sự kiện vào một bảng `outbox_events` nằm trong cùng database và cùng transaction với dữ liệu nghiệp vụ. Vì dùng chung transaction, cả hai cùng commit hoặc cùng rollback. [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html)

Sau đó, một tác vụ nền tách biệt sẽ đọc các dòng chưa được gửi từ bảng outbox và đẩy sang message broker. Nếu hệ thống khởi động lại giữa chừng hoặc RabbitMQ tạm thời mất kết nối, các sự kiện chưa gửi vẫn nằm an toàn trên ổ đĩa của PostgreSQL và sẽ được gửi tiếp khi hệ thống chạy lại.

## Triển khai bảng outbox và Polling Publisher với Spring Boot

Trong một service Spring Boot dùng PostgreSQL, bảng outbox nằm ngay trong schema của service đó. Việc thêm hai cột `next_attempt_at` và `attempts` giúp tác vụ gửi tin có thể giãn thời gian thử lại khi broker gặp sự cố, còn partial index giúp truy vấn chỉ quét những dòng chưa gửi.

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

Khi thêm bản ghi vào `orders`, domain service gọi `outbox.append(...)` trong cùng transaction. Kiểm tra `TransactionSynchronizationManager.isActualTransactionActive()` ngay đầu hàm giúp chặn sớm lỗi gọi ghi outbox ngoài phạm vi transaction.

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

Tiếp theo, một `@Scheduled` worker định kỳ quét các sự kiện chưa gửi. Khi chạy thực tế, ta cần chú ý hai điểm:

1. **Khóa dòng khi chạy nhiều instance:** Dùng `FOR UPDATE SKIP LOCKED` để khi nhiều instance của `order-service` cùng quét bảng outbox, mỗi instance lấy một nhóm dòng riêng và bỏ qua các dòng đang bị instance khác giữ khóa. [Tài liệu PostgreSQL về `FOR UPDATE SKIP LOCKED`](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE)
2. **Xác nhận từ broker (Publisher Confirms):** Kiểu gửi mặc định của AMQP có thể làm rơi message nếu mạng chập chờn. Bật `rabbit.setMandatory(true)` và chờ `CorrelationData` xác nhận giúp đảm bảo RabbitMQ đã nhận và định tuyến được message trước khi ta đánh dấu `published_at`. [Tài liệu RabbitMQ Publisher Confirms](https://www.rabbitmq.com/docs/confirms)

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

Nếu RabbitMQ chưa phản hồi hoặc trả về `nack`, nhánh `catch` sẽ tăng `attempts` và lùi `next_attempt_at` (giới hạn tối đa 60 giây trong ví dụ trên). Với những sự kiện lỗi quá nhiều lần, ta có thể bổ sung trạng thái `DEAD` sau một ngưỡng thử tối đa để một bản ghi lỗi không làm tắc các sự kiện phía sau.

## Vì sao service nhận vẫn phải xử lý trùng lặp (idempotent)?

Transactional Outbox đảm bảo giao nhận **ít nhất một lần** (at-least-once), chứ không phải chính xác một lần (exactly-once). Nếu RabbitMQ đã nhận message và xác nhận `ack`, nhưng service gửi sập ngay trước câu lệnh `UPDATE outbox_events SET published_at = now()`, dòng đó vẫn chưa được đánh dấu đã gửi. Khi service khởi động lại, worker sẽ gửi lại đúng `event_id` đó thêm một lần nữa.

Để tránh xử lý trùng nghiệp vụ, service nhận cần lưu lại các `event_id` đã xử lý trong chính transaction cục bộ của mình:

```java
@RabbitListener(queues = "order.created.queue")
@Transactional
public void consume(EventEnvelope envelope) {
    ProcessedEventId eventId = new ProcessedEventId(envelope.eventId(), "notification-service");
    if (processedEvents.existsById(eventId)) {
        return;
    }

    // Thực thi nghiệp vụ (ví dụ: gửi email xác nhận hoặc cập nhật read model)
    ...

    ProcessedEvent processed = new ProcessedEvent();
    processed.setId(eventId);
    processed.setEventType(envelope.eventType());
    processed.setProcessedAt(Instant.now());
    processedEvents.save(processed);
}
```

Vì phần cập nhật nghiệp vụ và thao tác lưu vào `processed_events` nằm chung một transaction, nếu message bị gửi lại, `existsById(eventId)` sẽ trả về `true` và bỏ qua ngay lập tức.

## Polling Publisher hay Transaction Log Tailing (CDC)?

Khi sự kiện đã nằm trong bảng outbox, có hai hướng phổ biến để đẩy dữ liệu ra broker: chạy tác vụ truy vấn định kỳ (**Polling Publisher**) hoặc đọc trực tiếp log giao dịch của database (**Transaction Log Tailing** với công cụ như Debezium). [Microservices.io: Polling Publisher](https://microservices.io/patterns/data/polling-publisher.html), [Microservices.io: Transaction Log Tailing](https://microservices.io/patterns/data/transaction-log-tailing.html)

| Tiêu chí | Polling Publisher | Transaction Log Tailing (CDC / Debezium) |
| --- | --- | --- |
| **Cơ chế** | Worker định kỳ chạy `SELECT` trên bảng outbox | Connector đọc trực tiếp PostgreSQL WAL hoặc MySQL binlog |
| **Độ trễ** | Phụ thuộc chu kỳ quét (ví dụ 1 đến 2 giây) | Gần như tức thời ngay khi transaction commit |
| **Tải lên database** | Có truy vấn đọc và cập nhật định kỳ | Rất thấp, chỉ đọc luồng log tuần tự |
| **Độ phức tạp hạ tầng** | Gọn trong code ứng dụng, không cần middleware mới | Cần vận hành thêm Kafka Connect và Debezium |
| **Thứ tự sự kiện** | Cần `ORDER BY` và chia batch cẩn thận khi chạy nhiều node | Giữ nguyên thứ tự commit từ transaction log |

Với các hệ thống có lưu lượng sự kiện vừa phải và đã dùng sẵn PostgreSQL cùng RabbitMQ, Polling Publisher kết hợp `FOR UPDATE SKIP LOCKED` và publisher confirms giúp giữ kiến trúc gọn nhẹ. Khi lưu lượng ghi tăng cao hoặc độ trễ vài giây không còn phù hợp, ta có thể chuyển sang Debezium Outbox Event Router mà vẫn giữ nguyên cấu trúc bảng outbox hiện có. [Tài liệu Debezium Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html)
