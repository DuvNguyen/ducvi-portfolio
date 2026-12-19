const projectWriteups: Record<string, readonly string[]> = {
  slack: ['event-driven-microservices-kafka-docker', 'kien-truc-event-driven-microservices-voi-kafka-va-docker'],
  vietsneaker: ['jwts-alternatives-and-trade-off', 'jwt-cac-lua-chon-thay-the-va-danh-doi'],
  careflow: [
    'rag-with-spring-boot',
    'rag-la-gi-ai-su-dung-bang-chung-nhu-the-nao',
    'rag-evaluation-with-ragas',
    'danh-gia-rag-voi-ragas',
    'ares-evaluation-with-spring-boot',
    'danh-gia-rag-spring-boot-voi-ares',
    'how-to-evaluate-rag',
    'cach-danh-gia-rag-va-tim-loi',
  ],
}

export function getProjectWriteupSlugs(projectSlug: string) {
  return projectWriteups[projectSlug] ?? []
}

export function getWriteupProjectSlug(postSlug: string) {
  return Object.keys(projectWriteups).find((slug) => projectWriteups[slug].includes(postSlug))
}
