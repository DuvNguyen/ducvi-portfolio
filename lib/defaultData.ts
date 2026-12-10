export interface CaseStudyProcess {
  tabRationale?: string
  contentCuration?: string
  architectureData?: string
}

export interface CaseStudyChallenge {
  title?: string
  issue: string
  attempted: string
  solution: string
  reason: string
}

export interface CaseStudyResults {
  summary?: string
  modulesCount?: string
  practicalImpact?: string
}

export interface CaseStudyStat {
  value: string
  label: string
  description: string
}

export interface CaseStudyLessons {
  whatToDoDifferently?: string
  nextSteps?: string
}

export interface ProjectItem {
  _id: string
  title: string
  slug: string
  order: number
  subtitle: string
  subtitleVi?: string
  caseStudyVi?: string
  hasVietnameseCaseStudy?: boolean
  role?: string
  statusBadge?: string
  stats?: CaseStudyStat[]
  mainImage?: any
  imageUrl?: string
  overview?: string[]
  problemStatement?: string
  process?: CaseStudyProcess
  challenges?: CaseStudyChallenge[]
  results?: CaseStudyResults
  lessons?: CaseStudyLessons
  toolsUsed: string[]
  liveDemo?: string
  hideLiveDemo?: boolean
  hidden?: boolean
  githubFrontend?: string
  githubBackend?: string
  gallery?: { imageUrl: string; caption?: string; alt?: string }[]
}

export interface PostItem {
  _id: string
  title: string
  slug: string
  publishedAt: string
  excerpt: string
  readingTime: string
  tags: string[]
  featured?: boolean
  imageUrl?: string
  imageAlt?: string
  content: string
  locale?: 'en' | 'vi'
  translationSlug?: string
}

export interface CapabilityItem {
  title: string
  description: string
}

export interface SocialLinkItem {
  name: string
  url: string
}

export interface SkillItem {
  name: string
  experience?: string
  yearsOrLevel?: string
  highlights?: string[]
}

export interface ProfileData {
  name: string
  headline: string
  statusText: string
  roleTitle?: string
  location?: string
  availability?: string
  heroHeadline?: string
  heroBio: string
  portraitGreeting: string
  aboutSubtitle: string
  aboutParagraphs: string[]
  skills: SkillItem[]
  email: string
  socialLinks?: SocialLinkItem[]
  linkedin: string
  github: string
  cvUrl: string
  capabilitiesHeading?: string
  capabilities?: CapabilityItem[]
  contactHeading?: string
  contactSubtitle?: string
  marqueeSkills?: string[]
}

export const defaultProfile: ProfileData = {
  name: 'Vi Nguyen',
  headline: 'Vi Nguyen - Backend & Software Engineer',
  statusText: 'Available for Opportunities',
  roleTitle: 'Backend & Software Engineer',
  location: 'Ho Chi Minh City, Vietnam (Open to Remote / Relocation)',
  availability: 'Available Immediately • Full-Time',
  heroHeadline: 'Building RESTful APIs, maintainable backends, and distributed systems.',
  heroBio:
    "I'm a backend engineer working with NestJS, Spring Boot, PostgreSQL, and distributed systems. I focus on clear API design, Redis caching, event-driven pipelines, and shipping maintainable software.",
  portraitGreeting: 'Hi! Scroll down for my background and projects.',
  aboutSubtitle:
    'I build backend services, clean API contracts, and practical AI features.',
  aboutParagraphs: [
    "I'm Vi Nguyen, a software engineer focused on backend systems, modular architecture, and web applications. I work mainly with NestJS, Java Spring Boot, TypeScript, PostgreSQL, and Redis.",
    'I enjoy working on concrete problems: multi-role RBAC permissions, SQL query tuning, asynchronous messaging with RabbitMQ, and integrating AI workflows into real products. I care about type safety, automated CI/CD checks, clear API contracts, and code that is easy to maintain.',
    'I prioritize testable code and systems built for real use. I am always open to technical discussions, code reviews, and engineering collaboration.',
  ],
  skills: [
    {
      name: 'NestJS',
      yearsOrLevel: 'Proficient • Core Backend Framework',
      experience:
        'Architected modular, maintainable backend services following SOLID principles. Built custom metadata reflection decorators and reusable Guard layers for multi-tier RBAC, integrated TypeORM with PostgreSQL, and engineered asynchronous microservices across StudyMate LMS and Slack Chat.',
      highlights: ['StudyMate LMS', 'Slack Chat Microservices', 'RBAC Guards & Decorators', 'TypeORM Integration'],
    },
    {
      name: 'Spring Boot',
      yearsOrLevel: 'Proficient • Enterprise Java',
      experience:
        'Developed maintainable RESTful services and enterprise backends using Java and Spring Boot. Implemented Spring Security with stateless JWT and Google OAuth2, designed JPA Specifications for complex multi-facet filtering, and integrated Redis caching in VietSneaker.',
      highlights: ['VietSneaker Marketplace', 'Spring Security & JWT', 'JPA Specifications', 'OAuth2 Social Login'],
    },
    {
      name: 'Next.js',
      yearsOrLevel: 'Proficient • Full-Stack SSR & App Router',
      experience:
        'Engineered responsive web applications using Next.js 14 & 15 App Router, Server Components, and Incremental Static Regeneration (ISR). Integrated headless Sanity CMS with visual editing, dynamic routing, and fast client-side transitions.',
      highlights: ['App Router & ISR', 'StudyMate & VietSneaker UI', 'Sanity Studio CMS', 'Server & Client Components'],
    },
    {
      name: 'React',
      yearsOrLevel: 'Proficient • Modern Frontend',
      experience:
        'Crafted interactive, component-driven user interfaces with modern React (hooks, context, state management). Focused on performance optimization, accessible UI components with Tailwind CSS, and fluid interactive modal dialogs.',
      highlights: ['React 18 & 19', 'Custom Hooks & State', 'Framer Motion Animations', 'Tailwind UI Systems'],
    },
    {
      name: 'TypeScript',
      yearsOrLevel: 'Proficient • Type Safety',
      experience:
        'Applied strict TypeScript across frontend and backend codebases. Defined shared DTO contracts, domain entities, and runtime schema validation with Zod and class-validator to ensure end-to-end type safety and prevent runtime regressions.',
      highlights: ['End-to-End Type Safety', 'Zod & Class-Validator', 'Shared DTO Contracts', 'Generic Utility Types'],
    },
    {
      name: 'PostgreSQL',
      yearsOrLevel: 'Intermediate • Relational DB',
      experience:
        'Designed normalized relational schemas, index strategies, and complex entity relations using TypeORM. Implemented a Database-per-Service pattern in Slack Chat with 3 isolated PostgreSQL instances for complete domain separation.',
      highlights: ['Database-per-Service Pattern', 'TypeORM Migrations', 'Foreign Keys & Indexes', 'Transaction Management'],
    },
    {
      name: 'Redis',
      yearsOrLevel: 'Intermediate • Caching & Pub/Sub',
      experience:
        'Leveraged Redis for sub-millisecond query caching, user session storage, and refresh token rotation. Integrated the Socket.IO Redis Adapter to distribute real-time WebSocket events horizontally across multi-replica chat nodes.',
      highlights: ['Socket.IO Redis Adapter', 'Query Cache (VietSneaker)', 'Token Rotation', 'Pub/Sub Event Bus'],
    },
    {
      name: 'Docker',
      yearsOrLevel: 'Intermediate • Containerization',
      experience:
        'Created multi-stage Dockerfiles for optimized production builds. Orchestrated local development environments using Docker Compose, managing PostgreSQL, RabbitMQ, Redis, and backend service instances reliably.',
      highlights: ['Docker Compose Multi-Container', 'Multi-Stage Builds', 'RabbitMQ & DB Containerization', 'Local Dev Environments'],
    },
    {
      name: 'Apache Kafka',
      yearsOrLevel: 'Practical • Distributed Streaming',
      experience:
        'Implemented event-driven messaging and Event-Carried State Transfer across microservices. Partitioned topic streams using channelId for strict FIFO message ordering, decoupling burst chat throughput from database write constraints.',
      highlights: ['Event-Carried State Transfer', 'FIFO Partitioning', 'Consumer Groups', 'Decoupled Microservices'],
    },
    {
      name: 'CI/CD',
      yearsOrLevel: 'Practical • Automation Pipelines',
      experience:
        'Configured automated GitHub Actions workflows for continuous integration, code linting, automated testing, and zero-downtime continuous deployment pipelines targeting Vercel and cloud platforms upon branch merges.',
      highlights: ['GitHub Actions Workflows', 'Automated Typecheck & Lint', 'Vercel Continuous Deployment', 'Branch Protection'],
    },
    {
      name: 'RESTful API',
      yearsOrLevel: 'Proficient • API Architecture',
      experience:
        'Designed standardized, resource-oriented RESTful APIs with consistent HTTP status conventions, pagination, filtering, and structured error responses. Implemented secure webhook endpoints with Svix cryptographic signature verification.',
      highlights: ['API Contract Design', 'Svix Cryptographic Webhooks', 'Pagination & Filtering', 'Idempotent Operations'],
    },
    {
      name: 'GIT',
      yearsOrLevel: 'Proficient • Version Control',
      experience:
        'Proficient with Git workflows, Git Flow branching strategies, interactive rebasing, semantic commit conventions, and pull request reviews across solo and collaborative university projects.',
      highlights: ['Feature Branching & PRs', 'Interactive Rebase', 'Semantic Commits', 'Conflict Resolution'],
    },
    {
      name: 'Swagger',
      yearsOrLevel: 'Proficient • OpenAPI Documentation',
      experience:
        'Documented RESTful APIs with OpenAPI 3.0 / Swagger annotations in NestJS (@nestjs/swagger) and Spring Boot (springdoc-openapi). Generated interactive API sandboxes to streamline frontend-backend testing and contracts.',
      highlights: ['OpenAPI 3.0 Specifications', '@nestjs/swagger Decorators', 'Springdoc OpenAPI', 'Interactive Testing Sandbox'],
    },
    {
      name: 'AI-Assisted Engineering',
      yearsOrLevel: 'Proficient • Agentic Workflows',
      experience:
        'Proficient with modern developer AI tools including Claude Code, Google Antigravity / Codex, Model Context Protocol (MCP) servers, SKILL.md runbook specs, plugins, and structured prompt engineering to accelerate delivery and code review.',
      highlights: ['Claude Code', 'Antigravity / Codex', 'MCP Protocols', 'SKILL.md Specifications', 'Automated Code Review'],
    },
    {
      name: 'Conversational Alignment',
      yearsOrLevel: 'Proficient • Spoken Collaboration',
      experience:
        'Believer in connecting by speaking out. Proactive in discussions, articulating technical trade-offs clearly, clarifying ambiguous requirements through direct conversation, and keeping cross-functional teams aligned.',
      highlights: ['Proactive Dialogue', 'Architectural Discussions', 'Requirement Clarification', 'Cross-Functional Alignment'],
    },
  ],
  capabilitiesHeading: 'What I bring to an engineering team.',
  capabilities: [
    {
      title: 'Backend Architecture',
      description:
        'Designing modular REST APIs, layered services, and maintainable backends with NestJS and Spring Boot.',
    },
    {
      title: 'Database & Caching',
      description:
        'Relational schema modeling, PostgreSQL query tuning, and Redis caching.',
    },
    {
      title: 'Product Development',
      description:
        'Building web interfaces with Next.js 15 and React 19 connected directly to backend services.',
    },
    {
      title: 'Conversational Alignment',
      description:
        'Clarifying requirements early, discussing technical trade-offs openly, and keeping teams aligned.',
    },
    {
      title: 'AI & Agentic Workflows',
      description:
        'Using AI developer tools (Claude Code, Antigravity, MCP servers, SKILL.md specs, and structured code reviews) to speed up implementation and verification.',
    },
  ],
  contactHeading: "Let's talk about how I can help your team",
  contactSubtitle:
    'Open to backend engineering roles, technical discussions, and project collaboration.',
  marqueeSkills: [
    'NestJS',
    'Spring Boot',
    'Next.js 15',
    'React 19',
    'TypeScript',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Apache Kafka',
    'REST APIs',
    'Microservices',
    'Tailwind CSS',
  ],
  email: 'nducvi.information@gmail.com',
  socialLinks: [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/nducviinformation/',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/DuvNguyen',
    },
  ],
  linkedin: 'https://linkedin.com/in/nducviinformation/',
  github: 'https://github.com/DuvNguyen',
  cvUrl: '/assets/cv.pdf',
}

export const defaultProjects: ProjectItem[] = [
  {
    _id: '1',
    title: 'StudyMate: LMS',
    slug: 'studymate',
    order: 1,
    role: 'Full-Stack Developer (Solo Project)',
    subtitle:
      'A learning management system for structured backend study, with role-based access control, hierarchical courses, and CDN-backed video playback.',
    statusBadge: 'Fullstack LMS',
    stats: [
      {
        value: '4',
        label: 'Core Engineering Tracks',
        description: 'Structured curriculum covering DSA, OOP, System Design, and Spring Boot.',
      },
      {
        value: '20+',
        label: 'Specialized Modules',
        description: 'Topic modules covering algorithms, design patterns, and interview prep.',
      },
      {
        value: '90%',
        label: 'Bandwidth Offloaded',
        description: 'Cloudinary CDN and YouTube delivery for low-latency video playback.',
      },
    ],
    imageUrl: '/assets/png/studymate/homepage.png',
    problemStatement:
      'Self-studying backend engineering (from Data Structures and Algorithms and OOP to Spring Boot and distributed systems) often means jumping between scattered tutorials without a clear sequence or progress tracking. I built StudyMate to organize those topics into structured tracks with built-in practice exercises.',
    process: {
      tabRationale:
        'I split the curriculum into 4 tracks (DSA, OOP, System Design, and Spring Boot) so learners progress from problem-solving and object modeling to backend architecture.',
      contentCuration:
        'The material is cross-referenced against NeetCode 150 for algorithms, roadmap.sh for topic sequencing, Joshua Bloch\'s "Effective Java", and the official Spring documentation.',
      architectureData:
        'Courses, sections, lessons, and exercises are stored in PostgreSQL via TypeORM. Next.js 15 uses Incremental Static Regeneration (ISR) for fast lesson loads, and the video player supports Cloudinary CDN and YouTube streams.',
    },
    challenges: [
      {
        title: 'Low-Latency Educational Video Streaming',
        issue:
          'Streaming high-definition video directly from the backend server caused bandwidth bottlenecks and slow buffering on mobile connections.',
        attempted:
          'Hosting video files on the backend server and streaming them through Node.js.',
        solution:
          'Built a hybrid player that serves adaptive streams from Cloudinary CDN and falls back to the YouTube API.',
        reason:
          'Offloaded 90% of video egress from the backend, reduced hosting cost, and kept playback steady on slower networks.',
      },
      {
        title: 'Real-Time User Synchronization with Clerk & Webhooks',
        issue:
          'External sign-ups in Clerk could race with internal PostgreSQL user creation during onboarding.',
        attempted:
          'Polling the backend from the frontend right after receiving the auth token.',
        solution:
          'Added an asynchronous webhook handler with Svix signature verification and transactional upserts.',
        reason:
          'Kept auth sessions and database user records consistent without extra client polling.',
      },
      {
        title: 'Multi-Tier Role-Based Access Control (RBAC)',
        issue:
          'Managing permissions across 4 roles (Student, Instructor, Staff, Admin) risked permission leaks and duplicated checks across controllers.',
        attempted: 'Checking user roles inline inside each route handler.',
        solution:
          'Built custom NestJS metadata decorators and a shared Guard layer to declare required permissions per endpoint.',
        reason:
          'Centralized authorization rules in one place and made adding new roles straightforward.',
      },
    ],
    results: {
      modulesCount: '4 Core Tracks, 20+ Modules, 100+ Exercises',
      summary:
        'Shipped a full-stack learning platform with fast page transitions, role-based access control, and a simulated checkout flow.',
      practicalImpact:
        'I use it as a personal study and interview-prep hub, and peers have used it to organize their backend study.',
    },
    lessons: {
      whatToDoDifferently:
        'I would add Redis caching and invalidation for high-traffic course catalogs earlier instead of relying solely on database reads.',
      nextSteps:
        'Add an in-browser code runner using WebAssembly or Docker and a context-aware study assistant for exercise hints.',
    },
    overview: [
      'StudyMate is an e-learning platform built around role-based permissions and structured backend courses. It separates access across four roles: Students, Instructors, Staff, and Admins.',
      'The backend uses NestJS and TypeScript with a layered architecture. It handles course enrollments, shopping carts, and an internal wallet for instructor payouts, with Clerk for authentication and Svix webhooks to sync user records.',
      'The frontend uses Next.js 15 and React 19, featuring a unified video player for YouTube and CDN streams, URL-synced search, and admin analytics dashboards.',
    ],
    toolsUsed: [
      'NestJS',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'TypeORM',
      'Clerk',
      'Redis',
      'Tailwind CSS',
      'Cloudinary',
      'YouTube API',
      'Svix',
      'Swagger',
    ],
    liveDemo: 'https://studymatelms.vercel.app/',
    githubBackend: 'https://github.com/DuvNguyen/studymate_backend',
    githubFrontend: 'https://github.com/DuvNguyen/studymate_frontend',
    gallery: [
      { imageUrl: '/assets/png/studymate/featuredCourse.png', caption: 'Featured Courses' },
      { imageUrl: '/assets/png/studymate/courseDetail.png', caption: 'Course Detail' },
      { imageUrl: '/assets/png/studymate/myCourse.png', caption: 'My Courses' },
      { imageUrl: '/assets/png/studymate/learn.png', caption: 'Learning Interface' },
      { imageUrl: '/assets/png/studymate/signin.png', caption: 'Sign In Page' },
    ],
  },
  {
    _id: '2',
    title: 'VietSneaker: Marketplace',
    slug: 'vietsneaker',
    order: 2,
    role: 'Backend Lead & AI Integration (University Team Project)',
    subtitle:
      'A second-hand sneaker marketplace with multi-attribute filtering, catalog indexing, and a DeepSeek-powered recommendation assistant.',
    statusBadge: 'Spring Boot + AI',
    stats: [
      {
        value: '500+',
        label: 'Cataloged Sneaker Models',
        description: 'Standardized condition grades and metadata across major streetwear brands.',
      },
      {
        value: '65%',
        label: 'Query Latency Reduction',
        description: 'JPA Specifications and Redis caching cut response times below 90ms.',
      },
      {
        value: '1',
        label: 'AI Conversational Stylist',
        description: 'DeepSeek recommendation assistant matching buyer style, size, and budget.',
      },
    ],
    imageUrl: '/assets/png/vietsneaker/homepage.png',
    problemStatement:
      'Second-hand sneakers are sold across fragmented groups where condition grading is inconsistent and exact sizing is hard to filter. Buyers spend too much time verifying listings, and sellers lack clear pricing references. We built VietSneaker to organize listings around standardized condition grades and fast multi-attribute search.',
    process: {
      tabRationale:
        'We split the platform into four modules: Product Catalog, Multi-Attribute Filter Engine (brand, condition grade, size, silhouette), Cart & Checkout, and an Admin Verification Console.',
      contentCuration:
        'We standardized metadata for 500+ sneaker models from Nike, Adidas, and Jordan, using clear condition grades (8/10, 9/10, Deadstock) and reference price ranges.',
      architectureData:
        'The backend uses a layered Controller-Service-Repository structure in Spring Boot and Spring Data JPA over MySQL. Redis caches frequent catalog queries, and OpenRouter/DeepSeek handles contextual recommendations.',
    },
    challenges: [
      {
        title: 'Contextual Sneaker Recommendation via Generative AI',
        issue:
          'New users have no interaction history (cold-start), so collaborative filtering cannot generate useful recommendations.',
        attempted:
          'Static rules that only recommended top-selling inventory.',
        solution:
          'Connected OpenRouter and DeepSeek with structured product catalog metadata to interpret user prompts.',
        reason:
          'Buyers can describe their style, size, and budget in plain language and get relevant catalog matches.',
      },
      {
        title: 'High-Performance Multi-Facet Filtering at Scale',
        issue:
          'Combining brand, size, condition rating, and price filters in MySQL increased query latency as the catalog grew.',
        attempted:
          'Dynamic SQL queries with nested JOINs and wildcard LIKE operators.',
        solution:
          'Used Spring Data JPA Specifications with Redis caching for common filter combinations.',
        reason:
          'Cut API response times by 65% (from 280ms to under 90ms) and kept pagination fast.',
      },
      {
        title: 'Stateless Authentication with Google OAuth2 & JWT',
        issue:
          'We needed to support both Google OAuth2 sign-in and local accounts while still being able to revoke sessions.',
        attempted: 'Storing stateful HTTP sessions in backend memory.',
        solution:
          'Used stateless Spring Security with short-lived access tokens and Redis-backed refresh token rotation.',
        reason:
          'Kept backend instances stateless while limiting exposure if a refresh token is compromised.',
      },
    ],
    results: {
      modulesCount: '500+ Cataloged Sneakers, 12 Smart Filters, 1 AI Stylist',
      summary:
        'Built a second-hand sneaker marketplace combining fast multi-facet search with a conversational recommendation assistant.',
      practicalImpact:
        'Earned top marks in our senior university project evaluation and demonstrated the full flow from seller listing to order fulfillment.',
    },
    lessons: {
      whatToDoDifferently:
        'Lock down OpenAPI/Swagger contracts earlier in the sprint so frontend and backend integration does not stall on schema mismatches.',
      nextSteps:
        'Add payment webhooks (VNPay / Stripe) and a reverse-auction bidding flow for limited sneaker drops.',
    },
    overview: [
      'VietSneaker is a second-hand sneaker marketplace with a buyer-facing storefront and an admin console for inventory and order management.',
      'The backend is built with Java and Spring Boot using Spring Security, JWT, and OAuth2 for role-based access control. It supports multi-attribute catalog filtering and an AI recommendation assistant via OpenRouter/DeepSeek.',
      'The frontend uses Next.js, TypeScript, Tailwind CSS, and Shadcn UI.',
    ],
    toolsUsed: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'MySQL',
      'Redis',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Cloudinary',
      'OpenRouter AI',
      'OAuth2 / JWT',
      'Swagger',
    ],
    liveDemo: 'https://vietsneaker.vercel.app/',
    githubBackend: 'https://github.com/DuvNguyen/VietSneaker',
    gallery: [
      { imageUrl: '/assets/png/vietsneaker/allProducts.png', caption: 'All Products' },
      { imageUrl: '/assets/png/vietsneaker/productDetail.png', caption: 'Product Detail' },
      { imageUrl: '/assets/png/vietsneaker/cart.png', caption: 'Shopping Cart' },
      { imageUrl: '/assets/png/vietsneaker/login.png', caption: 'Login Page' },
    ],
  },
  {
    _id: '3',
    title: 'Slack: Chat Platform',
    slug: 'slack',
    order: 3,
    role: 'Backend & Cloud Architect (Personal Project)',
    subtitle:
      'A real-time messaging system built with NestJS, Apache Kafka, Socket.IO, and Redis, using a Database-per-Service microservices architecture.',
    statusBadge: 'Microservices & Kafka',
    stats: [
      {
        value: '3',
        label: 'Decoupled Microservices',
        description: 'Database-per-Service architecture separating Identity, Workspace, and Chat domains.',
      },
      {
        value: '0ms',
        label: 'Cross-Replica Broadcast Lag',
        description: 'Horizontal Socket.IO scaling via Redis Pub/Sub message distribution.',
      },
      {
        value: 'Zero-Loss',
        label: 'Partitioned Ordering',
        description: 'Kafka event streams partitioned by channelId to preserve message order.',
      },
    ],
    imageUrl: '/assets/png/slack/homepage.png',
    problemStatement:
      'Monolithic chat apps hit concurrency limits as active connections grow: a single database handles both live writes and history queries, and a failure in one module can bring down the whole app. I built this project to practice horizontal scaling across decoupled microservices.',
    process: {
      tabRationale:
        'I split the backend into 3 services: Identity Service (auth, profile, SSO), Workspace Service (workspaces, channels, permissions), and Chat Service (real-time messaging and presence).',
      contentCuration:
        'I modeled the messaging flow on public Slack and Discord architecture write-ups, focusing on WebSocket connection handling, Redis Pub/Sub fan-out, and Kafka event streams.',
      architectureData:
        'Each of the 3 services has its own PostgreSQL database via TypeORM. An API Gateway handles routing and JWT validation, Apache Kafka carries cross-service domain events, and the Redis Socket.IO adapter broadcasts live messages across replicas.',
    },
    challenges: [
      {
        title: 'Horizontal Scaling of WebSocket State across Replicas',
        issue:
          'When running multiple Chat Service instances, users connected to different containers could not receive each other\'s messages immediately.',
        attempted:
          'Sticky sessions on the reverse proxy load balancer.',
        solution:
          'Added the Socket.IO Redis Adapter using Redis Pub/Sub to fan out messages across all running nodes.',
        reason:
          'Messages published to any instance reach all connected clients, allowing Chat Service replicas to scale horizontally.',
      },
      {
        title: 'Guaranteed Message Ordering & Durability with Apache Kafka',
        issue:
          'Under burst traffic, asynchronous message processing risked out-of-order persistence and delivery inside active channels.',
        attempted:
          'Writing synchronously to PostgreSQL inside the incoming WebSocket handler.',
        solution:
          'Partitioned Kafka topics by channelId and consumed them with dedicated Consumer Groups.',
        reason:
          'Preserved FIFO ordering per channel and decoupled message ingestion from database write latency.',
      },
      {
        title: 'Cross-Domain Data Isolation (Database-per-Service Pattern)',
        issue:
          'The Chat Service needed user display names and avatars, but could not query the Identity database directly.',
        attempted:
          'Synchronous internal HTTP calls between services on every incoming message.',
        solution:
          'Used Event-Carried State Transfer over Kafka: Chat Service subscribes to UserUpdated events and keeps a local read cache.',
        reason:
          'Removed runtime coupling and synchronous hop latency, so Chat Service stays available even if Identity Service restarts.',
      },
    ],
    results: {
      modulesCount: '3 Microservices, 1 API Gateway, Kafka & Redis',
      summary:
        'Built a real-time messaging system with workspace channels, direct messages, and event-driven data sync across services.',
      practicalImpact:
        'Gave me hands-on experience with distributed microservices, Kafka partitioning, and multi-node WebSocket scaling.',
    },
    lessons: {
      whatToDoDifferently:
        'Set up lighter Docker Compose profiles early on instead of running 3 PostgreSQL instances, Kafka, and Zookeeper together for every local change.',
      nextSteps:
        'Add S3 presigned URLs for large file attachments and end-to-end encryption (E2EE) for 1-on-1 direct messages.',
    },
    overview: [
      'This project is a real-time messaging platform built on a decoupled microservices architecture, implementing channels, workspaces, direct messages, and presence updates.',
      'The backend follows the Database-per-Service pattern with three separate PostgreSQL databases via TypeORM. A reverse-proxy API Gateway routes auth and SSO requests to the Identity Service, workspace and channel updates to the Workspace Service, and live messaging to the Chat Service.',
      'Socket.IO handles WebSocket connections and scales horizontally with a Redis Adapter, while Apache Kafka manages asynchronous event streams. The frontend is built with Next.js and Tailwind CSS.',
    ],
    toolsUsed: [
      'NestJS',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'TypeORM',
      'Redis',
      'Apache Kafka',
      'Socket.IO',
      'Tailwind CSS',
      'Cloudinary',
      'Docker',
      'OAuth2 / JWT',
    ],
    githubBackend: 'https://github.com/DuvNguyen/slack-backend',
    githubFrontend: 'https://github.com/DuvNguyen/slack-frontend',
    gallery: [
      { imageUrl: '/assets/png/slack/auth.png', caption: 'Google Authentication & Register' },
      { imageUrl: '/assets/png/slack/channel_chat.png', caption: 'Real-time Channel Chat' },
      { imageUrl: '/assets/png/slack/channel_and_profile.png', caption: 'Channel and Profile Settings' },
      { imageUrl: '/assets/png/slack/self_dm.png', caption: 'Self Direct Message Feature' },
      { imageUrl: '/assets/png/slack/invite.png', caption: 'Workspace Member Invitation' },
      { imageUrl: '/assets/png/slack/darkmode.png', caption: 'Sleek Dark Mode Interface' },
    ],
  },
  {
    _id: '4',
    title: 'CareFlow: Hospital System',
    slug: 'careflow',
    order: 4,
    role: 'Backend & Applied AI Lead (University Capstone Project)',
    subtitle:
      'An outpatient clinical platform with 12+ Spring Boot microservices, PostgreSQL pgvector RAG, dual voice-to-text dictation, and evidence-cited clinical decision support.',
    statusBadge: 'Microservices & Clinical RAG',
    stats: [
      {
        value: '12+',
        label: 'Decoupled Microservices',
        description: 'Spring Boot 3 domain services with separate schemas, Eureka discovery, RabbitMQ event bus, and Spring Cloud Gateway.',
      },
      {
        value: '1,095',
        label: 'Clinical Guideline Chunks',
        description: 'Hybrid Search (HNSW dense vector + BM25 sparse full-text via RRF k=60) indexing Ministry of Health guidelines, 15,844 ICD-10 codes, and 701 DDI pairs in pgvector.',
      },
      {
        value: '93.3%',
        label: 'Hit Rate@5 (RAG)',
        description:
          'Evaluated via Stanford ARES achieving 93.3% Hit Rate@5 and 0.814 MRR across 60 adversarial clinical queries comparing BGE-M3 vs Gemini.',
      },
    ],
    imageUrl: '/assets/png/careflow/homepage.png',
    problemStatement:
      'Outpatient clinics in public hospitals face tight time pressure: doctors see dozens of patients a day, track vitals, write clinical notes, and check prescriptions against national guidelines within minutes. Legacy monoliths offer little decision support, while ungrounded LLMs risk medical hallucinations and miss Vietnamese clinical terminology. We built CareFlow as a microservices platform with an evidence-cited Clinical RAG assistant and real-time voice dictation.',
    process: {
      tabRationale:
        'We split the system into 12+ microservices following Domain-Driven Design (DDD) and Database-per-Service: Identity & eKYC, Patient Demographics, Electronic Medical Records (EMR), Appointment Scheduling, FIFO Queue Engine, Clinical Consultation, Prescription & Pharmacy, Laboratory Orders, Push Notifications, Analytics, Hospital Directory, and AI Clinical Assistant.',
      contentCuration:
        'We indexed official Vietnamese Ministry of Health datasets: 15,844 ICD-10 disease records, 701 contraindicated drug-drug interaction (DDI) pairs from Decision 5948/QĐ-BYT, and practice guidelines for Type 2 Diabetes, Hypertension, and Community-Acquired Pneumonia. Each chunk stores a hierarchical breadcrumb [Guideline > Specialty > Section] and a 768-dimensional embedding.',
      architectureData:
        'Each microservice has its own PostgreSQL database, plus PostgreSQL 16 with pgvector (0.8.7) on port 5433 using HNSW and GIN indexes. RabbitMQ handles async domain events and Spring Cloud Gateway handles ingress routing. The Next.js 15 Doctor Web frontend follows SJD Barcelona clinical layout conventions and uses Zustand for isolated state updates.',
    },
    challenges: [
      {
        title: 'Mitigating Clinical Hallucinations with Hybrid RAG & Reciprocal Rank Fusion (RRF)',
        issue:
          'Dense vector search often misses exact drug names, chemical formulas, and ICD codes, while keyword search misses paraphrased clinical symptoms, increasing hallucination risk.',
        attempted:
          'Pure dense vector similarity search using Cosine distance alone.',
        solution:
          'Built a two-tier Hybrid Search engine in Spring Boot 3 combining pgvector HNSW dense cosine search (<=>) with GIN BM25 sparse full-text ranking (tsv_content), fused via Reciprocal Rank Fusion (RRF, k=60) to retrieve the Top 5 guideline chunks, with Human-in-the-Loop prompt guardrails and verifiable evidenceRefs citations.',
        reason:
          'Links generated answers directly to official Ministry of Health guidelines so clinicians can inspect the source evidence before acting.',
      },
      {
        title: 'Zero-Latency Voice Dictation & Eliminating Form Re-render Freezes',
        issue:
          'Running real-time speech-to-text (Consultation STT) and live vitals updates inside a >2,600 LOC consultation workspace triggered React re-render cascades that froze keyboard input.',
        attempted:
          'A single React Context Provider wrapping the entire consultation tree, re-rendering top-down on every audio chunk and timer tick.',
        solution:
          'Moved audio capture (MediaRecorder), duration timers, and transcription status into an isolated Zustand store (useVoiceStore) with Cancel/Retry controls and an on-demand snapshot extractor that reads form state only when switching to the AI tab.',
        reason:
          'Eliminated typing lag during dictation while supporting one-click JSON auto-fill across 11 clinical form fields.',
      },
      {
        title: 'System-Wide SDD Refactoring & 0-Regression Baseline Harmonization',
        issue:
          'Coordinating breaking changes across 12+ microservices and a monorepo with 23,000+ symbols risked breaking cross-service contracts, event payloads, and dual voice pipelines during develop (R0-R7) integration.',
        attempted:
          'Manual grep searches and ad-hoc endpoint edits across individual services.',
        solution:
          'Used a GitNexus code intelligence graph (23,803 symbols, 52,888 relationships, 850 execution flows) for upstream/downstream impact analysis before editing, paired with Spec-Driven Development (SDD) contracts and automated tests (13/13 passing in the AI service).',
        reason:
          'Resolved 7 merge conflicts with zero regressions and kept both voice pipelines (Consultation STT and Voice Prescription) aligned across service boundaries.',
      },
    ],
    results: {
      modulesCount: '12+ Microservices, 1,095 Vector Chunks, 701 DDI Rules, 2 Frontends',
      summary:
        'Delivered an outpatient healthcare platform with Spring Boot 3 microservices, an evidence-cited Clinical RAG service, and a Doctor Web UI modeled on SJD Barcelona clinical standards.',
      practicalImpact:
        'Presented in our university capstone with end-to-end simulated outpatient journeys, from mobile queue check-in to doctor consultation, AI guideline lookup, and automated prescription safety checks.',
    },
    lessons: {
      whatToDoDifferently:
        'Define formal OpenAPI/Swagger and AsyncAPI event contracts before splitting services to reduce cross-team coordination overhead and mock delays.',
      nextSteps:
        'Deploy on-premise Whisper STT and quantized Vietnamese medical Small Language Models (e.g., Qwen 2.5 7B via LoRA) on local hospital GPU nodes to keep clinical data on-site.',
    },
    overview: [
      'CareFlow is an outpatient clinical platform built as a distributed microservices system. It covers the outpatient journey from mobile registration and QR check-in to queue management, clinical consultation, lab orders, and pharmacy dispensing.',
      'The backend runs on Spring Boot 3 and Java 21 with 12+ microservices following Domain-Driven Design (DDD) and Database-per-Service. The Clinical RAG service uses PostgreSQL 16 with pgvector (0.8.7) to index 1,095 guideline chunks from Ministry of Health directives, 15,844 ICD-10 codes, and 701 contraindicated DDI rules, combining HNSW dense cosine search and GIN BM25 full-text search via Reciprocal Rank Fusion (RRF, k=60).',
      'The Doctor Web frontend uses Next.js 15, React 19, TypeScript, and Tailwind CSS, modeled on SJD Barcelona Children\'s Hospital layout conventions. It includes a Dual Voice STT workflow: Consultation Clinical STT backed by an isolated Zustand store (useVoiceStore) for symptom dictation, and Voice Prescription drafting with entity parsing and one-click order fill.',
    ],
    toolsUsed: [
      'Java 21',
      'Spring Boot 3',
      'Spring Cloud Gateway',
      'PostgreSQL',
      'pgvector',
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Zustand',
      'Tailwind CSS',
      'RabbitMQ',
      'Docker',
      'Gemini 2.5 Flash',
      'Python',
      'GitNexus',
      'REST APIs',
    ],
    hideLiveDemo: true,
    githubBackend: 'https://github.com/ntkhai268/careflow',
    gallery: [
      { imageUrl: '/assets/png/careflow/homepage.png', caption: 'Doctor Web Dashboard & Overview' },
      { imageUrl: '/assets/png/careflow/queue-lanes.png', caption: '3-Lane Outpatient Queue Management' },
      { imageUrl: '/assets/png/careflow/consultation.png', caption: 'Clinical Consultation Workspace & Vitals' },
      { imageUrl: '/assets/png/careflow/clinical-rag.png', caption: 'Clinical RAG Assistant & Guidelines' },
      { imageUrl: '/assets/png/careflow/voice-stt.png', caption: 'Dual Voice-to-Text Dictation & Auto-Fill' },
      { imageUrl: '/assets/png/careflow/pharmacy.png', caption: 'Pharmacy Dispensing & DDI Verification' },
    ],
  },
]

export const defaultPosts: PostItem[] = [
  {
    _id: 'post-careflow-request-vi',
    title: 'Một yêu cầu đi qua hệ thống CareFlow như thế nào?',
    slug: 'luong-xu-ly-yeu-cau-careflow',
    locale: 'vi',
    publishedAt: '2026-12-10T00:00:00Z',
    excerpt: 'Theo dõi một yêu cầu tra cứu hướng dẫn trong CareFlow, từ Doctor Web qua API Gateway đến lúc câu trả lời kèm nguồn quay lại màn hình.',
    readingTime: '3 min read',
    tags: ['CareFlow', 'Kiến trúc hệ thống', 'Spring Boot', 'PostgreSQL'],
    imageUrl: '/assets/png/careflow/clinical-rag.png',
    imageAlt: 'Giao diện trợ lý tra cứu hướng dẫn trong CareFlow',
    content: `Trong [dự án CareFlow](/vi/projects/careflow), mình muốn minh họa cách một người dùng tra cứu hướng dẫn ngay trong màn hình làm việc. Bài này đi theo đúng một lượt tra cứu, từ lúc nhập câu hỏi đến lúc mở nguồn để đối chiếu.

## Từ Doctor Web đến dịch vụ tra cứu

Doctor Web gửi câu hỏi tới Spring Cloud Gateway. Gateway định tuyến yêu cầu đến dịch vụ AI lâm sàng. Phần truy xuất tài liệu nằm trong dịch vụ đó, nên frontend chỉ cần gửi câu hỏi và hiển thị câu trả lời cùng các nguồn đi kèm.

## Vì sao kết hợp tìm theo từ khóa và vector?

Một truy vấn có thể chứa thuật ngữ cụ thể hoặc diễn đạt ý bằng những từ khác với tài liệu. Tìm theo từ khóa giúp giữ lại những đoạn khớp thuật ngữ. Tìm theo vector có thể đưa lên những đoạn gần nghĩa. CareFlow thực hiện cả hai trong PostgreSQL với pgvector, rồi gộp hai danh sách để chọn các đoạn đưa vào bước soạn câu trả lời.

## Trả lời kèm nguồn để người dùng kiểm tra

Dịch vụ dùng các đoạn tìm được để soạn câu trả lời và dẫn nguồn cho phần bằng chứng đã sử dụng. Doctor Web hiển thị cả hai. Người dùng có thể mở tài liệu gốc, kiểm tra ngữ cảnh và đối chiếu xem nguồn có thực sự hỗ trợ câu trả lời hay không.

## Nếu làm tiếp, mình sẽ kiểm tra gì?

Mình sẽ chuẩn bị một bộ câu hỏi mẫu với đoạn nguồn kỳ vọng, rồi chạy chúng qua từng cách tìm và qua cách tìm kết hợp. Có hai thứ mình muốn đo riêng: đoạn nguồn đúng có xuất hiện trong nhóm kết quả đầu không, và câu trả lời có dẫn đúng đoạn đó không. Tách hai phép đo giúp mình biết nên cải thiện bước truy xuất hay bước soạn câu trả lời.

Bạn có thể mở [phần mô phỏng trên trang CareFlow](/vi/projects/careflow) để đi qua từng bước trên giao diện.`,
  },
  {
    _id: 'post-rbac-nestjs',
    title: 'Granular Multi-Role RBAC in NestJS with Custom Decorators and PostgreSQL',
    slug: 'designing-multi-role-rbac-nestjs-postgresql',
    publishedAt: '2025-02-18T10:00:00Z',
    excerpt:
      'How I structured role-based permissions in NestJS using metadata decorators, guards, and a normalized PostgreSQL schema.',
    readingTime: '6 min read',
    tags: ['NestJS', 'Architecture', 'Security', 'PostgreSQL'],
    featured: true,
    content: `Hardcoding checks like \`@Roles('ADMIN')\` works for a two-role prototype, but breaks down once you need per-resource permissions or more than a couple of user types.

When I built the auth layer for **StudyMate LMS**, I had to separate access across Students, Instructors, Staff, and Admins. Here is the pattern I used.

---

## 1. Why Inline Role Checks Break Down

Embedding role checks inside controllers or services looks like this:

\`\`\`typescript
@Get('course/:id/grades')
async getGrades(@Req() req, @Param('id') courseId: string) {
  if (req.user.role !== 'INSTRUCTOR' && req.user.role !== 'ADMIN') {
    throw new ForbiddenException('Access denied');
  }
  return this.gradesService.findByCourse(courseId);
}
\`\`\`

Three issues show up quickly:
1. **Mixed concerns:** Controllers carry both HTTP routing and authorization logic.
2. **Painful role changes:** Adding a new role (such as Teaching Assistant or Auditor) means hunting down every \`if\` check across controllers.
3. **No resource ownership check:** Being an \`INSTRUCTOR\` does not mean the user owns *this specific course*.

---

## 2. Decoupling Roles from Permissions

Instead of tying routes to role names, I mapped **Permissions** to Roles and attached **Permission Requirements** to routes:

- **Role:** \`INSTRUCTOR\`
- **Permissions:** \`courses:create\`, \`courses:read\`, \`grades:update\`, \`content:publish\`

### PostgreSQL Schema

Four tables handle the mapping:

\`\`\`sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE roles (
  id VARCHAR(64) PRIMARY KEY, -- e.g. 'ADMIN', 'INSTRUCTOR', 'STUDENT'
  description TEXT
);

CREATE TABLE permissions (
  id VARCHAR(64) PRIMARY KEY, -- e.g. 'courses:write', 'analytics:view'
  category VARCHAR(64) NOT NULL
);

CREATE TABLE role_permissions (
  role_id VARCHAR(64) REFERENCES roles(id) ON DELETE CASCADE,
  permission_id VARCHAR(64) REFERENCES permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);
\`\`\`

---

## 3. Custom Metadata Decorator in NestJS

NestJS attaches metadata to route handlers with \`SetMetadata\`:

\`\`\`typescript
// permissions.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS_KEY = 'permissions';
export const RequirePermissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
\`\`\`

Controllers then declare what they need at the route level:

\`\`\`typescript
@Get('course/:id/grades')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('grades:read')
async getGrades(@Param('id') courseId: string) {
  return this.gradesService.findByCourse(courseId);
}
\`\`\`

---

## 4. The PermissionsGuard

The guard reads the route metadata and checks the authenticated user's permission list:

\`\`\`typescript
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()]
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.permissions) {
      throw new ForbiddenException('User permissions could not be verified');
    }

    const hasAll = requiredPermissions.every((perm) =>
      user.permissions.includes(perm)
    );

    if (!hasAll) {
      throw new ForbiddenException('Insufficient privileges for this resource');
    }

    return true;
  }
}
\`\`\`

---

## 5. Avoiding Permission Queries on Every Request

Querying PostgreSQL for permissions on every API call adds unnecessary round-trips. Two ways to avoid that:
1. **JWT claims:** For static or rarely changing permissions, embed the permission list in the signed access token.
2. **Redis cache:** When admins need to revoke permissions immediately, cache \`user:{id}:permissions\` in Redis with a 15-minute TTL and delete the key when a role changes.

Separating roles from permissions and enforcing them in a shared guard keeps controllers focused on routing and lets you add new roles in data rather than code.`,
  },
  {
    _id: 'post-redis-spring-boot',
    title: 'Redis Caching Patterns in Spring Boot',
    slug: 'sub-millisecond-redis-caching-spring-boot',
    publishedAt: '2025-01-28T09:30:00Z',
    excerpt:
      'How I added cache-aside Redis caching, Jackson JSON serialization, and stampede protection to VietSneaker.',
    readingTime: '7 min read',
    tags: ['Spring Boot', 'Redis', 'Performance', 'Java'],
    featured: true,
    content: `During the development of **VietSneaker**, repeated queries for popular product catalogs started saturating MySQL connections.

I added a caching layer with **Redis** and **Spring Boot Cache Abstraction**. Here is how I set up cache-aside loading, JSON serialization, and stampede protection.

---

## 1. Cache-Aside Pattern

For the read-heavy product catalog, we used **Cache-Aside (Lazy-Loading)**:
1. The service checks Redis for the cache key (e.g., \`products:page:1:brand:nike\`).
2. On a **Cache Hit**, it returns the cached payload.
3. On a **Cache Miss**, it queries MySQL via Spring Data JPA, stores the serialized result in Redis with a TTL, and returns it.

\`\`\`mermaid
flowchart LR
    Client --> API[Spring Boot Service]
    API -- 1. Query Cache --> Redis[(Redis Cache)]
    Redis -. Hit .-> API
    API -- 2. Miss: Query DB --> MySQL[(MySQL DB)]
    MySQL -. Result .-> API
    API -- 3. Store Cache --> Redis
\`\`\`

---

## 2. Spring Boot Redis Configuration and JSON Serialization

Spring's default \`JdkSerializationRedisSerializer\` writes binary payloads that are unreadable in \`redis-cli\` and break if class fields change.

We configured **Jackson JSON Serialization** instead:

\`\`\`java
@Configuration
@EnableCaching
public class RedisConfig {

    @Bean
    public RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(30))
            .disableCachingNullValues()
            .serializeKeysWith(
                RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer())
            )
            .serializeValuesWith(
                RedisSerializationContext.SerializationPair.fromSerializer(
                    new GenericJackson2JsonRedisSerializer()
                )
            );
    }
}
\`\`\`

---

## 3. Using @Cacheable and Cache Invalidation

Spring's cache annotations keep the service layer concise:

\`\`\`java
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    @Cacheable(value = "products", key = "#id", unless = "#result == null")
    public ProductResponseDTO getProductById(Long id) {
        return productRepository.findById(id)
            .map(ProductResponseDTO::fromEntity)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    @CacheEvict(value = "products", key = "#id")
    @Transactional
    public ProductResponseDTO updateProduct(Long id, UpdateProductDTO dto) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        product.updateFromDto(dto);
        Product saved = productRepository.save(product);
        return ProductResponseDTO.fromEntity(saved);
    }
}
\`\`\`

---

## 4. Handling Cache Penetration and Stampedes

### Cache Penetration (Non-existent IDs)
Repeated requests for non-existent IDs (\`id=999999\`) miss the cache every time and hit the database.
- **Fix:** Cache null results with a short TTL (such as 60 seconds), or place a Bloom Filter in front of the lookup.

### Cache Stampede (Hot Key Expiration)
When a popular key expires, concurrent requests all miss at once and query the database simultaneously.
- **Fix:** Use a distributed Redis lock (\`Redisson\` or \`SETNX\`) so only one worker recomputes the value while other threads wait briefly.

---

## 5. Measured Results

| Metric | Before Redis | With Redis Cache | Improvement |
| :--- | :--- | :--- | :--- |
| **Catalog Response Time (p95)** | 185 ms | 12 ms | **93.5% reduction** |
| **Database CPU Utilization** | 78% under load | 14% under load | **82% reduction** |
| **Max Concurrent Users** | ~400 req/sec | ~3,200 req/sec | **8x throughput** |

Good key naming, readable JSON serialization, explicit TTLs, and invalidation on writes matter more than the cache annotation itself.`,
  },
  {
    _id: 'post-kafka-docker-microservices',
    title: 'Decoupling Chat Workloads with Apache Kafka and Docker',
    slug: 'event-driven-microservices-kafka-docker',
    publishedAt: '2025-01-10T14:00:00Z',
    excerpt:
      'How I decoupled real-time chat ingestion from database persistence using Kafka partition keys and Docker Compose.',
    readingTime: '8 min read',
    tags: ['Kafka', 'Microservices', 'Docker', 'System Design'],
    featured: false,
    content: `If service A makes a synchronous HTTP call to service B and service B blocks on a slow database write, service A's connection pool fills up quickly under traffic spikes.

In my chat microservices project, I decoupled message ingestion from database persistence using **Apache Kafka**, partition-key ordering, and **Docker Compose**.

---

## 1. The Bottleneck

In the real-time chat flow:
- Clients connect over WebSocket gateways.
- Messages in active channels need to be broadcast immediately to connected users.
- At the same time, messages must be persisted, notifications queued, and search indexes updated.

Inserting every message into PostgreSQL synchronously inside the WebSocket handler blocked the event loop.

---

## 2. Event-Driven Flow

\`\`\`mermaid
flowchart TD
    Client1[Client WebSocket] --> WS[WebSocket Gateway Service]
    WS -- 1. Emit to Socket.IO Adapter --> Redis[(Redis Pub/Sub)]
    Redis --> WS2[Other Connected Clients]
    WS -- 2. Produce Event (channelId key) --> Kafka[Apache Kafka Cluster]
    Kafka --> CG1[Chat Persistence Consumer]
    Kafka --> CG2[Notification Consumer]
    CG1 --> Postgres[(PostgreSQL Database)]
    CG2 --> PushService[Push Notification Worker]
\`\`\`

Publishing an event to Kafka lets the WebSocket Gateway respond in under **3ms** without waiting for disk writes.

---

## 3. FIFO Ordering with Kafka Partition Keys

In chat, message order matters. If Alice sends *"Hello"* and then *"How are you?"*, Bob should not see them reversed.

Kafka guarantees ordering **within a single partition**, not across different partitions of a topic.

To preserve per-channel order:
\`\`\`typescript
await this.kafkaProducer.send({
  topic: 'chat.messages.v1',
  messages: [
    {
      key: message.channelId, // All messages for a given channel hash to the same partition
      value: JSON.stringify({
        messageId: message.id,
        channelId: message.channelId,
        senderId: message.senderId,
        content: message.content,
        timestamp: message.createdAt,
      }),
    },
  ],
});
\`\`\`

Using \`channelId\` as the message key makes Kafka's murmur2 partitioner send all messages for the same channel to the same partition, so they are consumed in order.

---

## 4. Local Setup with Docker Compose

I defined the local Kafka and Zookeeper topology in Docker Compose:

\`\`\`yaml
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:7.5.0
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000

  kafka:
    image: confluentinc/cp-kafka:7.5.0
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka:29092,PLAINTEXT_HOST://localhost:9092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,PLAINTEXT_HOST:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: PLAINTEXT
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1
\`\`\`

---

## 5. Handling Consumer Failures with Dead Letter Queues (DLQ)

If a malformed message fails JSON parsing or hits a database constraint in the consumer, crashing without committing the offset creates a retry loop. To avoid that:
1. Wrap message handling in a \`try/catch\`.
2. After 3 failed retries with exponential backoff, send the failed message to a **Dead Letter Queue (DLQ)** topic (\`chat.messages.dlq\`).
3. Commit the offset and log an alert for inspection.

Moving persistence behind Kafka with \`channelId\` partition keys keeps WebSocket latency low while preserving message order per channel.`,
  },
]
