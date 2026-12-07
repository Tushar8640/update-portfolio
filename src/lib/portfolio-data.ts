export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "starconnect",
    role: "Software Engineer (Full Stack)",
    company: "StarConnect",
    location: "Dhaka, Bangladesh",
    period: "Dec 2025 — Present",
    current: true,
    summary:
      "Architecting real-time professional networking workflows, high-performance Next.js frontends, and event-driven NestJS microservices.",
    highlights: [
      "Built production-grade platform features with Next.js, React, and TypeScript",
      "Achieved ~100% Lighthouse performance score through aggressive frontend optimization",
      "Delivered real-time chat, video calls, webinars, and scheduling workflows",
      "Contributed to backend microservices with NestJS, RabbitMQ, Redis, and Elasticsearch",
    ],
    stack: ["Next.js", "React", "TypeScript", "NestJS", "RabbitMQ", "Redis", "Elasticsearch", "Socket.IO"],
  },
  {
    id: "ideachord",
    role: "Full Stack Developer",
    company: "IdeaChord Inc",
    location: "Dhaka, Bangladesh",
    period: "July 2023 — Dec 2025",
    summary:
      "Engineered multi-tenant SaaS platforms, university student management systems, and beneficiary fund management dashboards.",
    highlights: [
      "Developed university student management and beneficiary fund management systems with Next.js, NestJS, Prisma, and MySQL",
      "Built optimized APIs, role-based authentication, and responsive administrative dashboards",
      "Improved database query performance and maintainability across operational workflows",
      "Delivered production SaaS platforms using Next.js, NestJS, Express, PostgreSQL, MongoDB, Prisma, and JWT",
    ],
    stack: ["Next.js", "NestJS", "Prisma", "MySQL", "PostgreSQL", "MongoDB", "Express", "JWT"],
  },
  {
    id: "zivaka",
    role: "Web Developer",
    company: "Zivaka LLP",
    location: "Kolkata, India",
    period: "Jan 2022 — Aug 2022",
    summary:
      "Built scalable REST APIs and full-stack real estate listing & admin management web applications.",
    highlights: [
      "Developed scalable REST APIs with Node.js, Express, MongoDB, and Mongoose",
      "Built a real estate business website with React for apartment sales and property listings",
      "Created admin dashboard workflows for property updates, client interactions, and operations",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Material UI", "Bootstrap"],
  },
];

export const skillCategories = [
  {
    title: "Frontend & UI Craft",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Redux Toolkit",
      "RTK Query",
      "Material UI",
      "Framer Motion",
      "GSAP",
      "React Native / Expo",
    ],
  },
  {
    title: "Backend & Distributed Systems",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "GraphQL / Apollo",
      "Socket.IO",
      "Redis",
      "RabbitMQ",
      "Elasticsearch",
      "BullMQ",
      "JWT & RBAC Auth",
    ],
  },
  {
    title: "Data, Infra & Delivery",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "Supabase",
      "pnpm Monorepos",
      "Vercel & Docker",
      "Performance / Lighthouse",
      "Git & CI/CD",
    ],
  },
] as const;

export const allTechStack = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "GraphQL",
  "Redis",
  "RabbitMQ",
  "Elasticsearch",
  "Socket.IO",
  "Tailwind CSS",
  "MongoDB",
  "Redux Toolkit",
  "GSAP",
  "Framer Motion",
  "Supabase",
] as const;

export const portfolioStats = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Lighthouse Score", value: 100, suffix: "%" },
  { label: "Shipped Products", value: 7, suffix: "+" },
  { label: "Tech Articles", value: 18, suffix: "+" },
] as const;
