"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Download, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

/*
 * Palette (contrast checked against WCAG AA):
 * white on red #d0312d ≈ 5.0:1, white on blue #1f4e9c ≈ 8.0:1,
 * ink #161616 on yellow #f2b705 ≈ 9.9:1, ink on cream #f3ecdc ≈ 15:1.
 * Red is never used for small text on cream (≈ 4.2:1).
 */
const BLOCKS = [
  { bg: "bg-[#d0312d]", text: "text-white", chip: "border-white/70" },
  { bg: "bg-[#1f4e9c]", text: "text-white", chip: "border-white/70" },
  { bg: "bg-[#f2b705]", text: "text-[#161616]", chip: "border-[#161616]" },
] as const;

const SHAPES = [
  "rounded-full",
  "rotate-6",
  "[clip-path:polygon(50%_0,100%_100%,0_100%)]",
] as const;

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1f4e9c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3ecdc]";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#writing", label: "Writing" },
];

function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

export function DesignFifteenBauhaus({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTag, setActiveTag] = useState("All");

  // Most frequent tags across projects, so every filter matches at least one card.
  const filterTags = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag]) => tag);
  }, [projects]);

  const visibleProjects =
    activeTag === "All" ? projects : projects.filter((p) => p.tags.includes(activeTag));

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const scrub = { trigger: ".d15-hero", start: "top top", end: "bottom top", scrub: 1 };
      gsap.to(".d15-circle", { yPercent: 35, ease: "none", scrollTrigger: scrub });
      gsap.to(".d15-square", { rotate: 28, yPercent: -20, ease: "none", scrollTrigger: scrub });
      gsap.to(".d15-quarter", { rotate: -18, ease: "none", scrollTrigger: scrub });
      gsap.to(".d15-bar", { xPercent: 25, ease: "none", scrollTrigger: scrub });

      gsap.utils.toArray<HTMLElement>(".d15-reveal").forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-x-clip bg-[#f3ecdc] pb-32 font-sans text-[#161616] selection:bg-[#f2b705] selection:text-[#161616]"
    >
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b-4 border-[#161616] bg-[#f3ecdc]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className={`flex min-w-0 items-center gap-2 font-display text-lg font-extrabold uppercase tracking-tight ${FOCUS}`}>
            <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-[#d0312d]" />
            <span className="truncate">{siteConfig.shortName}</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-6 text-sm font-bold uppercase tracking-wider md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={`underline-offset-4 hover:underline ${FOCUS}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className={`inline-flex shrink-0 items-center gap-2 border-[3px] border-[#161616] bg-[#f2b705] px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#161616] hover:text-[#f3ecdc] ${FOCUS}`}
          >
            <Download className="size-4" aria-hidden="true" />
            Résumé
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Hero poster */}
        <section className="d15-hero relative grid grid-cols-12 border-x-4 border-b-4 border-[#161616]">
          <div className="relative z-10 col-span-12 min-w-0 p-5 sm:p-8 lg:col-span-8 lg:border-r-4 lg:border-[#161616] lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em]">Full-stack JavaScript · {siteConfig.location}</p>
            <h1 className="mt-6 font-display text-[clamp(2rem,9vw,8.5rem)] lg:text-[clamp(4rem,6.4vw,6.25rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
              Form
              <br />
              follows
              <br />
              <span className="inline-block bg-[#1f4e9c] px-2 text-white">function</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed sm:text-lg">{siteConfig.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className={`inline-flex items-center gap-2 border-[3px] border-[#161616] bg-[#d0312d] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 ${FOCUS}`}
              >
                See the work <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`inline-flex items-center gap-2 border-[3px] border-[#161616] px-5 py-3 text-sm font-bold uppercase tracking-wider transition-colors hover:bg-[#161616] hover:text-[#f3ecdc] ${FOCUS}`}
              >
                <Mail className="size-4" aria-hidden="true" /> Email me
              </a>
            </div>
          </div>

          {/* Geometric composition */}
          <div aria-hidden="true" className="relative col-span-12 h-72 overflow-hidden border-t-4 border-[#161616] sm:h-96 lg:col-span-4 lg:h-auto lg:min-h-[560px] lg:border-t-0">
            <div className="d15-circle absolute left-[12%] top-[8%] size-40 rounded-full bg-[#d0312d] sm:size-52" />
            <div className="d15-square absolute bottom-[14%] right-[10%] size-28 rotate-[8deg] bg-[#1f4e9c] sm:size-36" />
            <div className="d15-quarter absolute bottom-0 left-0 size-32 rounded-tr-full bg-[#f2b705] sm:size-44" />
            <div className="d15-bar absolute right-[6%] top-[46%] h-4 w-3/5 bg-[#161616]" />
          </div>
        </section>

        {/* Stats */}
        <section aria-label="At a glance" className="grid grid-cols-2 border-x-4 border-b-4 border-[#161616] lg:grid-cols-4">
          {portfolioStats.map((s, i) => {
            const c = BLOCKS[i % BLOCKS.length];
            const isInk = i === 3;
            return (
              <div
                key={s.label}
                className={`min-w-0 p-5 sm:p-8 ${isInk ? "bg-[#161616] text-[#f3ecdc]" : `${c.bg} ${c.text}`} ${i % 2 === 0 ? "border-r-4 border-[#161616]" : ""} ${i < 2 ? "border-b-4 border-[#161616] lg:border-b-0" : ""} ${i === 1 ? "lg:border-r-4" : ""}`}
              >
                <p className="font-display text-[clamp(1.75rem,8vw,3rem)] font-extrabold sm:text-6xl">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]">{s.label}</p>
              </div>
            );
          })}
        </section>

        {/* Projects */}
        <section id="work" className="scroll-mt-20 border-x-4 border-b-4 border-[#161616] p-5 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none break-words sm:text-7xl">Selected work</h2>
            <div role="group" aria-label="Filter projects by tag" className="flex flex-wrap gap-2">
              {["All", ...filterTags].map((tag) => {
                const pressed = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setActiveTag(tag)}
                    className={`cursor-pointer border-[3px] border-[#161616] px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${pressed ? "bg-[#161616] text-[#f3ecdc]" : "hover:bg-[#f2b705]"} ${FOCUS}`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length} projects
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project) => {
              const idx = projects.indexOf(project);
              const c = BLOCKS[idx % BLOCKS.length];
              const links = [
                { href: project.href, label: "Live" },
                { href: project.repo, label: "Code" },
                { href: project.frontendRepo, label: "Frontend" },
                { href: project.backendRepo, label: "Backend" },
              ].filter((l): l is { href: string; label: string } => Boolean(l.href));
              return (
                <article key={project.slug} className="d15-reveal flex min-w-0 flex-col border-4 border-[#161616] bg-[#f3ecdc]">
                  <div className={`relative flex h-36 items-end justify-between overflow-hidden border-b-4 border-[#161616] p-4 ${c.bg} ${c.text}`}>
                    <span className="font-display text-6xl font-extrabold leading-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute -right-4 -top-4 size-28 ${idx % 3 === 2 ? "bg-[#161616]" : "bg-[#f3ecdc]/90"} ${SHAPES[idx % SHAPES.length]}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-2xl font-extrabold leading-tight">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed">{project.description}</p>
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {project.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 bg-[#161616]" />
                          <span className="min-w-0">{h}</span>
                        </li>
                      ))}
                    </ul>
                    <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((t) => (
                        <li key={t} className="border-2 border-[#161616] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {links.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${l.label}: ${project.title} (opens in a new tab)`}
                            className={`inline-flex items-center gap-1 border-[3px] border-[#161616] px-3 py-1 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#161616] hover:text-[#f3ecdc] ${FOCUS}`}
                          >
                            {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 border-x-4 border-b-4 border-[#161616]">
          <h2 className="border-b-4 border-[#161616] p-5 font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none break-words sm:p-8 sm:text-7xl">
            Experience
          </h2>
          {experiences.map((exp, i) => {
            const c = BLOCKS[i % BLOCKS.length];
            return (
              <article key={exp.id} className="d15-reveal grid grid-cols-12 border-b-4 border-[#161616] last:border-b-0">
                <div className={`col-span-12 min-w-0 p-5 sm:p-8 md:col-span-4 md:border-r-4 md:border-[#161616] ${c.bg} ${c.text}`}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em]">{exp.period}</p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight">{exp.company}</h3>
                  <p className="mt-1 text-sm font-semibold">{exp.location}</p>
                  {exp.current && (
                    <span className={`mt-4 inline-block border-2 px-2 py-0.5 text-xs font-bold uppercase ${c.chip}`}>Current</span>
                  )}
                </div>
                <div className="col-span-12 min-w-0 p-5 sm:p-8 md:col-span-8">
                  <p className="font-display text-xl font-bold">{exp.role}</p>
                  <p className="mt-2 text-sm leading-relaxed">{exp.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-[#161616]" />
                        <span className="min-w-0">{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider">{exp.stack.join(" / ")}</p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 border-x-4 border-b-4 border-[#161616]">
          <h2 className="border-b-4 border-[#161616] p-5 font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none break-words sm:p-8 sm:text-7xl">
            Toolkit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {skillCategories.map((cat, i) => {
              const c = BLOCKS[i % BLOCKS.length];
              return (
                <div
                  key={cat.title}
                  className={`d15-reveal min-w-0 p-5 sm:p-8 ${c.bg} ${c.text} ${i < 2 ? "border-b-4 border-[#161616] md:border-b-0 md:border-r-4" : ""}`}
                >
                  <span aria-hidden="true" className={`block size-10 bg-current ${SHAPES[i % SHAPES.length]}`} />
                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">{cat.title}</h3>
                  <ul className="mt-5 space-y-2 text-sm font-semibold">
                    {cat.items.map((item) => (
                      <li key={item} className={`border-b-2 pb-2 ${c.chip}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="scroll-mt-20 border-x-4 border-b-4 border-[#161616] p-5 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-none break-words sm:text-7xl">Writing</h2>
            <Link
              href="/blog"
              className={`inline-flex items-center gap-1 border-[3px] border-[#161616] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-[#161616] hover:text-[#f3ecdc] ${FOCUS}`}
            >
              All posts <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          {posts.length === 0 ? (
            <p className="mt-6 text-sm">No posts published yet.</p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {posts.slice(0, 3).map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={`d15-reveal group flex min-w-0 flex-col border-4 border-[#161616] p-5 transition-colors hover:bg-[#f2b705] ${FOCUS}`}
                >
                  <span aria-hidden="true" className={`size-8 ${BLOCKS[i % BLOCKS.length].bg} ${SHAPES[i % SHAPES.length]}`} />
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider">
                    {formatDate(post.date)} · {post.readingMinutes} min read
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold leading-snug">{post.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{post.description}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Footer CTA */}
        <footer className="relative overflow-hidden border-x-4 border-b-4 border-[#161616] bg-[#d0312d] p-6 text-white sm:p-12">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-[#1f4e9c]" />
          <div aria-hidden="true" className="absolute bottom-0 right-24 hidden h-24 w-24 bg-[#f2b705] lg:block" />
          <div className="relative min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.3em]">Let&apos;s build something</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,9vw,6.5rem)] font-extrabold uppercase leading-[0.9]">
              Get in touch
            </h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-block break-all font-display text-xl font-bold underline decoration-4 underline-offset-8 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white sm:text-3xl"
            >
              {siteConfig.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CopyEmailButton
                email={siteConfig.email}
                className="border-[3px] border-white bg-[#161616] px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              />
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex size-12 items-center justify-center border-[3px] border-white transition-colors hover:bg-white hover:text-[#d0312d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex size-12 items-center justify-center border-[3px] border-white transition-colors hover:bg-white hover:text-[#d0312d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
