// Builds every gig folder from gigs.data.mjs:
//   fiverr-gigs/gigs/<slug>/gig.md      copy-paste text for the Fiverr gig form
//   fiverr-gigs/gigs/<slug>/images/*.png 1280x769 gallery images
// Usage (from the repo root):  node fiverr-gigs/_build/build.mjs [slug-filter]
// Needs Microsoft Edge (or set BROWSER to a Chrome/Edge executable path).

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gigs } from "./gigs.data.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const publicDir = resolve(root, "..", "public");
const tmpDir = join(here, ".html");
const browser =
  process.env.BROWSER ||
  ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find(existsSync);

const filter = process.argv[2];
const W = 1280, H = 769;

// ---------- validation ----------
const problems = [];
for (const g of gigs) {
  if (g.title.length > 80) problems.push(`${g.slug}: title is ${g.title.length} chars (max 80)`);
  if (!g.title.startsWith("I will ")) problems.push(`${g.slug}: title must start with "I will "`);
  if (/[&/"+]/.test(g.title)) problems.push(`${g.slug}: title contains & / " or +`);
  if (g.description.length > 1200) problems.push(`${g.slug}: description is ${g.description.length} chars (max 1200)`);
  if (g.tags.length !== 5) problems.push(`${g.slug}: needs exactly 5 tags`);
  for (const t of g.tags) if (t.length > 20) problems.push(`${g.slug}: tag "${t}" is over 20 chars`);
  for (const p of g.packages) {
    if (p.name.length > 35) problems.push(`${g.slug}: package name "${p.name}" over 35 chars`);
    if (p.summary.length > 100) problems.push(`${g.slug}: package "${p.name}" summary is ${p.summary.length} chars (keep under 100)`);
  }
  for (const [q, a] of g.faq) if (a.length > 300) problems.push(`${g.slug}: FAQ answer to "${q}" is ${a.length} chars (max 300)`);
  const shots = [g.images.hero.shot, g.images.proof.shot, ...(g.images.hero.phones || []), ...(g.images.proof.phones || [])].filter(Boolean);
  for (const s of shots) if (!existsSync(join(publicDir, s))) problems.push(`${g.slug}: missing screenshot ${s}`);
}
if (problems.length) {
  console.error("Validation failed:\n- " + problems.join("\n- "));
  process.exit(1);
}

// ---------- markdown ----------
function gigMarkdown(g) {
  const pk = g.packages;
  const row = (label, fn) => `| ${label} | ${pk.map(fn).join(" | ")} |`;
  const maxFeat = Math.max(...pk.map((p) => p.features.length));
  return `# Gig ${g.priority}: ${g.title}

**Launch:** ${g.launch}

## 1. Overview

**Title** (${g.title.length}/80 characters)

\`\`\`
${g.title}
\`\`\`

**Category:** ${g.category}

**Search tags** (5)

${g.tags.map((t) => `- \`${t}\``).join("\n")}

## 2. Scope and pricing (USD)

| | ${pk.map((p) => `**${p.name}**`).join(" | ")} |
|---|---|---|---|
${row("Description", (p) => p.summary)}
${row("Delivery", (p) => `${p.days} days`)}
${row("Revisions", (p) => String(p.revisions))}
${Array.from({ length: maxFeat }, (_, i) => row(i === 0 ? "Includes" : "", (p) => p.features[i] ?? "")).join("\n")}
${row("**Price**", (p) => `**$${p.price}**`)}

**Gig extras**

${g.extras.map((e) => `- ${e}`).join("\n")}

## 3. Description (${g.description.length}/1,200 characters)

\`\`\`text
${g.description}
\`\`\`

## FAQ

${g.faq.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}

## 4. Requirements (questions for the buyer)

${g.requirements.map((r, i) => `${i + 1}. ${r}`).join("\n")}

## 5. Gallery

| File | Use |
|---|---|
| \`images/1-hero.png\` | Main gig image (shows in search results) |
| \`images/2-packages.png\` | What each package includes |
| \`images/3-proof.png\` | Proof of past work and process |

All images are 1280 x 769 px. Screenshots come from your own portfolio projects.
Optional: record a 30 to 60 second screen-capture video demo of the related project; gigs with video tend to get more clicks.
`;
}

// ---------- image HTML ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const img = (p) => pathToFileURL(join(publicDir, p)).href;

const baseCss = (accent) => `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:"Segoe UI Variable Display","Segoe UI",system-ui,sans-serif;background:#fafaf9;color:#171717;position:relative}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(#e7e5e4 1px,transparent 1px),linear-gradient(90deg,#e7e5e4 1px,transparent 1px);background-size:40px 40px;opacity:.45}
.glow{position:absolute;width:720px;height:720px;right:-200px;top:-260px;border-radius:50%;background:radial-gradient(circle,${accent}33,transparent 65%)}
.wrap{position:absolute;inset:0;padding:64px 64px;display:flex;gap:48px}
.eyebrow{font-family:"Cascadia Mono",Consolas,monospace;font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:${accent};font-weight:600}
h1{font-size:60px;line-height:1.05;font-weight:700;letter-spacing:-.02em;margin-top:18px}
h2{font-size:44px;line-height:1.1;font-weight:700;letter-spacing:-.02em}
.sub{font-size:25px;line-height:1.4;color:#57534e;margin-top:22px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.chip{font-family:"Cascadia Mono",Consolas,monospace;font-size:17px;padding:8px 14px;border-radius:10px;background:#fff;border:1.5px solid #e7e5e4;color:#292524}
.chip.a{background:${accent};border-color:${accent};color:#fff}
.frame{background:#fff;border:1.5px solid #e7e5e4;border-radius:18px;box-shadow:0 30px 60px -25px rgba(0,0,0,.35);overflow:hidden}
.bar{height:34px;background:#f5f5f4;border-bottom:1.5px solid #e7e5e4;display:flex;align-items:center;gap:7px;padding:0 14px}
.bar i{width:11px;height:11px;border-radius:50%;background:#d6d3d1;display:block}
.footer{position:absolute;left:64px;bottom:34px;font-family:"Cascadia Mono",Consolas,monospace;font-size:16px;color:#78716c}
`;

function heroVisual(h, accent) {
  switch (h.visual) {
    case "shot":
      return `<div class="frame" style="width:600px;margin-top:40px"><div class="bar"><i></i><i></i><i></i></div><img src="${img(h.shot)}" style="width:100%;display:block"></div>`;
    case "shotTall":
      return `<div class="frame" style="width:330px;height:600px;margin:20px 0 0 120px"><img src="${img(h.shot)}" style="width:100%;display:block"></div>`;
    case "diagram":
      return `<div style="display:flex;flex-direction:column;gap:22px;margin-top:70px;width:500px">${h.diagram
        .map((d, i) => `<div class="frame" style="padding:26px 30px;font-size:28px;font-weight:600;${i === 1 ? `background:${accent};color:#fff;border-color:${accent}` : ""}">${esc(d)}</div>${i < h.diagram.length - 1 ? `<div style="text-align:center;font-size:30px;color:${accent};line-height:0">&#8597;</div>` : ""}`)
        .join("")}</div>`;
    case "checklist":
      return `<div class="frame" style="width:500px;margin-top:60px;padding:34px 36px">${h.checklist
        .map((c) => `<div style="display:flex;gap:16px;align-items:center;font-size:25px;padding:13px 0;border-bottom:1.5px solid #f5f5f4"><span style="width:34px;height:34px;border-radius:9px;background:${accent};color:#fff;display:grid;place-items:center;font-size:20px;flex:none">&#10003;</span>${esc(c)}</div>`)
        .join("")}</div>`;
    case "code":
      return `<div class="frame" style="width:480px;margin-top:60px;background:#1c1917;border-color:#292524"><div class="bar" style="background:#292524;border-color:#44403c"><i></i><i></i><i></i></div><pre style="font-family:'Cascadia Mono',Consolas,monospace;font-size:24px;line-height:1.75;color:#e7e5e4;padding:26px 30px">${h.code
        .map((l) => (l.trim().endsWith("/") || !l.startsWith(" ") ? `<span style="color:${accent === "#b45309" ? "#fbbf24" : accent}">${esc(l)}</span>` : esc(l)))
        .join("\n")}</pre></div>`;
    case "meters":
      return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:70px;width:520px">${h.meters
        .map(([k, v], i) => `<div class="frame" style="padding:26px;text-align:center"><div style="width:110px;height:110px;border-radius:50%;margin:0 auto;border:10px solid ${accent};display:grid;place-items:center;font-size:${i === 0 ? 30 : 26}px;font-weight:700;color:${accent}">${esc(k)}</div><div style="margin-top:14px;font-size:19px;color:#57534e">${esc(v)}</div></div>`)
        .join("")}</div>`;
    case "phones":
      return phoneRow(h.phones, 190, 40);
    case "chat":
      return `<div class="frame" style="width:500px;margin-top:50px;padding:26px">${[
        ["l", "Is the order ready to ship?"],
        ["r", "Yes, packed and labelled. Sending the tracking link now."],
        ["l", "Great, can we do a quick call?"],
      ]
        .map(([s, t]) => `<div style="display:flex;justify-content:${s === "r" ? "flex-end" : "flex-start"};margin:12px 0"><div style="max-width:78%;padding:14px 18px;border-radius:18px;font-size:21px;line-height:1.35;${s === "r" ? `background:${accent};color:#fff` : "background:#f5f5f4"}">${esc(t)}</div></div>`)
        .join("")}<div style="display:flex;gap:12px;margin-top:20px"><div style="flex:1;padding:14px 18px;border-radius:14px;border:1.5px solid #e7e5e4;font-size:19px;color:#a8a29e">typing...</div><div style="padding:14px 20px;border-radius:14px;background:#171717;color:#fff;font-size:19px">&#9742; Video call</div></div></div>`;
    default:
      return "";
  }
}

function phoneRow(list, w, top) {
  return `<div style="display:flex;gap:18px;margin-top:${top}px;align-items:flex-start">${list
    .map((p, i) => `<div class="frame" style="width:${w}px;border-radius:26px;border:6px solid #171717;margin-top:${i === 1 ? 0 : 40}px"><img src="${img(p)}" style="width:100%;display:block"></div>`)
    .join("")}</div>`;
}

function page(accent, inner) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss(accent)}</style></head><body><div class="grid-bg"></div><div class="glow"></div>${inner}</body></html>`;
}

function heroHtml(g) {
  const h = g.images.hero;
  return page(
    g.accent,
    `<div class="wrap"><div style="flex:1;padding-top:60px"><div class="eyebrow">${esc(h.eyebrow)}</div><h1>${esc(h.headline)}</h1><p class="sub">${esc(h.sub)}</p><div class="chips">${h.chips
      .map((c, i) => `<span class="chip${i === 0 ? " a" : ""}">${esc(c)}</span>`)
      .join("")}</div></div><div style="flex:none">${heroVisual(h, g.accent)}</div></div><div class="footer">Full-stack developer &middot; 3+ years &middot; Next.js &middot; Node.js &middot; AI</div>`,
  );
}

function packagesHtml(g) {
  return page(
    g.accent,
    `<div class="wrap" style="flex-direction:column;gap:30px"><div><div class="eyebrow">Choose your package</div><h2 style="margin-top:12px">${esc(g.images.hero.headline)}</h2></div><div style="display:flex;gap:24px;flex:1">${g.packages
      .map(
        (p, i) => `<div class="frame" style="flex:1;padding:30px 30px 26px;display:flex;flex-direction:column;${i === 1 ? `border:3px solid ${g.accent}` : ""}">
        <div style="font-family:'Cascadia Mono',Consolas,monospace;font-size:17px;color:${g.accent};text-transform:uppercase;letter-spacing:.06em">${["Basic", "Standard", "Premium"][i]}${i === 1 ? " &middot; popular" : ""}</div>
        <div style="font-size:30px;font-weight:700;margin-top:8px">${esc(p.name)}</div>
        <div style="font-size:17px;color:#57534e;margin-top:6px">${p.days}-day delivery &middot; ${p.revisions} revisions</div>
        <div style="margin-top:18px;display:flex;flex-direction:column;gap:11px">${p.features
          .slice(0, 5)
          .map((f) => `<div style="display:flex;gap:10px;font-size:19px;line-height:1.3"><span style="color:${g.accent};font-weight:700">&#10003;</span>${esc(f)}</div>`)
          .join("")}</div>
        <div style="margin-top:auto;padding-top:16px;font-size:40px;font-weight:700">$${p.price}</div></div>`,
      )
      .join("")}</div></div>`,
  );
}

function proofHtml(g) {
  const pr = g.images.proof;
  let visual;
  if (pr.shotKind === "phones") visual = phoneRow(pr.phones, 176, 0);
  else if (pr.shotKind === "tall") visual = `<div class="frame" style="width:300px;height:520px"><img src="${img(pr.shot)}" style="width:100%;display:block"></div>`;
  else if (pr.shotKind === "square") visual = `<div class="frame" style="width:400px;height:400px;display:grid;place-items:center;margin-top:40px"><img src="${img(pr.shot)}" style="width:300px;display:block"></div>`;
  else visual = `<div class="frame" style="width:640px"><div class="bar"><i></i><i></i><i></i></div><img src="${img(pr.shot)}" style="width:100%;display:block"></div>`;
  const steps = ["Scope call", "Build with updates", "Test and review", "Deliver and hand over"];
  return page(
    g.accent,
    `<div class="wrap"><div style="flex:1;display:flex;flex-direction:column"><div class="eyebrow">Proof of work</div><h2 style="margin-top:14px">${esc(pr.title)}</h2><p class="sub" style="font-size:22px">${esc(pr.caption)}</p>
    <div style="margin-top:auto;margin-bottom:40px;display:flex;flex-direction:column;gap:12px">${steps
      .map((s, i) => `<div style="display:flex;gap:14px;align-items:center;font-size:21px"><span style="width:36px;height:36px;border-radius:50%;background:${g.accent};color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px">${i + 1}</span>${s}</div>`)
      .join("")}</div></div><div style="flex:none;display:flex;align-items:center">${visual}</div></div><div class="footer">Screenshots from my own shipped projects</div>`,
  );
}

// ---------- render ----------
function render(html, out) {
  mkdirSync(tmpDir, { recursive: true });
  const file = join(tmpDir, out.replace(/[\\/:]/g, "_") + ".html");
  writeFileSync(file, html);
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", `--window-size=${W},${H}`, "--virtual-time-budget=4000", `--screenshot=${out}`, pathToFileURL(file).href], { stdio: "ignore" });
  if (!existsSync(out)) throw new Error("render failed: " + out);
}

if (!browser) {
  console.error("No Edge/Chrome found; set BROWSER to its path.");
  process.exit(1);
}
for (const g of gigs) {
  if (filter && !g.slug.includes(filter)) continue;
  const dir = join(root, "gigs", g.slug);
  mkdirSync(join(dir, "images"), { recursive: true });
  writeFileSync(join(dir, "gig.md"), gigMarkdown(g));
  render(heroHtml(g), join(dir, "images", "1-hero.png"));
  render(packagesHtml(g), join(dir, "images", "2-packages.png"));
  render(proofHtml(g), join(dir, "images", "3-proof.png"));
  console.log("built", g.slug, `(title ${g.title.length}/80, description ${g.description.length}/1200)`);
}
