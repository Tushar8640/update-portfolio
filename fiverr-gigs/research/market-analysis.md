# Fiverr market analysis: which gigs to offer

Research date: 10 December 2026. Fiverr search data is a snapshot and changes daily.

## Assumptions

- You are starting as a **new seller**, so Fiverr allows **4 gigs** (drafts and denied gigs count). Level 1 and Level 2 allow 10. Source: Fiverr Help Center, "Creating a Gig".
- Gigs must use skills already proven in this portfolio (`content/projects.ts`, `src/lib/portfolio-data.ts`), so every gig has real screenshots as proof.
- Search results were loaded in your browser while signed out of Fiverr. Fiverr personalises ranking by location and history, so buyers in other countries may see a different page 1.

## Method

1. **Demand.** Three signals, strongest first:
   - Fiverr's own search autocomplete (what buyers actually type). Captured in `keyword-scan.csv` notes below.
   - Fiverr Business Trends Index press releases (search growth by skill).
   - Reviews on the page-1 gigs whose titles match the keyword: each review is a completed order, so this is a lower bound on recent orders in that niche.
2. **Competition.** For 94 keywords I loaded Fiverr search page 1 (48 gigs) and recorded:
   - median review count on page 1 (low = new sellers can rank)
   - gigs with under 20 reviews, gigs with 0 reviews
   - number of new sellers and Top Rated sellers on page 1
   - starting price spread (25th percentile, median, 75th percentile, USD)
   - Fiverr's "total results" figure. This is a fuzzy match across categories, so it is only useful for very niche terms (for example `bullmq` = 100, `livekit` = 250).
3. **Fit.** Whether the portfolio already contains a shipped project that proves the skill.

Raw data: [`keyword-scan.csv`](keyword-scan.csv).

## What buyers type (Fiverr autocomplete, 10/12/2026)

| Typed | Fiverr suggests |
|---|---|
| mcp | mcp server |
| claude code | claude code specialists, claude code setup |
| rag | rag chatbot |
| ai chatbot | ai chatbot development, ai chatbot for website, whatsapp ai chatbot |
| vibe | vibe coding, fix vibe coded app, vibe coding bug fixing |
| lovable | fix lovable app, lovable to wordpress, lovable website |
| chrome extension | chrome extension |
| next | next js developer, nextjs website |
| core web | core web vitals |
| website speed | website speed optimization |
| mvp | saas mvp |
| stripe | stripe integration |
| android | android app developer, android app testing, android closed testing |
| react native | react native developer |
| n8n | n8n automation, n8n ai agent, n8n workflow automation |
| voice agent | ai voice agent |

No suggestion appeared for: nestjs, websocket, real time, socket, webrtc, tauri, electron, kotlin, jetpack, expo, three, lighthouse, page speed. Buyers rarely search those words directly, so use them as **tags inside broader gigs**, not as gig titles.

## Trend signals (Fiverr Business Trends Index)

- June 2026 release: searches for **Claude Code** specialists up **938%** over six months (November 2025 to April 2026); n8n AI automation +125%; vibe coding +61%; AI voice agents +49%. Programming & Tech overall +94%.
- Spring 2025 release: searches for **AI agent** expertise up 18,347%.

These are Fiverr's own search-growth figures (marketing material), not order counts.

## Scorecard for shortlisted niches

Columns: page-1 median reviews (lower = easier), page-1 gigs under 20 reviews (of 48), reviews on matching gigs (demand proof), median starting price (USD).

| Niche (keyword) | Median reviews | Under 20 | Demand proof | Median start | Autocomplete | Portfolio proof | Verdict |
|---|---|---|---|---|---|---|---|
| mcp server | 1 | 45 | 182 | $100 | Yes | agy-browser-extension (MCP server) | **Gig 1, launch now** |
| rag chatbot | 2 | 45 | 226 | $100 | Yes | AccessGuard RAG (live) | **Gig 2, launch now** |
| fix vibe coded app / fix lovable app / bolt app fix | 4 / 8 / 3 | 43 / 34 / 40 | 335 / 817 / 1,026 | $40-50 | Yes | Next.js + Supabase production work | **Gig 3, launch now** |
| claude code setup | 1 | 41 | 86 | $45 | Yes, +938% trend | Agent Hub, agy-browser-extension | **Gig 4, launch now** |
| nextjs performance optimization | 9 | 33 | 0 titles match | $80 | No (buyers type "core web vitals") | ~100 Lighthouse at work | Gig 5 (Level 1). Gap: no page-1 gig is Next.js-specific |
| saas mvp | 11 | 32 | 1,596 | $150 | Yes | AccessGuard, Spendly, SaaS work history | Gig 6 (Level 1). High demand, medium competition |
| chrome extension | 16 | 26 | 2,266 | $45 | Yes | agy-browser-extension | Gig 7 (Level 1). Strong demand; "manifest v3" page 1 median 0 |
| kotlin android app | 19 | 25 | 2,230 | $100 | "android app developer" | 6 Android apps | Gig 8 (Level 1). Strong demand, more competition |
| real time chat app / webrtc | 0 / 1 | 46 / 45 | 56 / 214 | $150 / $100 | No | Production real-time work, Rust remote desktop | Gig 9 (Level 1). Low competition, modest demand |
| threejs | 8 | 36 | 865 | $120 | No | Eldoria, Operation Railhead | Gig 10 (Level 1). Good prices, moderate demand |

## Rejected or used only as tags

| Keyword | Why not a gig |
|---|---|
| website speed optimization | Page 1 median 288 reviews, 22 Top Rated sellers, mostly WordPress. Target Next.js instead (Gig 5) |
| pagespeed insights / core web vitals | Median 92 / 38 reviews; entrenched. Used as tags in Gig 5 |
| web scraping | Median 65 reviews, $30 median price |
| telegram bot / discord bot | Low prices ($30), established sellers |
| android app developer (generic) | Median 43 reviews; use Kotlin/Compose angle instead |
| 3d product configurator | Median 41 reviews, 19 Top Rated sellers |
| nestjs, prisma, redis, bullmq, elasticsearch, livekit, tauri | Very low competition but almost no buyer searches. Mention inside Gigs 6 and 9 |
| ai voice agent, n8n | Growing demand but not in the portfolio yet. Build one demo project first, then add as a Level 1 gig |
| android closed testing | High demand, but these are tester-farm gigs that sit close to Google Play policy limits. Avoid |

## Pricing logic

- Basic packages sit near the page-1 **25th to 50th percentile** starting price, so a new profile is not the most expensive option on the page.
- Standard is about 2.5x Basic and Premium about 2x Standard, matching what page-1 sellers in these niches use.
- After 5 good reviews on a gig, raise prices by 15 to 20%. After Level 1, raise again.

## Caveats

- Review counts on page 1 show demand that sellers have already captured, not total demand.
- Fiverr ranking also depends on response time, conversion and delivery record, which a new seller has to build.
- The trend figures are Fiverr press releases and measure searches, not hires.

## Sources

- Fiverr Help Center, Creating a Gig (gig limits, 1,200-character description, 5 tags, 3 images, 1280 x 769 px): https://help.fiverr.com/hc/en-us/articles/360010451397-Creating-a-Gig
- Fiverr press release, 9 June 2026, "Businesses Race to Hire Claude Code Specialists As Demand Surges 938%": https://aimagazine.com/globenewswire/3308866
- Fiverr Spring 2025 Business Trends Index (AI agents): https://www.fiverr.com/news/spring-bti-2025
- Fiverr community, new-seller 4-gig limit: https://community.fiverr.com/public/resources/the-fiverr-starter-guide-for-new-freelancers-2026-07-14
- 404 Media, engineers paid to fix vibe-coded apps: https://www.404media.co/the-software-engineers-paid-to-fix-vibe-coded-messes/
- Fiverr search and autocomplete, loaded on 10/12/2026 (data in `keyword-scan.csv`)
