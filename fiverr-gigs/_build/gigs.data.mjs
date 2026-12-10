// Source of truth for every gig. Edit here, then run:  node fiverr-gigs/_build/build.mjs
// Prices are in USD (Fiverr only lets sellers price in USD).
// `shot` paths are relative to the repo's public/ folder (your own project screenshots).

export const gigs = [
  {
    slug: "01-mcp-server",
    priority: 1,
    launch: "Now (new-seller slot 1 of 4)",
    accent: "#c2410c",
    title: "I will build a custom MCP server to connect your API or database to AI agents",
    category: "Programming & Tech > AI Development > AI Integrations (confirm in the dropdown; Fiverr files 'mcp server' searches under AI integrations)",
    tags: ["mcp server", "mcp development", "claude mcp", "ai agent", "api integration"],
    packages: [
      {
        name: "Starter MCP",
        summary: "One API wrapped as an MCP server with up to 3 tools, ready for Claude or Cursor",
        days: 3, revisions: 2, price: 90,
        features: ["Up to 3 tools", "1 REST API or database", "TypeScript, official MCP SDK", "Local (stdio) transport", "Setup guide for Claude Desktop, Claude Code and Cursor"],
      },
      {
        name: "Business MCP",
        summary: "Up to 8 tools plus resources, validated input, auth, tests and Docker",
        days: 6, revisions: 3, price: 220,
        features: ["Up to 8 tools + resources/prompts", "API key or OAuth token auth via env vars", "Zod input validation and clear errors", "Automated tests", "Dockerfile"],
      },
      {
        name: "Production MCP",
        summary: "Remote MCP server over HTTP with auth, logging and deployment to your cloud",
        days: 10, revisions: 4, price: 480,
        features: ["Up to 15 tools", "Remote Streamable HTTP transport", "Auth, rate limits and logging", "Deployed to your cloud account", "30-minute handover call"],
      },
    ],
    extras: ["Extra tool: $25", "Python instead of TypeScript: $40", "Deployment to your server or cloud: $60", "Fast delivery (-2 days): $50"],
    description: `Want Claude, Cursor or your own AI agent to use your API, database or internal tools? I build custom MCP (Model Context Protocol) servers that expose your systems as safe, well-described tools an AI can call.

What I build:
- MCP servers in TypeScript using the official SDK (Python on request)
- Tools for your REST or GraphQL API, Postgres, MySQL, MongoDB or internal scripts
- Local (stdio) or remote (HTTP) servers, deployed to your cloud
- Input validation, auth via environment variables, clear error messages and tests

Why me:
- I have built an MCP server plus Chrome extension that lets a coding agent control a browser tab, with authenticated local transport and session-only access
- 3+ years building production Node.js, NestJS and Next.js systems
- Every delivery includes a README, client config for Claude Desktop, Claude Code and Cursor, and a short demo video

Before ordering, message me with:
1. Your API docs or database type
2. The actions the AI should be able to perform
3. Where it should run

I never need your production passwords. You keep all keys in your own environment.`,
    faq: [
      ["Which AI clients will it work with?", "Any MCP client: Claude Desktop, Claude Code, Cursor, VS Code, Windsurf and custom agents built on the MCP SDK."],
      ["TypeScript or Python?", "TypeScript by default, using the official @modelcontextprotocol/sdk. Python is available as an extra."],
      ["Do you need my credentials?", "No. Keys stay in your environment variables. I develop against test or sandbox keys that you create, and you can rotate them after delivery."],
      ["Can it run on a server instead of my laptop?", "Yes. The Production package includes a remote HTTP server with auth, deployed to your cloud account."],
      ["My API has no documentation. Can you still do it?", "Usually yes, if you can share example requests or give me access to a test environment. I will confirm before you order."],
    ],
    requirements: [
      "Link to your API documentation, or the database type and schema (required)",
      "List the actions the AI should be able to perform (required)",
      "Auth method: API key, OAuth, basic auth, none",
      "Which AI client(s) you will use: Claude Desktop, Claude Code, Cursor, other",
      "Where it should run: your laptop, your server, a cloud provider",
    ],
    images: {
      hero: { eyebrow: "Custom MCP server", headline: "Give your AI agent safe access to your API", sub: "Claude, Cursor and custom agents call your tools through a typed, tested MCP server.", chips: ["TypeScript", "MCP SDK", "REST / GraphQL", "Postgres", "Docker"], visual: "diagram", diagram: ["AI client", "Your MCP server", "Your API / database"] },
      proof: { title: "Built and shipped: an MCP server for browser control", caption: "MCP server + Chrome extension that lets a coding agent read, click and screenshot a browser tab, with session-only access.", shot: "projects/agy-browser-extension/side-panel-empty-state.png", shotKind: "tall" },
    },
  },

  {
    slug: "02-rag-chatbot",
    priority: 2,
    launch: "Now (new-seller slot 2 of 4)",
    accent: "#2563eb",
    title: "I will build a RAG AI chatbot trained on your documents for your website",
    category: "Programming & Tech > AI Development > AI Chatbot (or AI Agents; pick the closer one in the dropdown)",
    tags: ["rag chatbot", "ai chatbot", "knowledge base", "chatbot for website", "custom gpt"],
    packages: [
      {
        name: "Doc Chatbot",
        summary: "Chatbot that answers from up to 20 of your documents, with source citations",
        days: 5, revisions: 2, price: 120,
        features: ["Up to 20 docs (PDF, DOCX, MD, TXT)", "Streaming chat page", "Numbered source citations", "Says 'not found' instead of guessing", "Deployed to Vercel"],
      },
      {
        name: "Website Assistant",
        summary: "Up to 200 docs, admin upload dashboard and an embeddable widget",
        days: 8, revisions: 3, price: 300,
        features: ["Up to 200 docs or web pages", "Admin dashboard: upload, list, delete", "Embeddable chat widget for any site", "Light/dark theme, mobile layout", "Conversation logs"],
      },
      {
        name: "Secure Knowledge Base",
        summary: "Role-based access so each user only sees allowed documents, plus analytics",
        days: 14, revisions: 4, price: 650,
        features: ["Role-based document access (enforced in search)", "Login for staff or customers", "Multiple sources: files, URLs, Notion export", "Usage analytics", "Handover call and docs"],
      },
    ],
    extras: ["Extra 100 documents: $40", "Connect WhatsApp or Telegram: $120", "Multilingual answers: $50", "Fast delivery: $60"],
    description: `Turn your PDFs, help docs, policies or website into an AI assistant that answers questions accurately and shows where each answer came from.

What you get:
- Retrieval-augmented generation (RAG): your documents are indexed in a vector database, and the AI answers only from the matching sections
- Numbered source citations on every answer
- If nothing relevant is found, it says so instead of making things up
- Streaming ChatGPT-style chat with markdown, tables and code
- Admin dashboard to upload and remove documents (Standard and above)
- Role-based access so restricted documents are never retrieved for the wrong user (Premium)

Stack: Next.js, TypeScript, Vercel AI SDK, OpenAI, Gemini or Claude, Pinecone or Postgres pgvector, deployed to your Vercel account.

Proof: I built AccessGuard RAG, an internal knowledge-base chatbot where access filtering happens inside the vector search itself. Screenshots are in the gallery.

AI usage costs are billed to your own AI provider account. I will estimate the monthly cost before we start.

Message me with your document types and rough page count for a quick quote.`,
    faq: [
      ["Which AI model do you use?", "Your choice: OpenAI, Google Gemini or Anthropic Claude. I recommend one based on your budget and language needs."],
      ["Will it make up answers?", "It is instructed to answer only from your documents and to say when it cannot find an answer. Every answer shows its sources so users can check."],
      ["Who pays for the AI usage?", "You do, through your own provider account. Typical small-business usage is low, and I give you an estimate before building."],
      ["Can I add it to my WordPress, Shopify or Webflow site?", "Yes. The Standard package includes an embeddable widget you paste into any site."],
      ["Is my data private?", "Your documents stay in your own accounts (hosting, vector database, AI provider). I delete my working copies after delivery."],
    ],
    requirements: [
      "Upload sample documents or describe them: type, number, total pages (required)",
      "Which AI provider you prefer, or 'recommend one'",
      "Where the chatbot will live: standalone page, widget on your site, internal tool",
      "Do different users need access to different documents? Describe the roles",
      "Brand colours and logo for the chat UI",
    ],
    images: {
      hero: { eyebrow: "RAG AI chatbot", headline: "A chatbot that answers from your documents", sub: "Accurate answers with source citations. Says 'not found' instead of guessing.", chips: ["Next.js", "Vercel AI SDK", "Pinecone", "OpenAI / Gemini / Claude"], visual: "shotTall", shot: "projects/accessguard-rag/mobile-chat.png" },
      proof: { title: "Built: AccessGuard RAG, role-based knowledge base", caption: "Access rules are enforced inside the vector search, so restricted chunks are never retrieved for the wrong role.", shot: "projects/accessguard-rag/dashboard.png", shotKind: "wide" },
    },
  },

  {
    slug: "03-vibe-code-fix",
    priority: 3,
    launch: "Now (new-seller slot 3 of 4)",
    accent: "#7c3aed",
    title: "I will fix, secure and deploy your lovable, bolt, cursor or claude code app",
    category: "Programming & Tech > Website Development > Bug Fixes (or 'Vibe coding' / AI Websites & Software if offered in the dropdown)",
    tags: ["fix vibe coded app", "lovable", "bolt", "supabase", "nextjs bug fix"],
    packages: [
      {
        name: "Quick Fix",
        summary: "Fix up to 2 bugs or build errors in your AI-generated app",
        days: 2, revisions: 1, price: 40,
        features: ["Up to 2 bugs or build errors", "Root-cause explanation", "Code pushed to your GitHub"],
      },
      {
        name: "Production Ready",
        summary: "Up to 6 fixes, then deployed on your custom domain with env vars cleaned up",
        days: 4, revisions: 2, price: 150,
        features: ["Up to 6 bugs fixed", "Deploy to Vercel or Netlify + custom domain", "Secrets moved to environment variables", "Supabase auth and RLS check", "Short video walkthrough"],
      },
      {
        name: "Audit + Hardening",
        summary: "Security and performance audit with fixes, refactor and handover notes",
        days: 7, revisions: 3, price: 380,
        features: ["Written security audit (auth, RLS, exposed keys, input handling)", "Up to 12 fixes", "TypeScript errors cleared", "Performance pass", "Refactor of the messiest module"],
      },
    ],
    extras: ["Extra bug: $20", "Stripe payments fix or setup: $80", "Fast delivery (24 hours): $40"],
    description: `Built your app with Lovable, Bolt, Cursor, Replit, v0 or Claude Code and now it is stuck? Build errors, broken login, Supabase permission errors, payments that fail, or it works locally but not in production?

I am a full-stack developer (Next.js, React, TypeScript, Node.js, Supabase, Postgres) with 3+ years on production apps. I read the code the AI wrote, find the real cause and fix it properly.

What I fix:
- Build and deploy errors on Vercel, Netlify or Render
- Auth, sessions and Supabase Row Level Security
- API keys exposed in the browser, missing server-side checks
- Broken forms, payments, emails and database queries
- Slow pages and layout bugs on mobile

How it works:
1. Share your repo (GitHub) and describe the problem
2. I reproduce it, explain the cause and fix it
3. You get clean commits plus a short summary of what changed and why

I do not rewrite your app from scratch unless you ask me to. If something is risky or out of scope, I will tell you before starting.

Message me with your repo and a description of the bug for a free scope check.`,
    faq: [
      ["Do you need access to my Lovable or Bolt account?", "No. Export or sync the project to GitHub and add me as a collaborator. You keep full control."],
      ["Will my app keep working in Lovable after your changes?", "In most cases yes, because I keep the same structure. If a fix needs a structural change I will warn you first."],
      ["Can you add new features too?", "Yes. Send me the feature list for a custom offer."],
      ["What if you cannot fix it?", "I confirm the scope before you order. If I cannot fix an issue in scope, you get a refund for that part."],
      ["Do you need my passwords?", "No. Never send passwords. Use GitHub access plus test or staging keys, and rotate any key that was ever committed to the repo."],
    ],
    requirements: [
      "GitHub repository link, with me added as a collaborator (required)",
      "Describe each bug: what you expected and what happens, plus screenshots (required)",
      "Which tool built it (Lovable, Bolt, Cursor, Replit, v0, Claude Code, other)",
      "Where it is hosted and how it is deployed",
      "Test or staging keys only. Do not send production passwords",
    ],
    images: {
      hero: { eyebrow: "Vibe-coded app rescue", headline: "Your AI-built app, fixed and production-ready", sub: "Lovable, Bolt, Cursor, Replit, v0 and Claude Code projects.", chips: ["Next.js", "React", "Supabase", "Vercel", "TypeScript"], visual: "checklist", checklist: ["Build errors fixed", "Login and RLS working", "Secrets out of the browser", "Deployed on your domain", "Clear summary of every change"] },
      proof: { title: "Production habits, not patches", caption: "Every fix ships with a root-cause note, a clean commit and a checklist of what was verified.", shot: "projects/interview-prep-hub/topic-dark.png", shotKind: "wide" },
    },
  },

  {
    slug: "04-claude-code-setup",
    priority: 4,
    launch: "Now (new-seller slot 4 of 4)",
    accent: "#b45309",
    title: "I will set up claude code for your dev team with custom skills, hooks and MCP",
    category: "Programming & Tech > AI Development > AI Integrations (or AI Consulting / Vibe coding if listed)",
    tags: ["claude code", "claude code setup", "ai coding agent", "mcp server", "ai automation"],
    packages: [
      {
        name: "Solo Setup",
        summary: "Claude Code configured for one repo with project memory, permissions and 3 commands",
        days: 2, revisions: 1, price: 45,
        features: ["CLAUDE.md project memory for 1 repo", "Safe permission settings", "3 custom slash commands or skills", "30-minute screen-share walkthrough"],
      },
      {
        name: "Team Setup",
        summary: "Subagents, hooks and one MCP connection, plus a team guide",
        days: 4, revisions: 2, price: 150,
        features: ["Everything in Solo", "Custom subagents (review, test, docs)", "Hooks: format, lint and test on edit", "1 MCP connection (GitHub, database, Jira or Linear)", "Team usage guide"],
      },
      {
        name: "Agent Workflow",
        summary: "Custom MCP server for your internal tool, CI automation and team training",
        days: 7, revisions: 3, price: 400,
        features: ["Everything in Team", "Custom MCP server for an internal tool or API", "Claude Code in GitHub Actions (PR review or fixes)", "60-minute live team training"],
      },
    ],
    extras: ["Extra repo: $30", "Extra custom skill or command: $15", "Extra training hour: $50"],
    description: `Your team has Claude Code but uses a fraction of what it can do. I set it up properly for your codebase so it follows your conventions, runs your checks and connects to your tools.

What I set up:
- CLAUDE.md project memory: architecture, commands, conventions, do and don't rules
- Permission settings that keep it productive without risky defaults
- Custom slash commands and skills for your repeat tasks (release notes, migrations, tests)
- Subagents for code review, testing and docs
- Hooks that format, lint and test after edits
- MCP connections to GitHub, your database, Jira or Linear, or a custom MCP server for an internal tool
- Claude Code in GitHub Actions for PR reviews

Why me:
- I use Claude Code daily on production TypeScript, Next.js and NestJS projects
- I built Agent Hub (control coding agents from a phone) and an MCP server that lets an agent drive a browser tab

You get config files committed to your repo, a written guide and a live walkthrough.

I am an independent developer and not affiliated with Anthropic.`,
    faq: [
      ["Do I need a paid Claude plan?", "Yes. Claude Code needs a Claude subscription or API access on your side. I will recommend the right option for your team size."],
      ["Does it work on Windows, macOS and Linux?", "Yes. I configure and test on the operating systems your team uses."],
      ["Will you see our source code?", "Only what you share. I can work over a screen-share session if you prefer not to give repo access."],
      ["Can you set it up for a monorepo?", "Yes, with per-package memory and commands."],
      ["Do you train the team?", "The Solo package includes a 30-minute walkthrough and Agent Workflow includes a 60-minute team session."],
    ],
    requirements: [
      "Repository link or a description of your stack (required)",
      "Team size and operating systems",
      "Tools to connect: GitHub, GitLab, Jira, Linear, database, internal API",
      "Your current pain points with AI coding tools",
      "Preferred time for the live walkthrough (your time zone)",
    ],
    images: {
      hero: { eyebrow: "Claude Code setup", headline: "Make your AI coding agent follow your rules", sub: "Project memory, skills, hooks, subagents and MCP, set up for your repo.", chips: ["Claude Code", "MCP", "GitHub Actions", "TypeScript"], visual: "code", code: [".claude/", "  settings.json", "  agents/reviewer.md", "  skills/release-notes/", "  hooks/test-on-edit", "CLAUDE.md", ".mcp.json"] },
      proof: { title: "Built: Agent Hub, control coding agents from a phone", caption: "Self-hosted hub that runs Claude Code and other CLI agents in multi-step workflows, paired by QR code over Tailscale.", shot: "projects/agent-hub/logo.png", shotKind: "square" },
    },
  },

  {
    slug: "05-nextjs-speed",
    priority: 5,
    launch: "After Level 1 (or swap in if one of the first four gets no impressions after 3-4 weeks)",
    accent: "#15803d",
    title: "I will speed up your nextjs or react website and fix core web vitals",
    category: "Programming & Tech > Website Development > Speed Optimization (confirm in the dropdown)",
    tags: ["nextjs performance", "core web vitals", "page speed", "lighthouse", "react performance"],
    packages: [
      {
        name: "Speed Audit",
        summary: "Lighthouse and bundle audit with a prioritised fix list",
        days: 2, revisions: 1, price: 60,
        features: ["Lighthouse + PageSpeed audit of 3 pages", "Bundle analysis", "Prioritised fix list with expected impact"],
      },
      {
        name: "Fix 5 Pages",
        summary: "Audit plus fixes for LCP, CLS and INP on up to 5 pages",
        days: 4, revisions: 2, price: 180,
        features: ["Image and font optimisation", "Code splitting and lazy loading", "Layout shift fixes", "Caching headers", "Before/after report"],
      },
      {
        name: "Full App Tune-up",
        summary: "Rendering strategy, bundle reduction and third-party script cleanup across the app",
        days: 7, revisions: 3, price: 400,
        features: ["Static, ISR or streaming per route", "Bundle size reduction", "Third-party script strategy", "Server response tuning", "Before/after report with field data plan"],
      },
    ],
    extras: ["Extra page: $25", "Next.js version upgrade: $120", "Fast delivery: $40"],
    description: `Is your Next.js or React site slow on mobile, failing Core Web Vitals or scoring red in PageSpeed Insights? I find what is actually slowing it down and fix it in your code, not with a plugin.

What I work on:
- LCP: image sizing and priority, fonts, server response, render-blocking code
- CLS: layout shifts from images, fonts, ads and late-loading UI
- INP: heavy JavaScript, re-renders, long tasks and third-party scripts
- Bundle size: code splitting, tree shaking, replacing heavy libraries
- Rendering: static, ISR or streaming chosen per route
- Caching and CDN headers on Vercel or your host

What you get:
- Before/after Lighthouse reports for each page
- A clear list of what changed and why
- Clean commits to your repo

Why me: I optimise production Next.js apps as part of my day job and have reached Lighthouse performance scores close to 100 on a production platform.

I do not promise a specific score, because some sites carry third-party scripts you need. I measure before and after, and I tell you up front what is realistic.

Send me your URL for a free quick look before ordering.`,
    faq: [
      ["Do you work on WordPress?", "No. This gig is for Next.js, React, Vite and other JavaScript frameworks."],
      ["Will you guarantee 100/100?", "No one can honestly guarantee that. I give you a realistic target after the audit and measure before and after."],
      ["Do you need hosting access?", "Repo access is usually enough. For server or CDN changes I may need access to your hosting dashboard, using a limited role."],
      ["Will this break my site?", "I work on a branch and test every page before merging. You review a preview deployment first."],
      ["Lab score vs real users?", "Lighthouse is a lab test. I also set up a way to watch real-user Core Web Vitals so you can confirm the gains."],
    ],
    requirements: [
      "Website URL and the pages that matter most (required)",
      "Repository access (GitHub, GitLab or Bitbucket) (required for Fix and Tune-up)",
      "Framework and version, and where it is hosted",
      "Any third-party scripts you must keep (analytics, chat, ads)",
    ],
    images: {
      hero: { eyebrow: "Next.js speed", headline: "Faster Next.js pages, measured before and after", sub: "LCP, CLS and INP fixed in your code. Real reports, no plugins.", chips: ["Next.js", "React", "Lighthouse", "Core Web Vitals", "Vercel"], visual: "meters", meters: [["Score", "Before / after report"], ["LCP", "Images, fonts, server"], ["CLS", "Layout shifts"], ["INP", "JavaScript and re-renders"]] },
      proof: { title: "Fast by default", caption: "Production Next.js work with Lighthouse performance scores close to 100. Each order ships with before/after reports.", shot: "projects/interview-prep-hub/home.png", shotKind: "wide" },
    },
  },

  {
    slug: "06-saas-mvp",
    priority: 6,
    launch: "After Level 1",
    accent: "#0f766e",
    title: "I will build your saas mvp with nextjs, supabase and stripe",
    category: "Programming & Tech > Website Development > Custom Websites / Web Applications (confirm in the dropdown)",
    tags: ["saas mvp", "nextjs developer", "supabase", "stripe integration", "full stack"],
    packages: [
      {
        name: "Launch Page + Core",
        summary: "Landing page, auth and one core feature on a real database",
        days: 7, revisions: 2, price: 200,
        features: ["Landing page", "Email + Google sign-in", "1 core feature with database", "Responsive UI", "Deployed to Vercel"],
      },
      {
        name: "Paid MVP",
        summary: "Stripe subscriptions, user dashboard and up to 5 features",
        days: 14, revisions: 3, price: 750,
        features: ["Everything in Launch", "Stripe subscriptions + billing portal", "User dashboard", "Up to 5 features", "Basic admin panel"],
      },
      {
        name: "Team SaaS",
        summary: "Organisations, roles, emails and background jobs on top of the paid MVP",
        days: 25, revisions: 4, price: 1600,
        features: ["Everything in Paid MVP", "Teams/organisations with roles", "Transactional emails", "Background jobs", "Product analytics events"],
      },
    ],
    extras: ["Extra feature: from $80", "AI feature (chat, summarise, extract): $150", "1 month of support: $150"],
    description: `Have a SaaS idea and need a working product you can charge for? I build MVPs that are small enough to launch fast and clean enough to grow.

Stack: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase or Postgres with Prisma, Stripe, deployed on Vercel. NestJS backend if you need a separate API.

What is included:
- Authentication (email, Google) and protected routes
- Your core features with a real database
- Stripe subscriptions, checkout and customer billing portal (Paid MVP and above)
- User dashboard and a simple admin panel
- Teams and roles, transactional emails and background jobs (Team SaaS)

How I work:
1. We agree on the smallest version worth launching
2. You get a preview link to test progress during the build
3. Delivery includes the source code in your GitHub, deployment and a handover document

Why me: 3+ years building multi-tenant SaaS platforms, admin dashboards and role-based auth with Next.js, NestJS, Prisma and Postgres.

Please message me before ordering with your idea and must-have features, so I can confirm scope and timeline.`,
    faq: [
      ["Do I own the code?", "Yes. Everything is in your GitHub repository and deployed to your own accounts."],
      ["Can you use Firebase instead of Supabase?", "Yes, though I recommend Supabase or Postgres for most SaaS products. I will explain the trade-off."],
      ["Can you design the UI too?", "Yes, with a clean shadcn/ui based design. If you have Figma designs I will follow them."],
      ["What happens after launch?", "You can add a support extra or order a new gig for further features."],
      ["Is the scope fixed?", "Yes, each package has a fixed feature count. We agree the list before I start."],
    ],
    requirements: [
      "Describe your product and target users (required)",
      "List the must-have features for launch (required)",
      "Designs or reference sites you like",
      "Pricing model: free, subscription, one-off, usage based",
      "Your GitHub username and preferred hosting",
    ],
    images: {
      hero: { eyebrow: "SaaS MVP", headline: "From idea to a paid SaaS product", sub: "Auth, database, Stripe subscriptions and a dashboard, deployed and yours.", chips: ["Next.js", "Supabase", "Stripe", "Prisma", "shadcn/ui"], visual: "shot", shot: "projects/accessguard-rag/dashboard.png" },
      proof: { title: "Shipped products, end to end", caption: "Web apps, Android apps and SaaS dashboards built and deployed by me, from database to UI.", shot: "projects/spendly/website-hero.png", shotKind: "wide" },
    },
  },

  {
    slug: "07-chrome-extension",
    priority: 7,
    launch: "After Level 1",
    accent: "#ca8a04",
    title: "I will develop a custom chrome extension with manifest v3 and AI features",
    category: "Programming & Tech > Software Development > Browser Extensions (confirm in the dropdown)",
    tags: ["chrome extension", "browser extension", "manifest v3", "ai extension", "edge extension"],
    packages: [
      {
        name: "Simple Extension",
        summary: "Popup or content-script extension with up to 2 features",
        days: 3, revisions: 2, price: 60,
        features: ["Manifest V3", "Popup or content script", "Up to 2 features", "Source code + install guide"],
      },
      {
        name: "Pro Extension",
        summary: "Side panel or options page, storage sync, API and AI integration",
        days: 6, revisions: 3, price: 180,
        features: ["Side panel / options page", "Settings synced across devices", "Your API or a third-party API", "AI features with OpenAI, Gemini or Claude", "Chrome + Edge"],
      },
      {
        name: "Store Ready",
        summary: "Backend, login, payments-ready and Chrome Web Store submission prep",
        days: 10, revisions: 4, price: 420,
        features: ["Everything in Pro", "Backend API + user login", "Paid plan support", "Web Store listing assets and privacy disclosure draft", "Firefox port"],
      },
    ],
    extras: ["Extra feature: $30", "Firefox port: $60", "Promo screenshots for the store: $40"],
    description: `Need a browser extension that saves your users time? I build Chrome and Edge extensions with Manifest V3, TypeScript and modern tooling.

Examples of what I can build:
- AI helpers: summarise pages, rewrite text, answer questions about the current tab
- Productivity tools: highlighters, clippers, tab managers, form helpers
- Integrations: send page data to your CRM, Notion, Google Sheets or your own API
- Side panel apps with chat, notes or dashboards
- Internal tools for your team

What you get:
- Clean TypeScript source code with a build setup
- Manifest V3 and permissions kept to the minimum needed
- Tested on Chrome and Edge
- Install guide, and Chrome Web Store preparation in the Store Ready package

Why me: I built an extension with a side panel, MCP server and native messaging host that lets an AI agent control a browser tab, with authenticated local transport and session-only access. I take extension security and store policies seriously.

I do not build extensions that scrape sites against their terms, collect data without consent or bypass security.

Message me with your idea for a quick scope and quote.`,
    faq: [
      ["Will it be accepted by the Chrome Web Store?", "I follow the current store policies and keep permissions minimal. Final review is done by Google, so I cannot guarantee approval, but I fix any review feedback within the revision count."],
      ["Do you publish it for me?", "You publish from your own developer account. I prepare the package, listing text and privacy disclosure draft."],
      ["Can it work on Firefox and Safari?", "Firefox is an extra. Safari needs a separate Xcode build, available as a custom offer."],
      ["Can you update my old Manifest V2 extension?", "Yes. Send me the source and I will quote the migration."],
      ["Who pays for AI usage?", "You do, through your own AI provider account. I can set up a small backend so your key is not exposed in the extension."],
    ],
    requirements: [
      "Describe what the extension should do, step by step (required)",
      "Sketches or reference extensions you like",
      "APIs or services it must connect to",
      "Target browsers: Chrome, Edge, Firefox",
      "Will you publish it publicly or use it internally?",
    ],
    images: {
      hero: { eyebrow: "Chrome extension", headline: "Custom browser extensions, built right", sub: "Manifest V3, TypeScript, side panels and AI features for Chrome and Edge.", chips: ["Manifest V3", "TypeScript", "Side panel", "AI", "Edge"], visual: "shotTall", shot: "projects/agy-browser-extension/side-panel-empty-state.png" },
      proof: { title: "Built: agent browser-control extension", caption: "Side panel, MCP server and native messaging host, with session-only access, a visible banner and a stop shortcut.", shot: "projects/agy-browser-extension/side-panel-empty-state.png", shotKind: "tall" },
    },
  },

  {
    slug: "08-android-compose",
    priority: 8,
    launch: "After Level 1",
    accent: "#16a34a",
    title: "I will develop a native android app in kotlin and jetpack compose",
    category: "Programming & Tech > Mobile App Development > Android (confirm in the dropdown)",
    tags: ["android app", "kotlin", "jetpack compose", "android developer", "offline app"],
    packages: [
      {
        name: "Starter App",
        summary: "Up to 3 screens with Material 3 and local storage",
        days: 7, revisions: 2, price: 150,
        features: ["Up to 3 screens", "Material 3 design, light/dark", "Local storage", "Signed APK/AAB"],
      },
      {
        name: "Full App",
        summary: "Up to 8 screens, Room database, MVVM, charts and export",
        days: 14, revisions: 3, price: 450,
        features: ["Up to 8 screens", "Room database, MVVM", "Charts and statistics", "CSV/PDF export", "Source code"],
      },
      {
        name: "Store Launch",
        summary: "Up to 15 screens, API sync, notifications, camera/ML features and Play Store prep",
        days: 25, revisions: 4, price: 950,
        features: ["Up to 15 screens", "Backend/API sync", "Notifications and background work", "CameraX / ML Kit features", "Play Store listing prep"],
      },
    ],
    extras: ["Extra screen: $35", "Home-screen widget: $60", "Product website for the app: $120"],
    description: `I build native Android apps with Kotlin and Jetpack Compose: fast, offline-first and built on modern Android architecture.

I have shipped my own Android apps, including:
- An offline expense tracker with budgets, charts and export
- A workout tracker with routines and progress charts
- An e-book reader with offline text-to-speech
- A music player with a 10-band equaliser
- A document scanner using CameraX and ML Kit
- A mission-based alarm using the camera and ML Kit

Screenshots are in the gallery.

What you get:
- Kotlin + Jetpack Compose + Material 3
- MVVM architecture, Room database, Navigation Compose
- Light and dark themes, responsive layouts
- Clean, documented source code
- Signed release build (APK/AAB) and Play Store preparation in the Store Launch package

Good fit for: trackers, utilities, offline tools, internal business apps, MVPs and apps that use the camera.

Please message me before ordering with your idea and screen list so I can confirm scope and timeline.`,
    faq: [
      ["Do you build iOS too?", "This gig is native Android. For both platforms I can quote React Native/Expo as a custom offer."],
      ["Will you publish to the Play Store?", "You publish from your own developer account. I prepare the release build, listing text and screenshots."],
      ["Do I get the source code?", "Yes, in all packages."],
      ["Can it work offline?", "Yes. Offline-first is my default: data is stored on the device and syncs when online if needed."],
      ["Can you design the screens?", "Yes, using Material 3. If you have Figma designs I will follow them."],
    ],
    requirements: [
      "Describe the app and its main screens (required)",
      "Designs, sketches or reference apps",
      "Does it need a backend, login or online sync?",
      "Minimum Android version, if you have one",
      "App name and logo, if ready",
    ],
    images: {
      hero: { eyebrow: "Native Android app", headline: "Kotlin and Jetpack Compose apps that feel native", sub: "Offline-first, Material 3, Room and MVVM. Source code included.", chips: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "CameraX"], visual: "phones", phones: ["projects/spendly/overview.png", "projects/pryme/progress-charts.png", "projects/pagelight/library-home.png"] },
      proof: { title: "6 Android apps shipped", caption: "Expense tracker, workout tracker, e-book reader, music player, document scanner and smart alarm.", phones: ["projects/musicamp/player.png", "projects/adoc-scanner-composer/home.png", "projects/alerm/home.png"], shotKind: "phones" },
    },
  },

  {
    slug: "09-realtime-chat",
    priority: 9,
    launch: "After Level 1",
    accent: "#db2777",
    title: "I will add real time chat, notifications or video calls to your web app",
    category: "Programming & Tech > Website Development > Custom Websites / Web Applications (confirm in the dropdown)",
    tags: ["real time chat app", "socket io", "webrtc", "video call", "nestjs"],
    packages: [
      {
        name: "1:1 Chat",
        summary: "One-to-one chat with online status, typing indicator and saved history",
        days: 5, revisions: 2, price: 120,
        features: ["1:1 messaging with Socket.IO", "Online and typing status", "Messages saved to your database", "Unread counts"],
      },
      {
        name: "Group Chat + Alerts",
        summary: "Group rooms, file sharing, read receipts and notifications, scalable with Redis",
        days: 10, revisions: 3, price: 380,
        features: ["Group rooms", "File and image sharing", "Read receipts", "In-app and email notifications", "Redis adapter for scaling"],
      },
      {
        name: "Video Calls",
        summary: "Voice and video calls with screen share, added to your chat",
        days: 18, revisions: 4, price: 850,
        features: ["Everything in Group Chat", "Voice/video calls (LiveKit or WebRTC)", "Screen sharing", "Call history", "Load test report"],
      },
    ],
    extras: ["React Native client: $200", "Message search: $90", "Admin moderation tools: $120"],
    description: `Need live features in your web app? I add real-time chat, notifications and video calls to Next.js, React, Node.js and NestJS apps.

What I build:
- 1:1 and group chat with Socket.IO
- Online, typing and read-receipt indicators
- File and image sharing
- In-app, email and push notifications
- Voice and video calls with screen sharing (LiveKit or WebRTC)
- Scaling across servers with Redis
- Message queues with RabbitMQ or BullMQ for heavy workloads

Why me: in my day job I work on a production platform with real-time chat, video calls, webinars and scheduling, built with Next.js, NestJS, Socket.IO, Redis and RabbitMQ. I also built a low-latency remote desktop tool in Rust.

What you get:
- Integration into your existing codebase, or a standalone service
- Auth checks on every socket connection and room
- Clean code, tests for the core flows and a setup guide

Please message me before ordering with your stack and the features you need, so I can confirm scope and timeline.`,
    faq: [
      ["Does it work with my existing backend?", "Yes. I work with Node.js, Express, NestJS and Next.js. For other backends I can build a separate real-time service."],
      ["LiveKit or WebRTC?", "LiveKit for group calls and reliability, plain WebRTC for simple 1:1 calls. I will recommend one for your case."],
      ["How many users can it handle?", "It depends on hosting. I design for horizontal scaling with Redis and include a load test in the Video Calls package."],
      ["Is it secure?", "Every socket connection is authenticated, and room access is checked on the server."],
      ["Do you need server access?", "Repo access is enough to build. For deployment I need a limited-permission account, not your personal login."],
    ],
    requirements: [
      "Your current stack: frontend, backend, database, hosting (required)",
      "Features you need: 1:1, groups, files, calls, notifications (required)",
      "Repository access",
      "Expected number of concurrent users",
      "Designs or reference apps",
    ],
    images: {
      hero: { eyebrow: "Real-time features", headline: "Live chat, notifications and video calls", sub: "Added to your Next.js, React or NestJS app, secured and ready to scale.", chips: ["Socket.IO", "WebRTC", "LiveKit", "Redis", "NestJS"], visual: "chat" },
      proof: { title: "Low latency is my thing", caption: "Built a Rust remote desktop with low-latency streaming between Windows and Android.", shot: "projects/rust-remote-desktop/website-hero.png", shotKind: "wide" },
    },
  },

  {
    slug: "10-threejs-3d",
    priority: 10,
    launch: "After Level 1",
    accent: "#4f46e5",
    title: "I will create an interactive 3d website or browser game with threejs and react",
    category: "Programming & Tech > Website Development > Custom Websites, or Game Development > Web Games (confirm in the dropdown)",
    tags: ["threejs", "react three fiber", "3d website", "browser game", "webgl"],
    packages: [
      {
        name: "3D Hero",
        summary: "One interactive 3D scene for your landing page",
        days: 5, revisions: 2, price: 120,
        features: ["1 interactive 3D scene", "Mouse and scroll interaction", "Optimised model loading", "Mobile fallback"],
      },
      {
        name: "3D Experience",
        summary: "Multi-section scroll experience with GSAP animation",
        days: 10, revisions: 3, price: 380,
        features: ["Up to 4 3D sections", "GSAP scroll animation", "Lighting and post-processing", "60 fps target on mid-range devices", "Responsive"],
      },
      {
        name: "Browser Game",
        summary: "Playable 3D browser game or configurator with physics, UI and audio",
        days: 20, revisions: 4, price: 900,
        features: ["Playable game or product configurator", "Physics (Rapier)", "Game UI, menus and save state", "Sound and music", "Deployed online"],
      },
    ],
    extras: ["Extra level or section: $90", "3D model optimisation: $40", "Fast delivery: $60"],
    description: `I build interactive 3D websites and browser games with three.js, React Three Fiber and TypeScript that run smoothly in the browser.

What I can build:
- 3D hero sections and product showcases for landing pages
- Scroll-driven 3D storytelling with GSAP
- Product configurators (colours, parts, materials)
- Browser games with physics, menus, sound and save state
- Data or map visualisations in 3D

Proof: I built two complete 3D browser games:
- A magic academy adventure with spells, a spellbook and physics
- A tactical stealth mission with parachute insertion and post-processing
Screenshots are in the gallery.

What you get:
- React Three Fiber or plain three.js, your choice
- Optimised models and textures for fast loading
- Mobile-friendly fallbacks
- Clean TypeScript source code and deployment

Bring your own 3D models, or I can use licensed free assets where suitable. Custom 3D modelling is not included.

Please message me before ordering with references of the look you want, so I can confirm scope and timeline.`,
    faq: [
      ["Do you make the 3D models?", "No. I integrate and optimise models. You can supply them, or I use properly licensed free assets."],
      ["Will it work on phones?", "Yes. I set a performance budget and add fallbacks for low-end devices."],
      ["Can you add it to my existing site?", "Yes: Next.js, React, Webflow (embed) or plain HTML."],
      ["Which engine do you use?", "three.js with React Three Fiber, Rapier for physics and GSAP for animation."],
      ["Can the game have multiplayer?", "Simple real-time multiplayer is possible as a custom offer."],
    ],
    requirements: [
      "Describe the scene or game and its goal (required)",
      "Reference sites, games or videos (required)",
      "3D models, if you have them (GLB/GLTF preferred)",
      "Where it will be hosted or embedded",
      "Target devices: desktop, mobile, both",
    ],
    images: {
      hero: { eyebrow: "3D web and games", headline: "Interactive 3D that runs in the browser", sub: "three.js and React Three Fiber websites, configurators and games.", chips: ["three.js", "React Three Fiber", "Rapier", "GSAP", "TypeScript"], visual: "shot", shot: "projects/eldoria/gameplay.png" },
      proof: { title: "Built: two 3D browser games", caption: "Magic academy adventure and a tactical stealth mission, both in React Three Fiber with physics and audio.", shot: "projects/operation-railhead/in-mission-parachute.png", shotKind: "wide" },
    },
  },
];
