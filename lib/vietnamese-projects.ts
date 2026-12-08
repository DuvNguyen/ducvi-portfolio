import type { CaseStudyChallenge, CaseStudyStat, ProjectItem } from './defaultData'

type ProjectCopy = Required<Pick<ProjectItem,
  'title' | 'subtitle' | 'role' | 'statusBadge' | 'problemStatement' | 'process' | 'results' | 'lessons'
>> & {
  stats: Record<string, Omit<CaseStudyStat, 'value'>>
  challenges: Array<CaseStudyChallenge & { sourceTitle: string }>
  captions: Record<string, string>
}

const projects: Record<string, ProjectCopy> = {
  studymate: {
    title: 'StudyMate — Hệ thống quản lý học tập',
    subtitle: 'Nền tảng học trực tuyến hỗ trợ phân quyền theo vai trò, quản lý khóa học và phát nội dung video.',
    role: 'Phụ trách phát triển full-stack (dự án cá nhân)',
    statusBadge: 'Nền tảng học trực tuyến',
    problemStatement: 'Tài liệu học kỹ thuật phần mềm thường rời rạc, lộ trình khó kiểm chứng và thiếu cách theo dõi kiến thức đã nắm. StudyMate kết hợp chương trình học có cấu trúc, bài tập thực hành và quy trình tự học tương tác.',
    process: {
      tabRationale: 'Bốn lộ trình chính gồm cấu trúc dữ liệu và giải thuật, lập trình hướng đối tượng, thiết kế hệ thống và Spring Boot. Học viên đi từ giải bài toán và mô hình hóa đối tượng đến thiết kế hệ thống backend.',
      contentCuration: 'Nội dung tham khảo NeetCode 150, roadmap.sh, Effective Java của Joshua Bloch và tài liệu chính thức của Spring.',
      architectureData: 'Khóa học, chương, bài học và bài tập được lưu trong PostgreSQL qua TypeORM. Next.js 15 dùng ISR để tải bài học trong dưới một giây. Trình phát nhận video từ Cloudinary CDN và YouTube.',
    },
    stats: {
      'Core Engineering Tracks': { label: 'Lộ trình kỹ thuật', description: 'Chương trình học về giải thuật, OOP, thiết kế hệ thống và Spring Boot.' },
      'Specialized Modules': { label: 'Mô-đun chuyên đề', description: 'Giải thuật, mẫu thiết kế ứng dụng và luyện phỏng vấn.' },
      'Bandwidth Offloaded': { label: 'Lưu lượng chuyển khỏi backend', description: 'Cloudinary CDN và YouTube giúp phát video với độ trễ thấp.' },
    },
    challenges: [
      {
        sourceTitle: 'Low-Latency Educational Video Streaming',
        title: 'Phát video bài giảng với độ trễ thấp',
        issue: 'Phát video độ phân giải cao từ máy chủ riêng dễ làm nghẽn băng thông và khiến người dùng mạng di động phải chờ.',
        attempted: 'Lưu video trên máy chủ backend và phát trực tiếp bằng Node.js.',
        solution: 'Xây trình phát kết hợp Cloudinary CDN với chất lượng thích ứng và dùng API YouTube để dự phòng.',
        reason: 'Chuyển 90% lưu lượng đầu ra khỏi backend chính, giảm chi phí hạ tầng và giữ video ổn định hơn khi băng thông thay đổi.',
      },
      {
        sourceTitle: 'Real-Time User Synchronization with Clerk & Webhooks',
        title: 'Đồng bộ người dùng với Clerk và webhook',
        issue: 'Khi đăng ký, dữ liệu xác thực trên Clerk và hồ sơ PostgreSQL có thể lệch do các thao tác xảy ra đồng thời.',
        attempted: 'Cho frontend truy vấn lặp sau khi nhận token xác thực.',
        solution: 'Dùng webhook bất đồng bộ, xác thực chữ ký bằng Svix và ghi bằng upsert nguyên tử trong giao dịch.',
        reason: 'Phiên xác thực và hồ sơ đồng bộ mà trình duyệt không phải đợi thêm.',
      },
      {
        sourceTitle: 'Multi-Tier Role-Based Access Control (RBAC)',
        title: 'Phân quyền nhiều tầng (RBAC)',
        issue: 'Bốn vai trò học viên, giảng viên, nhân viên và quản trị viên có phạm vi quyền khác nhau.',
        attempted: 'Kiểm tra vai trò trực tiếp trong từng controller.',
        solution: 'Dùng decorator lưu metadata của NestJS và guard dùng chung để khai báo quyền theo từng endpoint.',
        reason: 'Tập trung logic phân quyền, giảm mã trùng lặp và giúp bổ sung vai trò dễ hơn.',
      },
    ],
    results: {
      modulesCount: '4 lộ trình · Hơn 20 mô-đun · Hơn 100 bài tập',
      summary: 'Hoàn thành nền tảng học full-stack với chuyển trang dưới một giây, phân quyền theo vai trò và quy trình mô phỏng thanh toán.',
      practicalImpact: 'Dùng để tự học, luyện phỏng vấn và giúp bạn học hệ thống hóa kiến thức backend.',
    },
    lessons: {
      whatToDoDifferently: 'Thiết kế cách vô hiệu hóa bộ nhớ đệm Redis cho danh mục khóa học nhiều lượt truy cập ngay từ đầu.',
      nextSteps: 'Cho phép chạy bài tập trong trình duyệt bằng WebAssembly hoặc Docker và thêm trợ giảng AI để gợi ý theo ngữ cảnh.',
    },
    captions: {
      'Featured Courses': 'Khóa học nổi bật',
      'Course Detail': 'Chi tiết khóa học',
      'My Courses': 'Khóa học của tôi',
      'Learning Interface': 'Giao diện học',
      'Sign In Page': 'Trang đăng nhập',
    },
  },
  vietsneaker: {
    title: 'VietSneaker — Sàn giao dịch sneaker',
    subtitle: 'Sàn giao dịch sneaker đã qua sử dụng với bộ lọc sản phẩm và hệ thống gợi ý theo nhu cầu người mua.',
    role: 'Phụ trách backend và tích hợp AI (dự án nhóm tại trường)',
    statusBadge: 'Spring Boot và AI',
    problemStatement: 'Thị trường sneaker đã qua sử dụng có nhiều kênh rời rạc, cách đánh giá tình trạng thiếu nhất quán và khó lọc đúng kích cỡ. Người mua khó tìm và xác minh sản phẩm, còn người bán thiếu mốc tham khảo để định giá.',
    process: {
      tabRationale: 'Tách danh mục sản phẩm, bộ lọc theo thuộc tính, giỏ hàng và thanh toán, cùng trang quản trị xác minh sản phẩm.',
      contentCuration: 'Chuẩn hóa thông tin của hơn 500 mẫu Nike, Adidas và Jordan, kèm các mức tình trạng như 8/10, 9/10 và deadstock, cùng khoảng giá tham khảo.',
      architectureData: 'Backend chia tầng Controller, Service và Repository với Spring Boot, Spring Data JPA và MySQL. Redis lưu đệm truy vấn danh mục phổ biến. OpenRouter và DeepSeek xử lý gợi ý theo ngữ cảnh.',
    },
    stats: {
      'Cataloged Sneaker Models': { label: 'Mẫu sneaker trong danh mục', description: 'Chuẩn hóa tình trạng và thông tin sản phẩm từ các thương hiệu lớn.' },
      'Query Latency Reduction': { label: 'Giảm độ trễ truy vấn', description: 'Kết hợp JPA Specifications và Redis để đưa thời gian phản hồi xuống dưới 90 ms.' },
      'AI Conversational Stylist': { label: 'Trợ lý tư vấn bằng AI', description: 'DeepSeek gợi ý lựa chọn theo phong cách, kích cỡ và ngân sách.' },
    },
    challenges: [
      {
        sourceTitle: 'Contextual Sneaker Recommendation via Generative AI',
        title: 'Gợi ý sneaker theo ngữ cảnh bằng AI',
        issue: 'Người dùng mới thiếu lịch sử tương tác, khiến lọc cộng tác khó đưa ra gợi ý phù hợp.',
        attempted: 'Dùng quy tắc cố định để gợi ý các sản phẩm bán chạy nhất.',
        solution: 'Kết hợp prompt phân tích ngữ cảnh qua OpenRouter và DeepSeek với metadata có cấu trúc của danh mục.',
        reason: 'Người mua có thể mô tả phong cách, kích cỡ và ngân sách trong cuộc trò chuyện để nhận gợi ý.',
      },
      {
        sourceTitle: 'High-Performance Multi-Facet Filtering at Scale',
        title: 'Giữ hiệu năng khi lọc nhiều tiêu chí',
        issue: 'Truy vấn kết hợp thương hiệu, kích cỡ, tình trạng và giá làm tăng độ trễ MySQL khi danh mục mở rộng.',
        attempted: 'Dùng SQL động với JOIN lồng nhau và toán tử LIKE.',
        solution: 'Dùng Spring Data JPA Specifications kết hợp Redis để lưu đệm các tổ hợp bộ lọc phổ biến.',
        reason: 'Trong phép đo của dự án, độ trễ giảm 65%, từ 280 ms xuống dưới 90 ms, và thao tác phân trang mất dưới một giây.',
      },
      {
        sourceTitle: 'Stateless Authentication with Google OAuth2 & JWT',
        title: 'Xác thực phi trạng thái với Google OAuth2 và JWT',
        issue: 'Cần hỗ trợ cả đăng nhập Google và tài khoản nội bộ, đồng thời quản lý thời hạn và thu hồi quyền truy cập.',
        attempted: 'Lưu phiên HTTP trong bộ nhớ của máy chủ backend.',
        solution: 'Dùng Spring Security phi trạng thái với access token và refresh token có cơ chế luân chuyển dựa trên Redis.',
        reason: 'Backend có thể mở rộng theo chiều ngang và giới hạn tác động khi token bị lộ.',
      },
    ],
    results: {
      modulesCount: 'Hơn 500 mẫu giày · 12 bộ lọc · 1 trợ lý AI',
      summary: 'Hoàn thành quy trình mua bán sneaker đã qua sử dụng, kết hợp tìm kiếm nhiều tiêu chí với trợ lý gợi ý theo phong cách.',
      practicalImpact: 'Đồ án được đánh giá cao trong đợt chấm dự án cuối khóa và trình diễn quy trình từ đăng bán đến xử lý đơn hàng.',
    },
    lessons: {
      whatToDoDifferently: 'Chốt hợp đồng API bằng OpenAPI và Swagger sớm hơn để giảm vướng mắc khi tích hợp frontend và backend.',
      nextSteps: 'Tích hợp webhook thanh toán VNPay hoặc Stripe và bổ sung đấu giá ngược cho các đợt mở bán sneaker hiếm.',
    },
    captions: {
      'Product Details': 'Chi tiết sản phẩm',
      'Product Detail': 'Chi tiết sản phẩm',
      'All Products Catalog': 'Danh mục sản phẩm',
      'All Products': 'Danh mục sản phẩm',
      'Shopping Cart': 'Giỏ hàng',
      'Login & Authentication': 'Đăng nhập và xác thực',
      'Login Page': 'Trang đăng nhập',
    },
  },
  slack: {
    title: 'Slack — Nền tảng nhắn tin',
    subtitle: 'Dự án nhắn tin thời gian thực xây dựng theo kiến trúc microservices với NestJS, Next.js và Apache Kafka.',
    role: 'Phụ trách backend và kiến trúc đám mây (dự án cá nhân)',
    statusBadge: 'Microservices và Kafka',
    problemStatement: 'Khi số kết nối đồng thời tăng, ứng dụng chat nguyên khối có thể nghẽn luồng xử lý trong cơ sở dữ liệu, truy vấn lịch sử làm chậm việc phát tin và một lỗi có thể làm gián đoạn cả nền tảng. Dự án thử cách mở rộng ứng dụng chat theo chiều ngang.',
    process: {
      tabRationale: 'Hệ thống chia thành ba dịch vụ: Identity quản lý xác thực và hồ sơ, Workspace quản lý không gian làm việc và phân quyền, Chat phụ trách tin nhắn và trạng thái hiện diện.',
      contentCuration: 'Tham khảo kiến trúc Slack và Discord về kết nối WebSocket, phân phối tin qua Redis Pub/Sub và xử lý luồng sự kiện bằng Kafka.',
      architectureData: 'Ba cơ sở dữ liệu PostgreSQL độc lập dùng TypeORM. API Gateway định tuyến và xác minh JWT, Kafka chuyển sự kiện nghiệp vụ, còn Redis Socket.IO Adapter phát tin giữa các máy chủ.',
    },
    stats: {
      'Decoupled Microservices': { label: 'Microservice độc lập', description: 'Cơ sở dữ liệu riêng cho các miền danh tính, workspace và chat.' },
      'Cross-Replica Broadcast Lag': { label: 'Độ trễ phát tin giữa các bản sao', description: 'Socket.IO mở rộng theo chiều ngang với Redis Pub/Sub.' },
      'Partitioned Ordering': { label: 'Giữ thứ tự theo phân vùng', description: 'Kafka phân vùng theo mã kênh để tin nhắn đến đúng thứ tự.' },
    },
    challenges: [
      {
        sourceTitle: 'Horizontal Scaling of WebSocket State across Replicas',
        title: 'Mở rộng WebSocket qua nhiều bản sao',
        issue: 'Người dùng kết nối vào các bản sao Chat Service khác nhau không nhận được tin nhắn của nhau ngay lập tức.',
        attempted: 'Cấu hình sticky session trên bộ cân bằng tải.',
        solution: 'Dùng Socket.IO Redis Adapter với Redis Pub/Sub để phân phối tin nhắn giữa các bản sao đang chạy.',
        reason: 'Dịch vụ có thể tự động tăng số bản sao mà không làm gián đoạn phiên chat.',
      },
      {
        sourceTitle: 'Guaranteed Message Ordering & Durability with Apache Kafka',
        title: 'Giữ thứ tự và độ bền của tin nhắn bằng Kafka',
        issue: 'Khi lưu lượng tăng đột biến, việc xử lý bất đồng bộ có thể làm sai thứ tự lưu và phát tin nhắn.',
        attempted: 'Ghi đồng bộ vào cơ sở dữ liệu ngay trong WebSocket handler.',
        solution: 'Dùng mã kênh làm khóa phân vùng Kafka và xử lý luồng bằng các nhóm consumer riêng.',
        reason: 'Giữ thứ tự FIFO trong từng kênh và tách tải gửi tin nhắn khỏi tốc độ ghi cơ sở dữ liệu.',
      },
      {
        sourceTitle: 'Cross-Domain Data Isolation (Database-per-Service Pattern)',
        title: 'Tách dữ liệu theo miền nghiệp vụ',
        issue: 'Chat Service cần tên và ảnh đại diện, trong khi dữ liệu hồ sơ thuộc Identity Service.',
        attempted: 'Gọi REST nội bộ giữa các dịch vụ khi nhận từng tin nhắn.',
        solution: 'Đăng ký sự kiện UserUpdated trên Kafka để duy trì bộ nhớ đệm đọc cục bộ trong Chat Service.',
        reason: 'Chat Service tiếp tục hoạt động khi Identity Service khởi động lại và giảm độ trễ do gọi đồng bộ.',
      },
    ],
    results: {
      modulesCount: '3 microservice · 1 API Gateway · Kafka và Redis',
      summary: 'Hoàn thành hệ thống nhắn tin thời gian thực với kênh làm việc, tin nhắn trực tiếp và đồng bộ dữ liệu theo sự kiện.',
      practicalImpact: 'Dự án giúp thực hành microservices phân tán, xử lý sự kiện Kafka và quản lý nhiều kết nối WebSocket đồng thời.',
    },
    lessons: {
      whatToDoDifferently: 'Tách cấu hình Docker Compose nhẹ hơn ngay từ đầu để giảm bộ nhớ khi chạy nhiều phiên bản PostgreSQL cùng Kafka và Zookeeper.',
      nextSteps: 'Dùng URL S3 ký sẵn để lưu tệp lớn và bổ sung mã hóa đầu cuối (E2EE) cho tin nhắn riêng.',
    },
    captions: {
      'Google Authentication & Register': 'Đăng nhập và đăng ký với Google',
      'Real-time Channel Chat': 'Chat theo kênh theo thời gian thực',
      'Channel and Profile Settings': 'Cài đặt kênh và hồ sơ',
      'Self Direct Message Feature': 'Nhắn tin cho chính mình',
      'Workspace Member Invitation': 'Mời thành viên vào workspace',
      'Sleek Dark Mode Interface': 'Giao diện chế độ tối',
    },
  },
  careflow: {
    title: 'CareFlow — Hệ thống hỗ trợ khám ngoại trú',
    subtitle: 'Nền tảng hỗ trợ khám ngoại trú với hơn 12 microservice Spring Boot, RAG trên PostgreSQL và pgvector, hai luồng nhập liệu bằng giọng nói, cùng công cụ tra cứu bằng chứng lâm sàng.',
    role: 'Phụ trách backend và AI ứng dụng (đồ án tốt nghiệp)',
    statusBadge: 'Microservices và RAG lâm sàng',
    problemStatement: 'Tại phòng khám ngoại trú, bác sĩ phải theo dõi sinh hiệu, ghi hồ sơ và đối chiếu đơn thuốc với hướng dẫn trong thời gian ngắn. CareFlow hỗ trợ quy trình này bằng các dịch vụ độc lập, trợ lý tra cứu tài liệu có dẫn nguồn và nhập liệu bằng giọng nói theo thời gian thực.',
    process: {
      tabRationale: 'Tổ chức hơn 12 microservice theo DDD và mô hình cơ sở dữ liệu riêng cho từng dịch vụ. Các miền chính gồm danh tính, hồ sơ bệnh nhân, bệnh án điện tử, lịch hẹn, hàng đợi, khám bệnh, kê đơn, xét nghiệm, dược, thông báo, phân tích và trợ lý AI.',
      contentCuration: 'Lập chỉ mục hướng dẫn của Bộ Y tế, 15.844 mã ICD-10 và 701 cặp tương tác thuốc. Mỗi đoạn giữ vị trí của nó trong tài liệu và một embedding 768 chiều.',
      architectureData: 'Mỗi microservice dùng PostgreSQL riêng. Kho RAG dùng PostgreSQL 16 và pgvector, với chỉ mục HNSW và GIN. RabbitMQ chuyển sự kiện, Spring Cloud Gateway định tuyến, còn Doctor Web dùng Next.js và Zustand.',
    },
    stats: {
      'Decoupled Microservices': { label: 'Microservice độc lập', description: 'Dịch vụ Spring Boot 3 dùng lược đồ riêng, Eureka, RabbitMQ và Spring Cloud Gateway.' },
      'Clinical Guideline Chunks': { label: 'Đoạn hướng dẫn lâm sàng', description: 'Tìm kiếm kết hợp văn bản và vector trên dữ liệu đã lập chỉ mục bằng pgvector.' },
      'Hit Rate@5 (RAG)': { label: 'Tỷ lệ truy xuất trúng trong 5 kết quả', description: 'Benchmark với 60 câu truy vấn ghi nhận Hit Rate@5 là 93,3% và MRR là 0,814 khi so sánh BGE-M3 và Gemini.' },
    },
    challenges: [
      {
        sourceTitle: 'Mitigating Clinical Hallucinations with Hybrid RAG & Reciprocal Rank Fusion (RRF)',
        title: 'Giảm câu trả lời thiếu căn cứ bằng tìm kiếm kết hợp',
        issue: 'Tìm kiếm vector có thể bỏ sót thuật ngữ hoặc mã chính xác, còn tìm kiếm từ khóa gặp khó khi câu hỏi được diễn đạt theo cách khác.',
        attempted: 'Chỉ dùng độ tương đồng cosine để tìm kiếm vector.',
        solution: 'Kết hợp tìm kiếm vector HNSW và tìm kiếm toàn văn, rồi hợp nhất thứ hạng bằng RRF để chọn các đoạn liên quan và đính kèm trích dẫn.',
        reason: 'Bác sĩ có thể đối chiếu câu trả lời với hướng dẫn gốc trước khi quyết định cách xử lý.',
      },
      {
        sourceTitle: 'Zero-Latency Voice Dictation & Eliminating Form Re-render Freezes',
        title: 'Ghi âm thời gian thực mà giao diện vẫn phản hồi',
        issue: 'Nhận dạng giọng nói và cập nhật sinh hiệu liên tục khiến cây React kết xuất lại quá thường xuyên, làm gián đoạn thao tác nhập.',
        attempted: 'Dùng một React Context chung cho toàn bộ giao diện khám.',
        solution: 'Dùng Zustand để tách ghi âm, bộ đếm thời gian và trạng thái phiên âm. Chỉ lấy dữ liệu biểu mẫu lúc chuyển sang trợ lý AI.',
        reason: 'Giảm các lần kết xuất dư thừa và hỗ trợ điền tự động 11 trường của biểu mẫu.',
      },
      {
        sourceTitle: 'System-Wide SDD Refactoring & 0-Regression Baseline Harmonization',
        title: 'Tái cấu trúc nhiều dịch vụ theo đặc tả',
        issue: 'Thay đổi đồng thời nhiều microservice có thể làm lệch hợp đồng, dữ liệu sự kiện và hai luồng xử lý giọng nói.',
        attempted: 'Tìm kiếm mã nguồn và chỉnh từng endpoint thủ công.',
        solution: 'Dùng GitNexus để phân tích phạm vi ảnh hưởng, đặc tả hợp đồng dịch vụ và chạy kiểm thử tự động.',
        reason: 'Giải quyết bảy xung đột khi hợp nhất, đồng bộ hai luồng giọng nói và giữ 13 kiểm thử dịch vụ AI chạy đạt.',
      },
    ],
    results: {
      modulesCount: 'Hơn 12 microservice · 1.095 đoạn vector · 701 quy tắc tương tác · 2 giao diện',
      summary: 'Hoàn thành hệ thống hỗ trợ khám ngoại trú với dịch vụ Spring Boot, trợ lý RAG dẫn nguồn và giao diện cho bác sĩ.',
      practicalImpact: 'Trình diễn toàn bộ quy trình mô phỏng trong đồ án, từ nhận số trên điện thoại đến khám, tra cứu hướng dẫn và kiểm tra đơn thuốc.',
    },
    lessons: {
      whatToDoDifferently: 'Chốt hợp đồng OpenAPI và AsyncAPI trước khi tách dịch vụ để giảm thời gian phối hợp và xây dựng mô phỏng.',
      nextSteps: 'Thử nghiệm nhận dạng giọng nói và mô hình tiếng Việt ngay trên máy chủ của bệnh viện để giữ dữ liệu trong nội bộ.',
    },
    captions: {
      'Doctor Web Dashboard & Overview': 'Bảng điều khiển Doctor Web',
      '3-Lane Outpatient Queue Management': 'Quản lý ba luồng chờ khám ngoại trú',
      'Clinical Consultation Workspace & Vitals': 'Giao diện khám và theo dõi sinh hiệu',
      'Clinical RAG Assistant & Guidelines': 'Trợ lý RAG và hướng dẫn lâm sàng',
      'Dual Voice-to-Text Dictation & Auto-Fill': 'Hai luồng nhập giọng nói và tự điền',
      'Pharmacy Dispensing & DDI Verification': 'Cấp thuốc và kiểm tra tương tác',
    },
  },
}

export function localizeProjectSummary(project: ProjectItem): ProjectItem {
  const copy = hasVietnameseProjectCopy(project.slug) ? projects[project.slug] : undefined
  return {
    ...project,
    title: copy?.title || project.title,
    subtitle: project.subtitleVi || copy?.subtitle || project.subtitle,
    statusBadge: copy?.statusBadge || project.statusBadge,
  }
}

export function hasVietnameseProjectCopy(slug: string) {
  return Object.hasOwn(projects, slug)
}

export function localizeProjectDetails(project: ProjectItem): ProjectItem {
  const copy = hasVietnameseProjectCopy(project.slug) ? projects[project.slug] : undefined
  const summary = localizeProjectSummary(project)
  if (!copy) return summary

  return {
    ...summary,
    role: project.role && copy.role,
    problemStatement: project.problemStatement && copy.problemStatement,
    process: project.process && copy.process,
    challenges: project.challenges?.map((challenge) => {
      const translated = copy.challenges.find(({ sourceTitle }) => sourceTitle === challenge.title)
      return translated ?? challenge
    }),
    results: project.results && copy.results,
    lessons: project.lessons && copy.lessons,
    stats: project.stats?.map((stat) => ({ ...stat, ...copy.stats[stat.label] })),
    gallery: project.gallery?.map((image) => {
      const caption = image.caption && copy.captions[image.caption]
      return caption ? { ...image, caption, alt: caption } : image
    }),
  }
}
