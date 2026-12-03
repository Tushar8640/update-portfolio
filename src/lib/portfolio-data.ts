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
    period: "July 2025 — Present",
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
    period: "July 2023 — July 2025",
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

/** localStorage key for the design the visitor marked as their pick in /design. */
export const PICK_STORAGE_KEY = "portfolio-design-pick";

export const designVariants = [
  {
    id: "1",
    name: "Obsidian Bento",
    subtitle: "Dribbble / Linear Dark Bento + GSAP Scroll",
    tag: "Dark Bento",
    accent: "from-cyan-400 to-emerald-400",
    bgPreview: "bg-[#06070a]",
  },
  {
    id: "2",
    name: "Swiss Editorial",
    subtitle: "Behance / Awwwards Kinetic Typography",
    tag: "Editorial Light",
    accent: "from-orange-500 to-red-500",
    bgPreview: "bg-[#f6f4ef]",
  },
  {
    id: "3",
    name: "3D Studio & Terminal",
    subtitle: "Interactive Terminal + 3D Tilt Spatial UI",
    tag: "3D Interactive",
    accent: "from-violet-400 to-cyan-400",
    bgPreview: "bg-[#070812]",
  },
  {
    id: "4",
    name: "Neo-Brutalist Pop",
    subtitle: "Bold Gumroad / Figma Config Tactile Borders",
    tag: "Neo-Brutalism",
    accent: "from-yellow-400 to-pink-500",
    bgPreview: "bg-[#fff8dc]",
  },
  {
    id: "5",
    name: "Spatial Glass OS",
    subtitle: "VisionOS / macOS Frosted Windows + App Dock",
    tag: "Glassmorphism",
    accent: "from-sky-400 to-indigo-400",
    bgPreview: "bg-[#0b1020]",
  },
  {
    id: "6",
    name: "Cyberpunk Neon HUD",
    subtitle: "Sci-Fi Tactical Grid + Laser Magenta & Cyan",
    tag: "Cyberpunk",
    accent: "from-fuchsia-500 to-cyan-400",
    bgPreview: "bg-[#040409]",
  },
  {
    id: "7",
    name: "Zen Japanese Minimal",
    subtitle: "Calm Washi Paper + Matcha Moss Craft",
    tag: "Minimalist",
    accent: "from-emerald-700 to-stone-500",
    bgPreview: "bg-[#f2efe9]",
  },
  {
    id: "8",
    name: "Executive Clean Light",
    subtitle: "Stripe / Vercel High-Trust Crisp Engineering",
    tag: "Clean SaaS",
    accent: "from-emerald-500 to-teal-500",
    bgPreview: "bg-white",
  },
  {
    id: "9",
    name: "Noir Cinema & Gold",
    subtitle: "Awwwards Luxury Dark Velvet + Champagne Gold",
    tag: "Luxury Noir",
    accent: "from-amber-400 to-yellow-600",
    bgPreview: "bg-[#0b0a09]",
  },
  {
    id: "10",
    name: "Interactive VS Code IDE",
    subtitle: "Clickable File Explorer, Tabs & Code Editor UI",
    tag: "Developer IDE",
    accent: "from-blue-400 to-purple-400",
    bgPreview: "bg-[#1e1e1e]",
  },
  {
    id: "11",
    name: "Aurora Light",
    subtitle: "Soft Pastel Mesh Gradient + Rounded Cards",
    tag: "Soft Light",
    accent: "from-violet-400 to-sky-300",
    bgPreview: "bg-[#fbfaff]",
  },
  {
    id: "12",
    name: "Horizontal Showcase",
    subtitle: "Pinned Horizontal Project Reel + Warm Charcoal",
    tag: "Scroll Story",
    accent: "from-orange-400 to-rose-400",
    bgPreview: "bg-[#121110]",
  },
  {
    id: "13",
    name: "Engineering Blueprint",
    subtitle: "Technical Drawing Grid + Animated System Schematic",
    tag: "Blueprint",
    accent: "from-sky-300 to-amber-300",
    bgPreview: "bg-[#0b2a4a]",
  },
  {
    id: "14",
    name: "Sticky Split Profile",
    subtitle: "Fixed Identity Column + Scrolling Story, Warm Sand",
    tag: "Split Layout",
    accent: "from-orange-700 to-lime-700",
    bgPreview: "bg-[#f4efe6]",
  },
  {
    id: "15",
    name: "Bauhaus Geometric",
    subtitle: "Primary Colour Poster Grid + Scroll-Driven Shapes",
    tag: "Modernist",
    accent: "from-red-600 to-blue-700",
    bgPreview: "bg-[#f3ecdc]",
  },
  {
    id: "16",
    name: "Ink & Paper",
    subtitle: "Monochrome Swiss Index + Expanding Project Rows",
    tag: "Minimal Mono",
    accent: "from-zinc-900 to-zinc-500",
    bgPreview: "bg-white",
  },
  {
    id: "17",
    name: "Midnight Minimal",
    subtitle: "Quiet Dark Column + Single Mint Accent Accordion",
    tag: "Minimal Dark",
    accent: "from-emerald-300 to-teal-200",
    bgPreview: "bg-[#0d0d0f]",
  },
  {
    id: "18",
    name: "The Letter",
    subtitle: "Typeset Single-Column Reading Page + Footnotes",
    tag: "Minimal Serif",
    accent: "from-blue-800 to-stone-500",
    bgPreview: "bg-[#fdfcf9]",
  },
  {
    id: "19",
    name: "Klein Blue",
    subtitle: "One Bold Colour, Big Type, Menu Overlay + Detail Drawer",
    tag: "Minimal Bold",
    accent: "from-blue-700 to-indigo-600",
    bgPreview: "bg-white",
  },
  {
    id: "20",
    name: "Index Table",
    subtitle: "Searchable, Sortable Project Table, Information-First",
    tag: "Minimal Data",
    accent: "from-orange-700 to-stone-500",
    bgPreview: "bg-[#f5f5f4]",
  },
] as const;
