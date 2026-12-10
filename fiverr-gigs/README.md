# Fiverr gigs

Everything needed to publish Fiverr gigs based on the skills in this portfolio: research, gig text, pricing and gallery images.

Research date: 10 December 2026. Prices are in USD because Fiverr only lets sellers price in USD.

## Assumptions

- You are a new Fiverr seller, so you can have **4 gigs** (drafts count). At Level 1 the limit rises to 10, so gigs 5 to 10 are ready for then.
- Every gig is backed by a project already in this portfolio.

## The gigs

| # | Gig | Launch | Why |
|---|---|---|---|
| 1 | [Custom MCP server for AI agents](gigs/01-mcp-server/gig.md) | Now | Buyers search "mcp server"; page 1 median is 1 review; $100 median start |
| 2 | [RAG AI chatbot trained on your documents](gigs/02-rag-chatbot/gig.md) | Now | Buyers search "rag chatbot"; median 2 reviews; live AccessGuard RAG as proof |
| 3 | [Fix, secure and deploy vibe-coded apps](gigs/03-vibe-code-fix/gig.md) | Now | "fix lovable app", "fix vibe coded app" in autocomplete; 335 to 1,026 reviews on matching gigs |
| 4 | [Claude Code setup for dev teams](gigs/04-claude-code-setup/gig.md) | Now | Fiverr reports +938% searches; "claude code setup" in autocomplete; median 1 review |
| 5 | [Next.js speed and Core Web Vitals](gigs/05-nextjs-speed/gig.md) | Level 1 | No page-1 gig is Next.js-specific; generic speed gigs are WordPress |
| 6 | [SaaS MVP with Next.js, Supabase, Stripe](gigs/06-saas-mvp/gig.md) | Level 1 | 1,596 reviews on matching page-1 gigs; higher prices |
| 7 | [Chrome extension (Manifest V3 + AI)](gigs/07-chrome-extension/gig.md) | Level 1 | 2,266 reviews on matching gigs; "manifest v3" page 1 median 0 |
| 8 | [Native Android app (Kotlin + Compose)](gigs/08-android-compose/gig.md) | Level 1 | Strong demand; 6 shipped apps as proof |
| 9 | [Real-time chat, notifications, video calls](gigs/09-realtime-chat/gig.md) | Level 1 | Low competition (median 0 to 1 reviews) |
| 10 | [Interactive 3D website or browser game](gigs/10-threejs-3d/gig.md) | Level 1 | $120 median start; two 3D games as proof |

Full reasoning, data and sources: [research/market-analysis.md](research/market-analysis.md).

## Folder layout

```
fiverr-gigs/
  README.md                 this file
  launch-checklist.md       step-by-step publish and first-30-days plan
  profile/seller-profile.md headline, description, skills, portfolio items
  research/
    market-analysis.md      method, scorecard, rejected niches, sources
    keyword-scan.csv        raw Fiverr data for 94 keywords
  gigs/NN-name/
    gig.md                  title, category, tags, packages, description, FAQ, requirements
    images/1-hero.png       main gig image (1280 x 769)
    images/2-packages.png   package comparison
    images/3-proof.png      proof of work + process
  _build/
    gigs.data.mjs           source text for every gig: edit this
    build.mjs               regenerates gig.md files and images
```

## Editing a gig

1. Change the text or prices in `_build/gigs.data.mjs`.
2. From the repo root run `node fiverr-gigs/_build/build.mjs` (or `node fiverr-gigs/_build/build.mjs 03-` for one gig).
3. The script checks the Fiverr limits (title 80 characters, description 1,200, 5 tags) and stops if any are broken, then re-renders the images with Microsoft Edge in headless mode.

Do not edit `gig.md` directly; the next build overwrites it.
