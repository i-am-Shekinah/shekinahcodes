export interface ProjectCardProps {
    title: string;
    description: string;
    tools: string[];
    githubLink: string;
    liveLink?: string;
    colorClass: string;
    glowClass: string;
}

export const projects: ProjectCardProps[] = [
    {
        title: 'Project In-Law',
        description: 'Satirical holiday companion booking platform combining a Next.js App Router storefront, a five-stage booking wizard with Africa/Lagos schedule validation, and dual persistence: a Zustand/localStorage demo portal alongside Clerk-authenticated personal accounts backed by Neon PostgreSQL and Prisma. Features REST API routes, Svix-verified Clerk lifecycle webhooks, transactional booking creation with idempotency keys, server-side pricing snapshots, Zod validation, Vitest suites, and GitHub Actions CI. All bookings and pricing are fictional and simulated.',
        tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk', 'PostgreSQL', 'Prisma', 'Zustand', 'Zod', 'Vitest'],
        githubLink: 'https://github.com/i-am-Shekinah/project-in-law',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'Resta',
        description: 'Full-stack restaurant ordering and table reservation platform pairing a Django REST Framework API and PostgreSQL backend with a React SPA. Implements JWT authentication with role-based access control (customer, staff, admin), server-authoritative modifier validation and simulated checkout inside atomic transactions, race-condition-safe table reservations via select_for_update row locking and a partial unique constraint, N+1-optimized queries, Cloudinary media storage, and 72 automated Django tests.',
        tools: ['Django', 'DRF', 'PostgreSQL', 'React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'JWT'],
        githubLink: 'https://github.com/i-am-Shekinah/resta',
        liveLink: 'https://resta-gilt.vercel.app',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'TaskFlow API',
        description: 'Authenticated, owner-scoped task management REST API built with Express 5, TypeScript, and Mongoose on MongoDB. Uses an Express app factory for isolated testing, Zod-validated environment configuration and request schemas, rate-limited auth endpoints with bcryptjs password hashing and 7-day JWT Bearer auth, centralized error mapping, and indexed filterable/paginated task CRUD. Verified by Vitest and Supertest integration tests against mongodb-memory-server and linted with Biome.',
        tools: ['TypeScript', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT', 'Vitest', 'Supertest'],
        githubLink: 'https://github.com/i-am-Shekinah/taskflow-api',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Prizeet Redesign',
        description: 'Responsive landing page UI redesign for the Prizeet gadget-comparison storefront, implemented as a client-side React and Vite SPA using static data. Organizes the page into reusable section and UI components—including a responsive smartphone grid, interactive FAQ accordion, Radix/CVA button primitives, AOS scroll animations, and smooth back-to-top navigation—focused on visual hierarchy, mobile-first layout, and component modularity.',
        tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'DaisyUI', 'React Router'],
        githubLink: 'https://github.com/i-am-Shekinah/prizeet-redesign',
        liveLink: 'https://prizeet-redesignio.vercel.app/',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'Work Nest',
        description: 'Full-stack internal operations platform for managing bookings, clients, departments, employees, and invitation-based onboarding with ADMIN and STAFF role-based access control. Combines a NestJS REST API (Prisma/PostgreSQL, Passport JWT, class-validator, Swagger/OpenAPI docs, Nodemailer email flows, transactional updates, soft deletes, Prisma exception mapping, and start-time booking conflict checks) with a Next.js frontend featuring a same-origin API proxy, generated OpenAPI TypeScript contracts, React Hook Form + Zod validation, and TanStack Query.',
        tools: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'TanStack Query', 'Swagger'],
        githubLink: 'https://github.com/i-am-Shekinah/work-nest',
        liveLink: 'https://work-nest-self.vercel.app',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'Medical Term Explainer',
        description: 'AI-powered educational web app that translates clinical jargon into plain-language explanations using Python, Gradio Blocks, and LangChain with Google Gemini (gemini-3.5-flash). Formats responses through a structured PromptTemplate into a one-sentence definition, analogy-based explanation, common context, doctor questions, and an educational disclaimer, with streaming status feedback and live hosting on Hugging Face Spaces.',
        tools: ['Python', 'Gradio', 'LangChain', 'Gemini API', 'Hugging Face Spaces'],
        githubLink: 'https://github.com/i-am-Shekinah/medical-term-explainer',
        liveLink: 'https://shekinahcodes-medical-term-explainer.hf.space',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Nudge',
        description: 'Privacy-first email-to-calendar assistant structured as a pnpm-workspace monorepo combining a NestJS 12 API, Next.js 16 web dashboard, Capacitor 7 Android wrapper, and shared package. Uses heuristic pre-filtering and batched Google Gemini structured-output classification (with backoff and fallback model handling) to detect actionable events without storing email bodies, AES-256-GCM OAuth token encryption, BullMQ/Redis retry queues, Google Calendar sync with undo, scheduled retention cleanup, Resend/push notifications, and 17 Vitest unit and e2e test suites.',
        tools: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Gemini API', 'Capacitor', 'Vitest'],
        githubLink: 'https://github.com/i-am-Shekinah/nudge',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'ClientNest',
        description: 'Lightweight multi-module appointment and client management backend built with Java 21, Spring Boot 3.5, Maven, and PostgreSQL. Separates concerns across auth, business, security, user, service, and service-gateway modules, featuring Spring Security JWT authentication with persisted refresh tokens, role-based @PreAuthorize access control, MapStruct DTO mapping, paginated CRUD endpoints with soft deletes, global exception handling, Springdoc OpenAPI/Swagger docs, and Docker Compose PostgreSQL setup.',
        tools: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'JWT', 'MapStruct', 'Swagger', 'Docker'],
        githubLink: 'https://github.com/i-am-Shekinah/clientnest',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'Cart Assessment',
        description: 'Full-stack product catalogue and shopping cart application pairing a React 19, Vite, and Tailwind CSS v4 SPA with an Express 5, TypeScript, and MongoDB (Mongoose) REST API. Implements bcryptjs/JWT authentication, Zod request validation, public product browsing and details, protected product CRUD endpoints, Axios integration, React Router protected routes, and Context API cart management with checkout flow.',
        tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT'],
        githubLink: 'https://github.com/i-am-Shekinah/cart-assessment',
        liveLink: 'https://cart-assessment-sepia.vercel.app',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Movie Recommender',
        description: 'Content-based movie recommendation web app built with Python, Pandas, Scikit-learn, and Streamlit. Processes a 9,742-title movie dataset by vectorizing genre metadata with TfidfVectorizer and computing cosine similarity scores to return the top five similar titles for any user-selected film.',
        tools: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
        githubLink: 'https://github.com/i-am-Shekinah/movie-recommender',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
];

