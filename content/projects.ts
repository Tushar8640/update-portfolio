export type ProjectScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  /** Cover image used for the hover preview and drawer. */
  image: string;
  imagePosition?: "top" | "center";
  imageFit?: "cover" | "contain";
  featured?: boolean;
  screenshots?: ProjectScreenshot[];
  tags: string[];
  href?: string;
  repo?: string;
  frontendRepo?: string;
  backendRepo?: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "accessguard-rag",
    title: "AccessGuard RAG — Role-Based Internal Knowledge Base Chatbot",
    image: "/projects/accessguard-rag/website-hero.png",
    imagePosition: "top",
    description:
      "A role-aware internal knowledge base chatbot. A demo role switcher (Guest, Employee, Admin) decides which documents can be searched, access filtering is applied inside the vector search before ranking, and every answer streams back as markdown with numbered source citations. Includes an admin dashboard to upload, list and delete documents.",
    tags: ["Next.js", "App Router", "TypeScript", "Vercel AI SDK", "Gemini", "Pinecone", "shadcn/ui", "Tailwind CSS", "RAG"],
    href: "https://accessguard-rag.vercel.app",
    highlights: [
      "Access control is enforced in the Pinecone query itself (metadata filter on access level), so restricted chunks are never retrieved for a lower role; a check script confirms zero leaks across roles",
      "Retrieval-augmented answers: Pinecone-hosted embeddings (llama-text-embed-v2) find matching sections, then Gemini answers only from those sources with [n] citations; if nothing is relevant enough it replies that it could not find an answer instead of guessing",
      "ChatGPT-style streaming chat with full markdown rendering (tables, code highlighting, lists), light/dark/system themes and a responsive mobile layout",
      "Admin dashboard to upload text, chunk and embed it, list and delete documents, protected by a token in production; corpus of 58 synthetic and public documents kept in the repo and seeded with a script",
      "Demo project: no login (roles are switched in the UI) and intended for anonymised or synthetic content only; the live site is read-only, so uploads are disabled",
    ],
    screenshots: [
      { src: "/projects/accessguard-rag/website-hero.png", alt: "AccessGuard RAG chat home with role switcher", width: 1512, height: 785 },
      { src: "/projects/accessguard-rag/chat-admin-answer.png", alt: "Admin role answering a question with source citations", width: 1512, height: 785 },
      { src: "/projects/accessguard-rag/chat-guest-denied-dark.png", alt: "Guest role asking about restricted content and getting no answer, dark theme", width: 1512, height: 785 },
      { src: "/projects/accessguard-rag/chat-about-developer-dark.png", alt: "About the developer shortcut returning a formatted markdown answer, dark theme", width: 1512, height: 785 },
      { src: "/projects/accessguard-rag/dashboard.png", alt: "Admin dashboard for uploading and managing documents", width: 1512, height: 785 },
      { src: "/projects/accessguard-rag/mobile-chat.png", alt: "Mobile layout with employee answer and citations", width: 340, height: 710 },
    ],
  },
  {
    slug: "pagelight",
    title: "Pagelight — Offline E-Book Reader for Android",
    image: "/projects/pagelight/website-hero.png",
    imagePosition: "center",
    featured: true,
    description:
      "A free, offline e-book reader for Android with a Material 3 interface. Reads EPUB, PDF, TXT, Markdown and HTML, with study tools, reading statistics and optional on-device natural voice. Comes with a companion website.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Android", "WebView", "sherpa-onnx", "Next.js", "GSAP"],
    href: "https://pagelight-omega.vercel.app",
    repo: "https://github.com/tusar1mran/pagelight",
    highlights: [
      "Library dashboard with daily-goal ring, reading streak, search, grid/list views and five sort orders",
      "Reader with five themes, custom fonts, spacing controls, highlights in four colours, notes, bookmarks and Markdown export",
      "Read aloud with paragraph tracking; optional offline voice via sherpa-onnx (Kokoro), downloaded only if the user turns it on",
      "Offline-first with no accounts; known limitations are documented in the repo",
    ],
    screenshots: [
      { src: "/projects/pagelight/website-hero.png", alt: "Pagelight website hero", width: 1440, height: 900 },
      { src: "/projects/pagelight/library-home.png", alt: "Library home with daily goal and continue reading", width: 1080, height: 2400 },
      { src: "/projects/pagelight/reading-insights.png", alt: "Reading insights and statistics", width: 1080, height: 2400 },
      { src: "/projects/pagelight/settings.png", alt: "Reader settings", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "spendly",
    title: "Spendly — Private Offline Expense Tracker",
    image: "/projects/spendly/website-hero.png",
    imagePosition: "center",
    featured: true,
    description:
      "An offline-first expense tracker for Android with unlimited wallets, budgets with alerts, recurring bills, lent-and-borrowed tracking and savings goals. All data stays on the device; CSV and Excel export is free.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "MVVM", "Android", "React", "Vite"],
    href: "https://tryspendly.vercel.app",
    repo: "https://github.com/tusar1mran/spendly",
    highlights: [
      "Unlimited wallets with transfers and fee handling, 22 display currencies and privacy mode",
      "Overall and per-category monthly budgets with 80% and 100% alerts",
      "On-device SMS import for Bangladesh mobile wallets and banks, de-duplicated by transaction ID",
      "Landing page built with Vite, React, GSAP and Framer Motion; screenshots use the app's built-in demo data",
    ],
    screenshots: [
      { src: "/projects/spendly/website-hero.png", alt: "Spendly landing page hero", width: 1440, height: 900 },
      { src: "/projects/spendly/overview.png", alt: "Overview screen with demo data", width: 1080, height: 2400 },
      { src: "/projects/spendly/activity.png", alt: "Activity list", width: 1080, height: 2400 },
      { src: "/projects/spendly/plan-budgets.png", alt: "Budgets and plans", width: 1080, height: 2400 },
      { src: "/projects/spendly/sync-export.png", alt: "Backup and export", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "rust-remote-desktop",
    title: "Rust Remote Desktop — Low-Latency Remote Control",
    image: "/projects/rust-remote-desktop/website-hero.png",
    imagePosition: "center",
    featured: true,
    description:
      "A lightweight remote desktop for controlling a home PC from another PC or an Android phone, over a Tailscale (WireGuard) network or a pairing-ID relay. Rust host agent and viewer, Android client, relay server and a landing page.",
    tags: ["Rust", "tokio", "egui", "Android", "Tailscale", "Docker", "Next.js", "GSAP"],
    href: "https://rust-remote-pc-landing.vercel.app",
    repo: "https://github.com/Tushar8640/rust-remote-pc",
    highlights: [
      "Direct peer-to-peer connection over Tailscale with no port forwarding, secured by a SHA-256 pre-shared token handshake",
      "Screen capture and streaming with remote mouse, keyboard, scroll and clipboard sync",
      "egui viewer showing FPS and round-trip latency; Android client with gesture controls and quality modes",
      "Sub-50 ms input response is the project's target on a direct route, not a measured result",
      "Windows executable is unsigned, so SmartScreen shows a warning",
    ],
    screenshots: [
      { src: "/projects/rust-remote-desktop/website-hero.png", alt: "Rust Remote Desktop landing page hero", width: 1440, height: 900 },
      { src: "/projects/rust-remote-desktop/windows-host.png", alt: "Windows host application", width: 1000, height: 720 },
      { src: "/projects/rust-remote-desktop/android-connect.png", alt: "Android connect screen", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "eldoria",
    title: "Eldoria — Academy of Arcane Arts (3D Browser Game)",
    image: "/projects/eldoria/gameplay.png",
    imagePosition: "center",
    description:
      "A third-person fantasy academy exploration game that runs in the desktop browser. Setting, characters, spells and music are original, and all art and audio are generated in the browser. Prototype build.",
    tags: ["TypeScript", "React", "three.js", "React Three Fiber", "Rapier", "Zustand", "Web Audio", "Vite", "Vitest"],
    repo: "https://github.com/tusar1mran/Hogwarts",
    highlights: [
      "Kinematic character controller with slopes, steps, coyote time, jump buffering and a collision-aware shoulder camera",
      "Six spells in a registry-driven system with pooled effects, mana and cooldowns, plus a broom flight state machine",
      "Fully procedural: no external art or audio assets, with generative music per area and synthesised effects",
      "Quests, NPCs, checkpoints and versioned local save; unit and UI tests with Vitest",
    ],
    screenshots: [
      { src: "/projects/eldoria/gameplay.png", alt: "Gameplay with HUD, minimap and quest tracker", width: 1440, height: 900 },
      { src: "/projects/eldoria/main-menu.png", alt: "Main menu over the castle", width: 1440, height: 900 },
      { src: "/projects/eldoria/spellbook.png", alt: "Spellbook panel", width: 1440, height: 900 },
    ],
  },
  {
    slug: "operation-railhead",
    title: "Operation Railhead — Tactical Stealth Mission",
    image: "/projects/operation-railhead/mission-briefing.png",
    imagePosition: "center",
    description:
      "A browser-based tactical stealth FPS mission in the style of early-2000s tactical shooters. Geometry is built from primitives and procedural canvas textures, and every sound is synthesised with Web Audio.",
    tags: ["TypeScript", "React", "three.js", "React Three Fiber", "Rapier", "postprocessing", "Web Audio", "Vite"],
    href: "https://igi-neon.vercel.app",
    repo: "https://github.com/tusar1mran/IGI",
    highlights: [
      "Guard AI with suspicion meters driven by distance, light, stance and movement; guards investigate noises and bodies, flank and raise alarms",
      "Noise model for footsteps by speed and surface and gunshots by weapon, with silent takedowns",
      "Cameras, searchlights and yard lamps tied to a generator the player can disable",
      "Entire game generated from code with no external assets; AI and stealth rules documented in the README",
    ],
    screenshots: [
      { src: "/projects/operation-railhead/mission-briefing.png", alt: "Mission briefing screen", width: 1440, height: 900 },
      { src: "/projects/operation-railhead/main-menu.png", alt: "Main menu", width: 1440, height: 900 },
      { src: "/projects/operation-railhead/in-mission-parachute.png", alt: "HUD during parachute insertion", width: 1440, height: 900 },
    ],
  },
  {
    slug: "musicamp",
    title: "MusicAmp — Android Music Player with 10-Band EQ",
    image: "/projects/musicamp/website-hero.png",
    imagePosition: "center",
    description:
      "A Poweramp-style Android music player with a 10-band equalizer and DSP controls, playing the on-device library with real tags and background playback. Includes a landing page.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Android AudioFX", "MediaSession", "Android", "React", "Vite"],
    href: "https://musicamp-landing.vercel.app",
    repo: "https://github.com/tusar1mran/music-amp",
    highlights: [
      "10-band EQ with presets, bass and treble shelves, preamp, limiter, balance, tempo with pitch kept, and reverb through Android AudioFX",
      "Foreground-service playback with lock-screen and headset controls, gapless and crossfade, queue, playlists and sleep timer",
      "Five themes, eight accent colours, waveform seek bar and live spectrum, with rotary knobs using haptic detents",
      "Parametric EQ, ReplayGain and hi-res output are not implemented; screenshots use test tracks",
    ],
    screenshots: [
      { src: "/projects/musicamp/website-hero.png", alt: "MusicAmp landing page hero", width: 1440, height: 900 },
      { src: "/projects/musicamp/player.png", alt: "Player with equalizer controls", width: 1080, height: 2400 },
      { src: "/projects/musicamp/library-home.png", alt: "Library home", width: 1080, height: 2400 },
      { src: "/projects/musicamp/albums.png", alt: "Albums view", width: 1080, height: 2400 },
      { src: "/projects/musicamp/settings.png", alt: "Settings", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "interview-prep-hub",
    title: "Interview Prep Hub — Technical Interview Questions",
    image: "/projects/interview-prep-hub/home.png",
    imagePosition: "top",
    description:
      "A minimal, fast website for technical interview preparation. Each technology stack has curated questions and answers, plus visual explanations such as architecture diagrams and step animations. Work in progress.",
    tags: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui", "MDX", "Zod", "Shiki"],
    href: "https://interview-iota-pied.vercel.app",
    repo: "https://github.com/tusar1mran/interview-prep-hub",
    highlights: [
      "Content treated as code: MDX in the repository with zod-validated frontmatter, so the build fails on bad content",
      "Folder-style sidebar by stack, topic and question, with progress, bookmarks and continue-where-you-left-off stored in the browser",
      "Light, dark and system themes; answers include a plain Bengali explanation",
      "Step-animation framework with play, pause, step and reduced-motion support; some stacks are still marked draft",
    ],
    screenshots: [
      { src: "/projects/interview-prep-hub/home.png", alt: "Home page", width: 1440, height: 900 },
      { src: "/projects/interview-prep-hub/stacks.png", alt: "Stacks list", width: 1440, height: 900 },
      { src: "/projects/interview-prep-hub/stack-overview.png", alt: "Stack overview", width: 1440, height: 900 },
      { src: "/projects/interview-prep-hub/topic-light.png", alt: "Topic page, light theme", width: 1440, height: 900 },
      { src: "/projects/interview-prep-hub/topic-dark.png", alt: "Topic page, dark theme", width: 1440, height: 900 },
    ],
  },
  {
    slug: "pryme",
    title: "PRYME — Workout Tracker for Android",
    image: "/projects/pryme/home.png",
    imagePosition: "top",
    description:
      "An Android workout tracker with routines, an exercise library, workout logging and progress charts with estimated one-rep max.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Navigation Compose", "Android"],
    repo: "https://github.com/tusar1mran/gem-tracker",
    highlights: [
      "Home view of this week's workouts, saved routines, 30-day volume and personal records",
      "Exercise library searchable by muscle group and equipment, with custom exercises",
      "Per-exercise charts for max weight, volume and estimated 1RM with 1M, 3M, 6M and All ranges",
      "Local Room database with a single-activity Compose navigation structure",
    ],
    screenshots: [
      { src: "/projects/pryme/home.png", alt: "Home with weekly workouts and volume chart", width: 1080, height: 2400 },
      { src: "/projects/pryme/routines.png", alt: "Routines", width: 1080, height: 2400 },
      { src: "/projects/pryme/exercises.png", alt: "Exercise library", width: 1080, height: 2400 },
      { src: "/projects/pryme/progress-charts.png", alt: "Progress charts", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "alerm",
    title: "Alerm — Mission-Based Smart Alarm for Android",
    image: "/projects/alerm/home.png",
    imagePosition: "top",
    description:
      "A smart alarm clock for Android where you complete a mission (maths, barcode scan, photo, walk, shake, memory pattern, typing) to dismiss the alarm. Fully offline with no accounts and no network calls.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "CameraX", "ML Kit", "Android"],
    repo: "https://github.com/tusar1mran/alerm",
    highlights: [
      "Seven mission types, up to five chained per alarm, with a practice mode",
      "Wake-up check: a follow-up notification after dismissal, and the alarm rings again if it is not confirmed in 60 seconds",
      "Anti-cheat protections using an accessibility guard, Device Admin uninstall protection and volume lock",
      "Synthesised tones, sleep sounds with timer, wake-up statistics and JSON backup and restore",
    ],
    screenshots: [
      { src: "/projects/alerm/home.png", alt: "Alarms home with next-alarm card", width: 1080, height: 2400 },
      { src: "/projects/alerm/stats.png", alt: "Wake-up statistics", width: 1080, height: 2400 },
      { src: "/projects/alerm/settings.png", alt: "Permissions and protections", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "sobji-bazar",
    title: "Sobji Bazar — Bangladesh Vegetable Price Trends",
    image: "/projects/sobji-bazar/home-seasonal-heatmap.png",
    imagePosition: "center",
    description:
      "A Bengali-language web app that collects retail and wholesale vegetable prices for Bangladesh from public sources and shows daily, monthly, yearly and seasonal patterns for each crop.",
    tags: ["Next.js", "TypeScript", "Node.js", "Data Pipeline", "Bengali UI"],
    repo: "https://github.com/tusar1mran/Sell-and-buy",
    highlights: [
      "Incremental collector with raw-file cache that merges three public sources: TCB, DAM (Krishi Sheba) and WFP via HDX",
      "Month-by-year heat-map per crop with 30-day change, plus year-over-year charts and custom date ranges",
      "Provenance shown for every number, with derived values marked",
      "Based on real public data (44 crops, 72,865 observations in the 19 October 2026 snapshot)",
    ],
    screenshots: [
      { src: "/projects/sobji-bazar/home-seasonal-heatmap.png", alt: "Seasonal price heat-map", width: 1440, height: 900 },
      { src: "/projects/sobji-bazar/crop-potato.png", alt: "Crop detail page", width: 1440, height: 900 },
    ],
  },
  {
    slug: "clearmic",
    title: "ClearMic — Real-Time Noise Cancellation for Windows",
    image: "/projects/clearmic/control-panel.png",
    imagePosition: "center",
    imageFit: "contain",
    description:
      "A Windows tray app that removes background noise from a microphone in real time using an RNNoise-style neural DSP filter, and sends clean voice to apps such as Discord, Zoom and Teams through a virtual audio cable.",
    tags: ["C#", "WinForms", "WinMM", "DSP", "RNNoise", "Windows"],
    highlights: [
      "Native WinMM audio with a custom FFT, resampler and RNNoise port; no Chromium or WebView2, chosen to keep memory low",
      "Control panel with device selectors, aggressiveness slider, voice monitor and a built-in self-test benchmark",
      "Requirements and architecture decisions documented in the project",
    ],
    screenshots: [
      { src: "/projects/clearmic/control-panel.png", alt: "ClearMic control panel", width: 420, height: 560 },
    ],
  },
  {
    slug: "agy-browser-extension",
    title: "agy-browser-extension — Browser Control for Coding Agents",
    image: "/projects/agy-browser-extension/side-panel-empty-state.png",
    imagePosition: "top",
    description:
      "A Chrome and Edge extension with an MCP server and native messaging host that lets an Antigravity agent work in a browser tab you give it: click, type, scroll, read the page and take screenshots. It acts only inside an explicit session.",
    tags: ["TypeScript", "Node.js", "Chrome Extension", "MCP", "CDP", "Native Messaging"],
    repo: "https://github.com/tusar1mran/agy-browser-extension",
    highlights: [
      "Safety by design: on-demand sessions only, authenticated local relay over a named pipe, visible cursor and banner, and a Stop shortcut",
      "Tool set covering tabs, screenshots, page reading, input, forms, file upload, console and network inspection, and batching",
      "Side panel chat inside the browser; the image shown is the empty state rendered with a stubbed chrome API, not a live session",
    ],
    screenshots: [
      { src: "/projects/agy-browser-extension/side-panel-empty-state.png", alt: "Side panel empty state (rendered with a stubbed chrome API)", width: 840, height: 1520 },
    ],
  },
  {
    slug: "agent-hub",
    title: "Agent Hub — Control Coding Agents from Your Phone",
    image: "/projects/agent-hub/logo.png",
    imagePosition: "center",
    imageFit: "contain",
    description:
      "A self-hosted hub for controlling the coding agents on a Windows PC (Claude Code, Antigravity or any CLI agent) from a phone. Each chat runs one agent, or a workflow such as Plan then Build, in one project.",
    tags: ["Node.js", "TypeScript", "React", "Vite", "Tailwind", "PWA", "Tailscale"],
    repo: "https://github.com/Tushar8640/agent-hub",
    highlights: [
      "Phone pairing by QR code with per-device management; reachable over Tailscale with no internet exposure",
      "Multi-step agent workflows, installable as a home-screen PWA, autostart at Windows login",
      "A narrow project-roots setting limits which folders agents can touch",
    ],
    screenshots: [
      { src: "/projects/agent-hub/logo.png", alt: "Agent Hub app icon", width: 512, height: 512 },
    ],
  },
  {
    slug: "adoc-scanner-composer",
    title: "ADOC Scanner Composer — Document Scanner for Android",
    image: "/projects/adoc-scanner-composer/home.png",
    imagePosition: "top",
    description:
      "An Android document scanner with multi-page scanning, filters, folders and tags, OCR, ID card and QR tools, digital signatures, watermarks and PDF export.",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "CameraX", "ML Kit", "PdfBox", "Android"],
    repo: "https://github.com/tusar1mran/adoc-scanner-composer",
    highlights: [
      "Multi-page scanning with image enhancement, folders, tags and search",
      "OCR text extraction with ML Kit; ID card, passport and QR scanning",
      "PDF export with page settings, signatures, watermarks, and trash with recovery",
    ],
    screenshots: [
      { src: "/projects/adoc-scanner-composer/home.png", alt: "Home with scan tools", width: 1080, height: 2400 },
    ],
  },
  {
    slug: "cet-portal",
    title: "CET Portal — Entrepreneurship Centre Management Platform",
    image: "/projects/cet-portal.svg",
    imagePosition: "top",
    featured: true,
    description:
      "A private multi-module admin portal that runs a university entrepreneurship centre's grant, club and mentorship programs end to end. Source code and live site are not public.",
    tags: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Tailwind", "NestJS", "Fastify", "Prisma", "MySQL", "Redis", "BullMQ", "Socket.IO", "AWS", "Docker", "JWT"],
    highlights: [
      "Built the full grant lifecycle: applications, a judge scoring portal, decision drafts with publish and visibility states, disbursements and task tracking",
      "Implemented role-based access control across channels, clubs, businesses and member roles",
      "Handled SMS and email compliance (opt-out detection, suppression-list sync) through queued background jobs",
      "Worked in a pnpm monorepo with a NestJS + Fastify API, a Next.js dashboard and an AWS Lambda email forwarder, with Socket.IO real-time notifications, deployed with Docker behind HAProxy",
      "Used AWS services including S3, SES, SNS, Pinpoint SMS and Bedrock",
    ],
  },
  {
    slug: "shopnext-ecommerce",
    title: "ShopNext — Discover Quality Products",
    image: "/projects/shopnext-ecommerce.svg",
    featured: true,
    description:
      "A production-ready e-commerce platform built with Next.js 16 (App Router), Prisma 7, and PostgreSQL. Features a full storefront, multi-step checkout, wishlist, reviews, and an admin dashboard with analytics, inventory, coupons, gift cards, flash sales, and a blog editor.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind",
      "shadcn/ui",
      "Redux Toolkit",
      "Supabase",
      "E-commerce",
    ],
    href: "https://shopnext-lyart.vercel.app/",
    repo: "https://github.com/Tushar8640/ecom",
    highlights: [
      "Full storefront with multi-step checkout, wishlist, and product reviews",
      "Admin dashboard: analytics, inventory, coupons, gift cards, and flash sales",
      "Built-in blog editor for content marketing and SEO",
      "Type-safe data layer with Prisma 7 and PostgreSQL",
      "Auth and storage powered by Supabase, state managed with Redux Toolkit",
    ],
  },
  {
    slug: "kanban-graphql-board",
    title: "Kanban Board — GraphQL Project Management",
    image: "/projects/kanban-graphql-board.svg",
    featured: true,
    description:
      "A Trello/Jira style Kanban board built to master GraphQL end-to-end. A pnpm monorepo with an Apollo Server + Express + Mongoose backend and a Next.js (App Router) frontend using Apollo Client. Features boards, columns, drag-and-drop cards, team members, assignees, story points, and threaded comments.",
    tags: [
      "GraphQL",
      "Apollo Server",
      "Apollo Client",
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "MongoDB",
      "Mongoose",
      "Tailwind",
      "shadcn/ui",
      "pnpm Monorepo",
    ],
    href: "https://kanban-kappa-ecru.vercel.app/",
    repo: "https://github.com/Tushar8640/kanban-graphQL",
    highlights: [
      "Designed a type-safe GraphQL schema with queries, mutations, inputs, and field resolvers for nested board → column → task → comment relations",
      "Built a drag-and-drop Kanban board with reorderable cards, inline editing, assignees, story points, and threaded comments",
      "Structured a pnpm monorepo with an Apollo Server 4 + Express + Mongoose backend and a Next.js App Router frontend",
      "Crafted a clean Trello-style UI with shadcn/ui, reusable GraphQL fragments, and Apollo Client caching",
      "Deployed the backend to Render and frontend to Vercel, with MongoDB Atlas as the managed database",
    ],
  },
  {
    slug: "starconnect-platform",
    title: "StarConnect Platform",
    image: "/projects/starconnect-platform.svg",
    description:
      "A production-grade professional networking platform with real-time communication, webinars, scheduling, and scalable backend services.",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Redis", "RabbitMQ", "Elasticsearch", "Socket.IO"],
    href: "https://starconnect.com",
    highlights: [
      "Built platform features with Next.js, React, Redux, and TypeScript",
      "Achieved about 100% Lighthouse performance score for faster load speed and UX",
      "Developed chat, video call, webinar, and scheduling workflows for real-time user interaction",
      "Contributed to NestJS microservices architecture with Redis, RabbitMQ, Elasticsearch, JWT, and MySQL",
    ],
  },
  {
    slug: "advanced-todo-app",
    title: "Advanced Todo App",
    image: "/projects/advanced-todo-app.svg",
    description:
      "A full-stack single-page todo management app with JWT authentication, Redux state management, and installable PWA support.",
    tags: ["React", "Tailwind", "Redux", "Express", "MongoDB", "Mongoose", "JWT", "PWA"],
    href: "https://advanced-rtk-todo.netlify.app/",
    frontendRepo: "https://github.com/Tushar8640/rtk-todo-app",
    backendRepo: "https://github.com/Tushar8640/todo-server",
    highlights: [
      "Built JWT token-based authentication for protected todo workflows",
      "Designed the app as a responsive single-page application with Redux-powered state management",
      "Added PWA support so users can install it on Android, iOS, and Windows",
      "Implemented todo create, edit, and management features with Express, Mongoose, and MongoDB",
    ],
  },
  {
    slug: "library-management-website",
    title: "Library Management Website",
    image: "/projects/library-management-website.svg",
    description:
      "A full-stack single-page library management website with JWT authentication, separate admin and user dashboards, and real-time notifications.",
    tags: ["React", "Tailwind", "Redux", "Node.js", "MongoDB", "JWT", "Socket.IO"],
    href: "https://amathlib.netlify.app/",
    frontendRepo: "https://github.com/israt-emu/Library-management-frontend",
    backendRepo: "https://github.com/israt-emu/Library-management-backend",
    highlights: [
      "Created separate dashboards for admins and users with protected routes",
      "Enabled users to borrow or request books while admins manage inventory and requests",
      "Added real-time notifications with Socket.IO for user and admin updates",
      "Built backend APIs with Node.js, MongoDB, JWT authentication, and Redux-powered frontend state",
    ],
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    image: "/projects/expense-tracker.svg",
    description:
      "A React Native personal finance app for managing daily income and expenses with budgets, reports, reminders, and backup/restore support.",
    tags: ["React Native", "Expo", "Local Storage", "Dark Mode", "Finance App"],
    href: "https://expo.dev/artifacts/eas/bdvh9CMTuSucwV15uErcWi.apk",
    highlights: [
      "Built category-based income and expense tracking with date-wise history filters",
      "Added budgets, recurring transactions, reminders, and backup/restore support",
      "Created visual summaries and reports for a clearer personal finance overview",
      "Implemented dark mode and local storage for a smooth mobile-first experience",
    ],
  },
  {
  slug: "cpbs-admission-system",
  title: "CPBS Admission System — Online Applications with Manual Payment Verification",
  image: "/projects/cpbs-admission-system.svg",
  description:
    "A bilingual (Bengali/English) Next.js 14 admission platform for the CPBS organization in Bangladesh. Students apply online, pay via bKash/Nagad/Rocket, and download PDF admit cards once an admin verifies the transaction. Includes a JWT-secured admin dashboard for managing applicants, schools, members, and database backups.",
  tags: [
    "Next.js 14",
    "App Router",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Tailwind CSS",
    "shadcn/ui",
    "JWT",
    "bcrypt",
    "PDFKit",
    "Puppeteer",
    "Zod",
    "React Hook Form",
    "Framer Motion",
  ],
  href: "https://cpbs.vercel.app",
  highlights: [
    "End-to-end admission flow: online application, manual bKash/Nagad/Rocket verification, auto roll-number generation, and PDF admit card download with re-download support",
    "JWT + bcrypt admin dashboard with super-admin controls for applicants, schools, members, and CSV/Excel export via XLSX",
    "Server-rendered PDF admit cards generated with PDFKit and Puppeteer (Sparticuz Chromium) from an HTML template",
    "Type-safe data layer with Prisma 5 and PostgreSQL, versioned migrations, seed scripts, and built-in JSON backup/restore tooling",
    "Bilingual marketing site with shadcn/ui, Tailwind, Embla carousels, and Framer Motion animations, plus a keep-alive logging endpoint to prevent serverless DB cold starts",
  ],
}
];
