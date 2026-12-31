export type ProjectCategory = "Full-Stack" | "Backend" | "AI/ML" | "Frontend";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
    "All",
    "Full-Stack",
    "Backend",
    "AI/ML",
    "Frontend",
];

export interface ProjectCardProps {
    title: string;
    description: string;
    tools: string[];
    categories: ProjectCategory[];
    featured?: boolean;
    githubLink: string;
    liveLink?: string;
    colorClass: string;
    glowClass: string;
}

export const projects: ProjectCardProps[] = [
    {
        title: 'Nudge',
        description: 'Privacy-first email-to-calendar assistant in a pnpm monorepo (NestJS 12 API, Next.js 16 dashboard, Capacitor 7 Android wrapper) using heuristic filtering and batched Gemini classification with backoff and fallback models. Features zero email-body storage, AES-256-GCM OAuth token encryption, BullMQ/Redis retries, Google Calendar sync with undo, scheduled cleanup, and 17 Vitest suites.',
        tools: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis', 'Gemini API', 'Capacitor', 'Vitest'],
        categories: ['Full-Stack', 'AI/ML'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/nudge',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'Resta',
        description: 'Full-stack restaurant ordering and table reservation platform pairing a Django REST Framework API and PostgreSQL backend with a React SPA. Implements JWT RBAC, server-authoritative checkout inside atomic transactions, race-condition-safe table booking (select_for_update and a partial unique constraint), N+1 query optimizations, and 72 Django tests.',
        tools: ['Django', 'DRF', 'PostgreSQL', 'React', 'Vite', 'TanStack Query', 'Tailwind CSS', 'JWT'],
        categories: ['Full-Stack'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/resta',
        liveLink: 'https://resta-gilt.vercel.app',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'Project In-Law',
        description: 'Satirical holiday companion booking platform with a Next.js App Router storefront, five-stage booking wizard (Africa/Lagos schedule validation), and dual persistence: a Zustand/localStorage demo portal plus Clerk-authenticated accounts on Neon PostgreSQL and Prisma. Includes Svix-verified webhooks, idempotent transactional bookings, pricing snapshots, Zod validation, Vitest suites, and GitHub Actions CI.',
        tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk', 'PostgreSQL', 'Prisma', 'Zustand', 'Zod', 'Vitest'],
        categories: ['Full-Stack'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/project-in-law',
        liveLink: 'https://project-in-law.vercel.app',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Work Nest',
        description: 'Internal operations platform for bookings, clients, departments, employees, and invitation onboarding with ADMIN and STAFF RBAC. Pairs a NestJS + Prisma/PostgreSQL API (JWT, Swagger, Nodemailer, soft deletes, start-time conflict checks) with a Next.js frontend using a same-origin API proxy, generated OpenAPI types, React Hook Form + Zod, and TanStack Query.',
        tools: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'TanStack Query', 'Swagger'],
        categories: ['Full-Stack'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/work-nest',
        liveLink: 'https://work-nest-self.vercel.app',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'TaskFlow API',
        description: 'Authenticated, owner-scoped task management REST API built with Express 5, TypeScript, and Mongoose on MongoDB. Features an isolated app factory, Zod-validated env and request schemas, rate-limited bcryptjs/JWT auth, centralized error mapping, indexed paginated CRUD, Biome linting, and 14 Vitest/Supertest tests on mongodb-memory-server.',
        tools: ['TypeScript', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT', 'Vitest', 'Supertest'],
        categories: ['Backend'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/taskflow-api',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'ClientNest',
        description: 'Multi-module appointment and client management backend built with Java 21, Spring Boot 3.5, Maven, and PostgreSQL across six modules (auth, business, security, user, service, service-gateway). Includes Spring Security JWT auth with persisted refresh tokens, @PreAuthorize RBAC, MapStruct DTOs, paginated soft-delete CRUD, OpenAPI docs, and Docker Compose setup.',
        tools: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'JWT', 'MapStruct', 'Swagger', 'Docker'],
        categories: ['Backend'],
        featured: true,
        githubLink: 'https://github.com/i-am-Shekinah/clientnest',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Medical Term Explainer',
        description: 'AI educational web app that translates clinical jargon into plain English using Python, Gradio Blocks, and LangChain with Google Gemini (gemini-3.5-flash). Uses a structured PromptTemplate to return a concise definition, analogy, context, doctor questions, and disclaimer with streaming status feedback on Hugging Face Spaces.',
        tools: ['Python', 'Gradio', 'LangChain', 'Gemini API', 'Hugging Face Spaces'],
        categories: ['AI/ML'],
        githubLink: 'https://github.com/i-am-Shekinah/medical-term-explainer',
        liveLink: 'https://shekinahcodes-medical-term-explainer.hf.space',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
    {
        title: 'Prizeet Redesign',
        description: 'Responsive landing page redesign for the Prizeet gadget-comparison storefront built as a client-side React, TypeScript, and Vite SPA with static data. Features reusable section and UI components, a responsive smartphone grid, interactive FAQ accordion, Radix/CVA button primitives, AOS scroll animations, and back-to-top navigation.',
        tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'DaisyUI', 'React Router'],
        categories: ['Frontend'],
        githubLink: 'https://github.com/i-am-Shekinah/prizeet-redesign',
        liveLink: 'https://prizeet-redesignio.vercel.app/',
        colorClass: "text-neon-purple",
        glowClass: "drop-shadow-[0_0_2px_rgba(188,19,254,0.6)]"
    },
    {
        title: 'Cart Assessment',
        description: 'Full-stack product catalogue and shopping cart pairing a React 19, Vite, and Tailwind CSS v4 SPA with an Express 5, TypeScript, and MongoDB REST API. Supports bcryptjs/JWT auth, Zod validation, public browsing, protected product CRUD, Axios integration, protected routes, and Context API cart management.',
        tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT'],
        categories: ['Full-Stack'],
        githubLink: 'https://github.com/i-am-Shekinah/cart-assessment',
        liveLink: 'https://cart-assessment-sepia.vercel.app',
        colorClass: "text-neon-blue",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,217,255,0.6)]"
    },
    {
        title: 'Movie Recommender',
        description: 'Content-based movie recommendation app built with Python, Pandas, Scikit-learn, and Streamlit. Vectorizes genre metadata across 9,742 titles with TfidfVectorizer and computes cosine similarity to return the top five similar films.',
        tools: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
        categories: ['AI/ML'],
        githubLink: 'https://github.com/i-am-Shekinah/movie-recommender',
        colorClass: "text-neon-green",
        glowClass: "drop-shadow-[0_0_2px_rgba(0,255,65,0.6)]"
    },
];

