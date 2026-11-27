# Project Rules: Portfolio Voice, Tone & Engineering Meta-Rules

> Quy chuẩn hệ thống (Universal Meta-Rules) áp dụng toàn diện cho dự án Portfolio, tài liệu kỹ thuật, CV, nội dung giao diện và quy tắc phản hồi của AI Assistant. Chi tiết đầy đủ tại [AI_RULES.md](file:///projects/vinguyen/AI_RULES.md).

---

## 1. Persona & Mindset (Định Vị Bản Thân)
- **Hình mẫu cốt lõi**: Sinh viên năm cuối ngành CNTT (PTIT HCM) với tinh thần **"Builder"** thực tế, trung thực và cầu tiến.
- **Thế mạnh thực tế**: Nền tảng kỹ thuật phần mềm & Backend vững (Spring Boot, NestJS, Microservices, Database Design), chủ động nghiên cứu và áp dụng AI (RAG, pgvector, LLM agents) vào bài toán thật.
- **Khiêm tốn, không "Buzzword Bingo"**: Tuyệt đối không tự nhận là "Master", "Senior Architect", hay "Chuyên gia AI". Không liệt kê công nghệ dạng checklist để khoe mẽ.
- **Câu chuyện phát triển**: Chuyển tiếp từ enthusiastic builder sang Applied AI Engineer có chiều sâu Toán học, MLOps và khả năng đóng gói phần mềm doanh nghiệp.

## 2. No AI Slop, No Buzzwords & No Em-Dashes (Cấm Chỉ Dẫn Giảng Giải, Cấm Dấu Gạch Ngang Dài)
- **Không bao giờ viết lời chỉ dẫn hay bình phẩm kiểu AI**:
  - ❌ *"60-second snapshot for Hiring Managers"*
  - ❌ *"Recruiter Fast-Track"*
  - ❌ *"Need a 1-page resume? Click below"*
  - ❌ *"Actively interviewing - response guaranteed within 24 hours"*
  - ❌ *"A dedicated, passionate software engineer who thrives in fast-paced environments..."*
- **Cấm tính từ thổi phồng năng lực/công nghệ**:
  - ❌ Tuyệt đối không dùng: `high-performance`, `robust`, `solid`, `rock-solid`.
  - ✅ Dùng từ ngữ **trung thực, khiêm tốn, cụ thể**: `maintainable`, `modular`, `decoupled`, `transactional`, `structured`.
- **Cấm dấu gạch ngang dài (`—` em-dash)**:
  - ❌ Tuyệt đối không dùng dấu gạch ngang dài `—` trong văn bản, tiêu đề, và mô tả.
  - ✅ Dùng dấu gạch nối ngắn (`-`), dấu hai chấm (`:`), dấu ngoặc đơn (`()`) hoặc tách câu độc lập.
- **Để sản phẩm và kiến trúc tự lên tiếng**: Trực quan hóa cấu trúc và phân cấp nội dung tự nhiên. Action elements dùng nhãn khách quan (`Projects`, `Blog`, `About`, `CV`, `Email`, `LinkedIn`).
- **Tránh từ ngữ sáo rỗng**: Không dùng *"seamlessly orchestrating"*, *"leveraging cutting-edge paradigm"*, *"robust synergies"*. Dùng động từ kỹ thuật chính xác: *Architected, Engineered, Implemented, Benchmarked, Decoupled*.

## 3. Strict Practical Evidence (Nguyên Tắc Số Liệu & Thực Nghiệm)
- **100% dựa trên dữ liệu thật**: Trích xuất từ source code, database thật hoặc log benchmark.
  - Ví dụ chuẩn: `93.3% Hit Rate@5` và `0.814 MRR` (60 ca lâm sàng đối kháng BGE-M3 vs Gemini), `1,095 chunks`, `15,844 mã ICD-10`, `701 cặp tương tác thuốc DDI` (QĐ 5948/QĐ-BYT).
- **Tránh Overspeak (Không nói quá tạo ấn tượng ảo)**: Tuyệt đối không ghi `100% Faithfulness` hay `100% Accuracy` cho mô hình tạo sinh (LLM). Dùng ngôn ngữ học thuật chuẩn xác: *"evaluated via Stanford ARES achieving 93.3% Hit Rate@5 and 0.814 MRR, benchmarked for context relevance and answer faithfulness"*.

## 4. Technology Scoping (Giới Hạn Phạm Vi Công Nghệ Theo Mục Đích)
- **RabbitMQ**: Domain Events bất đồng bộ, decoupling microservices.
- **Redis**: High-query cache, TTL invalidation, token-bucket rate limiting (không tự nhận cluster/sentinel nếu chưa làm).
- **Socket.IO / Kafka**: Chỉ đưa vào nếu dự án thật sự dùng (nếu đã bỏ dự án Slack Clone khỏi CV thì loại bỏ luôn Socket.IO/Kafka).
- **PostgreSQL / pgvector**: Quan hệ ACID + vector dense HNSW Cosine metric.
- **Spring Boot / NestJS**: RESTful APIs, JWT/RBAC, State Machine, domain services.

## 5. Design System: Soft Bento Minimalism
- **Tone màu**: Neutral warm grays/stone (`bg-canvas`), card surfaces (`#ffffff`), chữ than chì (`#121214` / `#1c1917`), viền mờ tinh tế (`border-black/[0.06]`, `border-zinc-200/80`).
- **Cấm kỵ**:
  - Không dùng badge xanh lá chuối lòe loẹt (`emerald-50`, `emerald-200`).
  - Không dùng chấm tròn nhấp nháy phát sáng (`animate-pulse` trên colored dots).
  - Giao diện phẳng, kỷ luật, không lạm dụng hiệu ứng AI hào nhoáng.

## 6. Language & Format Standards
- **Trò chuyện / Trao đổi / Phản hồi người dùng**: Luôn dùng **Tiếng Việt**, súc tích, đi thẳng vào bản chất kỹ thuật, không khen xã giao.
- **Tài liệu Kỹ thuật, CV & Code**: **Tiếng Anh** chuyên ngành chuẩn mực (Harvard / IEEE style).
- **Định dạng CV**: Ràng buộc nghiêm ngặt **chính xác 1 trang A4 duy nhất**, không có dòng mồ côi (widows/orphans).
- **Dấu câu**: Cấm dùng dấu gạch ngang dài `—`.
