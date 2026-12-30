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
];

