import type { CapabilityItem, ProfileData, SkillItem } from './defaultData'

type ProfileText = Pick<ProfileData,
  'headline' | 'statusText' | 'roleTitle' | 'location' | 'availability' | 'heroHeadline' |
  'heroBio' | 'portraitGreeting' | 'aboutSubtitle' | 'aboutParagraphs' | 'capabilitiesHeading' |
  'contactHeading' | 'contactSubtitle'
>

type ProfileTranslation = Partial<ProfileText> & {
  capabilities?: Array<CapabilityItem & { sourceTitle: string }>
  skills?: Array<Partial<SkillItem> & Pick<SkillItem, 'name'>>
}

const profileText: ProfileText = {
  headline: 'Nguyễn Đức Vĩ – Kỹ sư phần mềm chuyên về backend',
  statusText: 'Sẵn sàng cho cơ hội mới',
  roleTitle: 'Kỹ sư phần mềm chuyên về backend',
  location: 'Thành phố Hồ Chí Minh, Việt Nam (có thể làm từ xa hoặc chuyển nơi ở)',
  availability: 'Có thể bắt đầu ngay · Toàn thời gian',
  heroHeadline: 'Xây dựng API RESTful, backend dễ bảo trì và hệ thống phân tán.',
  heroBio: 'Tôi là kỹ sư phần mềm chuyên về backend, làm việc với NestJS, Spring Boot, PostgreSQL và kiến trúc phân tán. Tôi tập trung vào thiết kế hệ thống dễ bảo trì, bộ nhớ đệm Redis, xử lý theo sự kiện và triển khai ứng dụng đáng tin cậy.',
  portraitGreeting: 'Chào bạn! Hãy cuộn xuống để tìm hiểu thêm về mình nhé.',
  aboutSubtitle: 'Kỹ sư phần mềm tập trung vào backend, hệ thống phân tán, thiết kế API và tích hợp AI vào sản phẩm.',
  aboutParagraphs: [
    'Chào bạn, mình là Nguyễn Đức Vĩ. Mình tập trung vào hệ thống backend, kiến trúc dễ bảo trì và ứng dụng web có khả năng mở rộng. Các công nghệ mình thường dùng gồm NestJS, Java Spring Boot, TypeScript, PostgreSQL và Redis.',
    'Mình thích giải quyết các bài toán kỹ thuật cụ thể như phân quyền nhiều vai trò, tối ưu truy vấn, xử lý sự kiện với RabbitMQ và tích hợp AI vào hệ thống gợi ý. Khi xây dựng sản phẩm, mình chú trọng an toàn kiểu dữ liệu, CI/CD, hợp đồng API rõ ràng và khả năng bảo trì.',
    'Mình ưu tiên mã dễ kiểm thử và những hệ thống giải quyết được nhu cầu thực tế. Mình luôn sẵn sàng trao đổi kỹ thuật, review code và hợp tác phát triển sản phẩm.',
  ],
  capabilitiesHeading: 'Tôi có thể đóng góp gì cho đội ngũ kỹ thuật?',
  contactHeading: 'Hãy trao đổi về cách tôi có thể đóng góp cho đội ngũ của bạn',
  contactSubtitle: 'Tôi sẵn sàng trao đổi về vị trí kỹ sư backend, các bài toán kỹ thuật và cơ hội hợp tác.',
}

const capabilities: Record<string, [string, string]> = {
  'backend architecture': ['Kiến trúc backend', 'Thiết kế API RESTful, dịch vụ phân lớp và hệ thống dễ bảo trì với NestJS và Spring Boot.'],
  'database & caching': ['Cơ sở dữ liệu và bộ nhớ đệm', 'Thiết kế lược đồ quan hệ, tối ưu truy vấn PostgreSQL và sử dụng bộ nhớ đệm Redis.'],
  'product development': ['Phát triển sản phẩm', 'Xây dựng giao diện với Next.js và React, kết nối với các dịch vụ backend có khả năng mở rộng.'],
  'conversational alignment': ['Trao đổi và phối hợp', 'Chủ động làm rõ yêu cầu, trao đổi trực tiếp và giải thích các đánh đổi kỹ thuật.'],
  'ai & agentic workflows': ['AI và quy trình làm việc với tác tử', 'Sử dụng công cụ AI, MCP và quy trình review có cấu trúc để hỗ trợ phát triển phần mềm.'],
}

const skills: Record<string, [string, string]> = {
  'NestJS': ['Thành thạo · Framework backend chính', 'Thiết kế các dịch vụ mô-đun với NestJS, triển khai phân quyền nhiều tầng bằng guard và decorator, tích hợp TypeORM với PostgreSQL và xây dựng các dịch vụ bất đồng bộ.'],
  'Spring Boot': ['Thành thạo · Java', 'Phát triển dịch vụ RESTful với Java và Spring Boot, xác thực bằng Spring Security, JWT và OAuth2, lọc dữ liệu bằng JPA Specifications và lưu đệm bằng Redis.'],
  'Next.js': ['Thành thạo · Full-stack và App Router', 'Xây dựng ứng dụng với Next.js App Router, Server Components và ISR, tích hợp Sanity CMS và triển khai định tuyến động.'],
  'React': ['Thành thạo · Giao diện web', 'Xây dựng giao diện tương tác với React, quản lý trạng thái, tối ưu hiệu năng và thiết kế thành phần dễ tiếp cận.'],
  'TypeScript': ['Thành thạo · An toàn kiểu dữ liệu', 'Áp dụng TypeScript cho frontend và backend, chia sẻ DTO và xác thực dữ liệu lúc chạy với Zod và class-validator.'],
  'PostgreSQL': ['Trung cấp · Cơ sở dữ liệu quan hệ', 'Thiết kế lược đồ, chỉ mục và quan hệ dữ liệu với TypeORM, đồng thời tách dữ liệu giữa các dịch vụ khi cần.'],
  'Redis': ['Trung cấp · Bộ nhớ đệm và Pub/Sub', 'Dùng Redis để lưu đệm truy vấn, quản lý phiên và phân phối sự kiện WebSocket giữa nhiều máy chủ.'],
  'Docker': ['Trung cấp · Container', 'Tạo bản dựng nhiều giai đoạn và dùng Docker Compose để chạy ứng dụng cùng PostgreSQL, RabbitMQ và Redis.'],
  'Apache Kafka': ['Kinh nghiệm thực tế · Luồng sự kiện', 'Xử lý sự kiện giữa các dịch vụ và phân vùng theo kênh để duy trì thứ tự tin nhắn.'],
  'CI/CD': ['Kinh nghiệm thực tế · Tự động hóa', 'Dùng GitHub Actions để tự động kiểm tra mã, chạy kiểm thử và triển khai ứng dụng.'],
  'RESTful API': ['Thành thạo · Thiết kế API', 'Thiết kế API hướng tài nguyên với quy ước mã trạng thái, phân trang, bộ lọc và phản hồi lỗi nhất quán.'],
  'GIT': ['Thành thạo · Quản lý phiên bản', 'Làm việc với nhánh Git, interactive rebase, quy ước commit và review pull request.'],
  'Swagger': ['Thành thạo · Tài liệu OpenAPI', 'Viết tài liệu API và cung cấp môi trường thử nghiệm tích hợp cho NestJS và Spring Boot.'],
  'AI-Assisted Engineering': ['Thành thạo · Công cụ AI', 'Sử dụng công cụ AI, MCP và hướng dẫn theo tác vụ để hỗ trợ triển khai và review mã.'],
  'Conversational Alignment': ['Thành thạo · Phối hợp kỹ thuật', 'Chủ động làm rõ yêu cầu, trình bày các đánh đổi kỹ thuật và phối hợp giữa các nhóm.'],
}

export function vietnameseProfile(profile: ProfileData, translation?: ProfileTranslation): ProfileData {
  const text = { ...profileText }
  const setTranslation = <K extends keyof ProfileText>(key: K, value: ProfileText[K]) => {
    if ((typeof value === 'string' && value.trim()) || (Array.isArray(value) && value.length)) {
      text[key] = value
    }
  }
  if (translation) {
    for (const key of Object.keys(text) as (keyof ProfileText)[]) setTranslation(key, translation[key])
  }
  const translatedCapabilities = new Map(translation?.capabilities?.map((item) => [item.sourceTitle.trim().toLowerCase(), item]))
  const translatedSkills = new Map(translation?.skills?.map((item) => [item.name.trim().toLowerCase(), item]))

  return {
    ...profile,
    ...text,
    capabilities: profile.capabilities?.map((item) => {
      const key = item.title.trim().toLowerCase()
      const translated = translatedCapabilities.get(key)
      const fallback = capabilities[key]
      return {
        title: translated?.title?.trim() || fallback?.[0] || item.title,
        description: translated?.description?.trim() || fallback?.[1] || item.description,
      }
    }),
    skills: profile.skills.map((item) => {
      const translated = translatedSkills.get(item.name.trim().toLowerCase())
      const fallback = skills[item.name]
      return {
        ...item,
        yearsOrLevel: translated?.yearsOrLevel?.trim() || fallback?.[0] || item.yearsOrLevel,
        experience: translated?.experience?.trim() || fallback?.[1] || item.experience,
        highlights: translated?.highlights?.length ? translated.highlights : item.highlights,
      }
    }),
  }
}
