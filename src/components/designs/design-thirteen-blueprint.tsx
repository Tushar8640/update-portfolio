"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

const ROLE = siteConfig.name.split(" — ")[1] ?? "Full-Stack Developer";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc857] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b2a4a]";
const LABEL = "font-mono text-[10px] uppercase tracking-[0.2em] text-[#a9c3e6]";
const GRID = {
  backgroundColor: "#0b2a4a",
  backgroundImage: [
    "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
} as const;

const NAV = [
  { href: "#d13-specs", label: "Specs" },
  { href: "#d13-revisions", label: "Revisions" },
  { href: "#d13-bom", label: "BOM" },
  { href: "#d13-refs", label: "Refs" },
];

const NODES = [
  { id: "client", x: 20, y: 125, w: 150, label: "Next.js", sub: "CLIENT" },
  { id: "api", x: 245, y: 125, w: 150, label: "NestJS", sub: "API" },
  { id: "redis", x: 470, y: 30, w: 150, label: "Redis", sub: "CACHE" },
  { id: "mq", x: 470, y: 125, w: 150, label: "RabbitMQ", sub: "QUEUE" },
  { id: "pg", x: 470, y: 220, w: 150, label: "PostgreSQL", sub: "STORE" },
];

function Corners() {
  const base = "pointer-events-none absolute size-3 border-[#ffc857]";
  return (
    <>
      <span aria-hidden="true" className={`${base} -left-px -top-px border-l-2 border-t-2`} />
      <span aria-hidden="true" className={`${base} -right-px -top-px border-r-2 border-t-2`} />
      <span aria-hidden="true" className={`${base} -bottom-px -left-px border-b-2 border-l-2`} />
      <span aria-hidden="true" className={`${base} -bottom-px -right-px border-b-2 border-r-2`} />
    </>
  );
}

function SectionTitle({ no, title, id }: { no: string; title: string; id: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#e6f0ff]/30 pb-3">
      <h2 id={id} className="font-mono text-lg uppercase tracking-[0.2em] text-[#e6f0ff] md:text-xl">
        {title}
      </h2>
      <span className={LABEL}>DETAIL {no}</span>
    </div>
  );
}

function StackSchematic() {
  const midY = 150;
  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label="System schematic: a Next.js client calls a NestJS API, which connects to Redis for caching, RabbitMQ for messaging and PostgreSQL for storage."
      className="h-auto w-full min-w-[560px] md:min-w-0"
    >
      <defs>
        <marker id="d13-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#e6f0ff" />
        </marker>
      </defs>
      <g fill="none" stroke="#e6f0ff" strokeWidth="1.5">
        {NODES.map((n) => (
          <rect key={n.id} className="d13-line" x={n.x} y={n.y} width={n.w} height="50" />
        ))}
        <path className="d13-line" d={`M170 ${midY} H243`} markerEnd="url(#d13-arrow)" />
        <path className="d13-line" d={`M395 ${midY} H468`} markerEnd="url(#d13-arrow)" />
        <path className="d13-line" d="M420 150 V55 H468" markerEnd="url(#d13-arrow)" />
        <path className="d13-line" d="M420 150 V245 H468" markerEnd="url(#d13-arrow)" />
      </g>
      {/* Dimension lines */}
      <g stroke="#ffc857" strokeWidth="1" fill="none">
        <path className="d13-line" d="M20 105 H395" />
        <path className="d13-line" d="M20 99 V111 M395 99 V111" />
        <path className="d13-line" d="M640 30 V270" transform="translate(-8 0)" />
        <path className="d13-line" d="M626 30 H638 M626 270 H638" />
      </g>
      <g fontFamily="var(--font-geist-mono), monospace" textAnchor="middle">
        {NODES.map((n) => (
          <g key={n.id}>
            <text x={n.x + n.w / 2} y={n.y + 24} fill="#e6f0ff" fontSize="15">{n.label}</text>
            <text x={n.x + n.w / 2} y={n.y + 41} fill="#a9c3e6" fontSize="10" letterSpacing="2">{n.sub}</text>
          </g>
        ))}
        <text x="207" y="96" fill="#ffc857" fontSize="11" letterSpacing="2">REQUEST PATH · HTTP / WS</text>
        <text x="207" y="190" fill="#a9c3e6" fontSize="10">REST · GRAPHQL</text>
        <text x="345" y="290" fill="#ffc857" fontSize="11" letterSpacing="2">DATA TIER</text>
      </g>
    </svg>
  );
}

export function DesignThirteenBlueprint({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const lines = gsap.utils.toArray<SVGGeometryElement>(".d13-line");
      lines.forEach((el) => {
        const len = el.getTotalLength();
        gsap.fromTo(
          el,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", delay: 0.2 }
        );
      });

      gsap.utils.toArray<HTMLElement>(".d13-sheet").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: containerRef }
  );

  const latestPosts = posts.slice(0, 3);
  const sheetTotal = "05";

  return (
    <div
      ref={containerRef}
      style={GRID}
      className="min-h-screen overflow-x-hidden pb-32 font-sans text-[#e6f0ff] selection:bg-[#ffc857] selection:text-[#0b2a4a]"
    >
      <div className="mx-auto max-w-6xl px-4 pt-6 md:px-8">
        {/* Title block header */}
        <header className="border-2 border-[#e6f0ff]/70 bg-[#0b2a4a]/90 font-mono text-xs">
          <div className="grid grid-cols-2 md:grid-cols-5">
            {[
              { k: "NAME", v: siteConfig.shortName },
              { k: "ROLE", v: ROLE },
              { k: "LOCATION", v: "Dhaka, Bangladesh" },
              { k: "SHEET", v: `01 OF ${sheetTotal}` },
            ].map((cell) => (
              <div key={cell.k} className="border-b border-r border-[#e6f0ff]/40 p-3">
                <div className={LABEL}>{cell.k}</div>
                <div className="mt-1 uppercase tracking-wider text-[#e6f0ff]">{cell.v}</div>
              </div>
            ))}
            <div className="border-b border-r border-[#e6f0ff]/40 p-3">
              <div className={LABEL}>LOCAL TIME</div>
              <LiveDhakaClock className="mt-1 block text-[#ffc857]" />
            </div>
          </div>
          <nav aria-label="Drawing index" className="flex flex-wrap items-center gap-x-1 gap-y-2 p-2">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={`px-3 py-1.5 uppercase tracking-[0.2em] text-[#e6f0ff] hover:text-[#ffc857] ${FOCUS}`}>
                {item.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className={`ml-auto inline-flex items-center gap-1.5 bg-[#ffc857] px-3 py-1.5 font-semibold uppercase tracking-[0.15em] text-[#0b2a4a] hover:bg-[#ffd885] ${FOCUS}`}
            >
              <Download className="size-3.5" aria-hidden="true" /> Résumé
            </a>
          </nav>
        </header>

        <main>
          {/* Hero schematic */}
          <section className="grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:items-center md:py-24">
            <div className="space-y-6">
              <p className={LABEL}>FIG. 01 — GENERAL ARRANGEMENT</p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Designing full-stack systems that hold their tolerances in production.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#a9c3e6]">{siteConfig.description}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#d13-specs" className={`border border-[#e6f0ff] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#e6f0ff] hover:text-[#0b2a4a] ${FOCUS}`}>
                  View spec sheets
                </a>
                <a href={`mailto:${siteConfig.email}`} className={`bg-[#ffc857] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0b2a4a] hover:bg-[#ffd885] ${FOCUS}`}>
                  Request review
                </a>
              </div>
            </div>
            <figure className="relative border border-[#e6f0ff]/50 bg-[#0b2a4a]/70 p-3 md:p-5">
              <Corners />
              {/* Below md the diagram keeps a readable size and scrolls sideways */}
              <div
                role="region"
                aria-label="System schematic, scrolls sideways on small screens"
                tabIndex={0}
                className={`overflow-x-auto ${FOCUS}`}
              >
                <StackSchematic />
              </div>
              <figcaption className={`${LABEL} mt-3 text-right`}>SCALE 1:1 · TYPICAL STACK</figcaption>
            </figure>
          </section>

          {/* Projects as spec sheets */}
          <section aria-labelledby="d13-specs-h" id="d13-specs" className="scroll-mt-6 py-12">
            <SectionTitle no="A" title="Component spec sheets" id="d13-specs-h" />
            <div className="grid gap-8 lg:grid-cols-2">
              {projects.map((project, i) => {
                const links = [
                  { label: "Live", url: project.href },
                  { label: "Repo", url: project.repo },
                  { label: "Frontend", url: project.frontendRepo },
                  { label: "Backend", url: project.backendRepo },
                ].filter((l): l is { label: string; url: string } => Boolean(l.url));
                return (
                  <article key={project.slug} className="d13-sheet relative border border-[#e6f0ff]/50 bg-[#0b2a4a]/85 p-5 md:p-6">
                    <Corners />
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold leading-snug">{project.title}</h3>
                      <span className="shrink-0 font-mono text-xs text-[#ffc857]">P-{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <dl className="mt-4 border border-[#e6f0ff]/30 font-mono text-xs">
                      <div className="grid grid-cols-[80px_1fr] border-b border-[#e6f0ff]/30">
                        <dt className={`${LABEL} border-r border-[#e6f0ff]/30 p-2`}>STACK</dt>
                        <dd className="flex flex-wrap gap-1.5 p-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="border border-[#a9c3e6]/50 px-1.5 py-0.5 text-[#e6f0ff]">{tag}</span>
                          ))}
                        </dd>
                      </div>
                      <div className="grid grid-cols-[80px_1fr]">
                        <dt className={`${LABEL} border-r border-[#e6f0ff]/30 p-2`}>LINKS</dt>
                        <dd className="flex flex-wrap gap-x-3 gap-y-1 p-2">
                          {links.length === 0 && <span className="text-[#a9c3e6]">—</span>}
                          {links.map((l) => (
                            <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 text-[#ffc857] underline-offset-4 hover:underline ${FOCUS}`}>
                              {l.label} <ArrowUpRight className="size-3" aria-hidden="true" />
                            </a>
                          ))}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-sm leading-relaxed text-[#a9c3e6]">{project.description}</p>
                    <ol className="mt-4 space-y-2 text-sm">
                      {project.highlights.map((h, n) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden="true" className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#ffc857] font-mono text-[10px] text-[#ffc857]">
                            {n + 1}
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ol>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Experience as revision table */}
          <section aria-labelledby="d13-rev-h" id="d13-revisions" className="scroll-mt-6 py-12">
            <SectionTitle no="B" title="Revision history" id="d13-rev-h" />
            <div className="d13-sheet hidden border border-[#e6f0ff]/50 bg-[#0b2a4a]/85 md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e6f0ff]/50">
                    {["REV", "DATE", "ROLE", "COMPANY", "NOTES"].map((h) => (
                      <th key={h} scope="col" className={`${LABEL} p-3`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {experiences.map((exp, i) => (
                    <tr key={exp.id} className="border-b border-[#e6f0ff]/20 align-top last:border-b-0">
                      <td className="p-3 font-mono text-[#ffc857]">{String.fromCharCode(65 + experiences.length - 1 - i)}</td>
                      <td className="whitespace-nowrap p-3 font-mono text-xs text-[#a9c3e6]">{exp.period}</td>
                      <td className="p-3 font-medium">{exp.role}</td>
                      <td className="p-3">{exp.company}<div className="font-mono text-xs text-[#a9c3e6]">{exp.location}</div></td>
                      <td className="p-3 text-[#a9c3e6]">{exp.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="space-y-4 md:hidden">
              {experiences.map((exp, i) => (
                <li key={exp.id} className="d13-sheet relative border border-[#e6f0ff]/50 bg-[#0b2a4a]/85 p-4">
                  <Corners />
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#ffc857]">REV {String.fromCharCode(65 + experiences.length - 1 - i)}</span>
                    <span className="text-[#a9c3e6]">{exp.period}</span>
                  </div>
                  <h3 className="mt-2 font-semibold">{exp.role}</h3>
                  <p className="font-mono text-xs text-[#a9c3e6]">{exp.company} · {exp.location}</p>
                  <p className="mt-2 text-sm text-[#a9c3e6]">{exp.summary}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Skills as bill of materials */}
          <section aria-labelledby="d13-bom-h" id="d13-bom" className="scroll-mt-6 py-12">
            <SectionTitle no="C" title="Bill of materials" id="d13-bom-h" />
            <div className="grid gap-6 md:grid-cols-3">
              {skillCategories.map((cat, ci) => (
                <div key={cat.title} className="d13-sheet border border-[#e6f0ff]/50 bg-[#0b2a4a]/85">
                  <h3 className="border-b border-[#e6f0ff]/50 p-3 font-mono text-xs uppercase tracking-[0.2em]">{cat.title}</h3>
                  <ul className="font-mono text-xs">
                    {cat.items.map((item, ii) => (
                      <li key={item} className="grid grid-cols-[56px_1fr] border-b border-[#e6f0ff]/15 last:border-b-0">
                        <span className="border-r border-[#e6f0ff]/15 p-2 text-[#ffc857]">{ci + 1}.{String(ii + 1).padStart(2, "0")}</span>
                        <span className="p-2">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Posts as reference documents */}
          <section aria-labelledby="d13-refs-h" id="d13-refs" className="scroll-mt-6 py-12">
            <SectionTitle no="D" title="Reference documents" id="d13-refs-h" />
            <ul className="divide-y divide-[#e6f0ff]/20 border border-[#e6f0ff]/50 bg-[#0b2a4a]/85">
              {latestPosts.map((post, i) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className={`group flex items-start gap-4 p-4 hover:bg-[#e6f0ff]/5 md:p-5 ${FOCUS}`}>
                    <FileText className="mt-1 size-4 shrink-0 text-[#ffc857]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className={LABEL}>REF-{String(i + 1).padStart(3, "0")} · {post.date} · {post.readingMinutes} MIN</p>
                      <h3 className="mt-1 font-semibold group-hover:text-[#ffc857]">{post.title}</h3>
                      <p className="mt-1 text-sm text-[#a9c3e6]">{post.description}</p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-[#a9c3e6]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Approval stamp CTA */}
          <footer className="py-16">
            <div className="d13-sheet relative mx-auto max-w-2xl border-4 border-double border-[#ffc857] bg-[#0b2a4a]/90 p-6 text-center md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ffc857]">Approved for build</p>
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">Have a system that needs drafting?</h2>
              <p className="mt-2 text-sm text-[#a9c3e6]">Send the brief by email or connect on GitHub and LinkedIn.</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${siteConfig.email}`} className={`inline-flex items-center gap-2 bg-[#ffc857] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#0b2a4a] hover:bg-[#ffd885] ${FOCUS}`}>
                  <Mail className="size-4" aria-hidden="true" /> Email
                </a>
                <CopyEmailButton email={siteConfig.email} className={`border border-[#e6f0ff] px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] hover:bg-[#e6f0ff] hover:text-[#0b2a4a] ${FOCUS}`} />
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={`border border-[#e6f0ff]/60 p-2 hover:text-[#ffc857] ${FOCUS}`}>
                  <GithubIcon className="size-4" />
                </a>
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={`border border-[#e6f0ff]/60 p-2 hover:text-[#ffc857] ${FOCUS}`}>
                  <LinkedinIcon className="size-4" />
                </a>
              </div>
              <p className={`${LABEL} mt-6`}>DRAWN BY {siteConfig.shortName.toUpperCase()} · SHEET {sheetTotal} OF {sheetTotal}</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
