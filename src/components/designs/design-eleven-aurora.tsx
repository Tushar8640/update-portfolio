"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Clock, Download, Globe, Mail, MapPin, Sparkles } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

/** Deep, saturated pairs so large white monograms keep at least 3:1 contrast. */
const COVERS = [
  "from-[#6d28d9] via-[#7c3aed] to-[#0369a1]",
  "from-[#be185d] via-[#c026d3] to-[#6d28d9]",
  "from-[#047857] via-[#0f766e] to-[#0369a1]",
  "from-[#c2410c] via-[#be185d] to-[#7e22ce]",
  "from-[#4338ca] via-[#6d28d9] to-[#a21caf]",
  "from-[#0f766e] via-[#0369a1] to-[#4338ca]",
  "from-[#b45309] via-[#c2410c] to-[#be123c]",
] as const;

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfaff]";
const CARD =
  "rounded-[28px] border border-[#1e1b2e]/10 bg-white shadow-[0_30px_60px_-30px_rgba(76,29,149,0.25)]";
const MUTED = "text-[#4b4760]";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#writing", label: "Writing" },
] as const;

function monogram(title: string) {
  const name = title.split(/\s[—–-]\s/)[0].trim();
  const words = name.split(/\s+/).filter((w) => /[A-Za-z]/.test(w));
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  const caps = name.match(/[A-Z]/g);
  if (caps && caps.length >= 2) return caps.slice(0, 2).join("");
  return name.slice(0, 2).toUpperCase();
}

function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div {...rise} className="mb-10 space-y-2">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6d28d9]">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
    </motion.div>
  );
}

export function DesignElevenAurora({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d11-hero-line", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });
      gsap.from(".d11-profile", {
        y: 30,
        opacity: 0,
        scale: 0.97,
        duration: 1,
        delay: 0.35,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        className="relative min-h-screen overflow-x-clip bg-[#fbfaff] pb-32 text-[#1e1b2e] selection:bg-[#c4b5fd] selection:text-[#1e1b2e]"
      >
        {/* Aurora mesh */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#c4b5fd] opacity-50 blur-[110px] motion-safe:animate-blob" />
          <div className="absolute right-[-6rem] top-10 h-[380px] w-[380px] rounded-full bg-[#7dd3fc] opacity-40 blur-[110px] motion-safe:animate-blob [animation-delay:2s]" />
          <div className="absolute bottom-0 left-1/4 h-[360px] w-[360px] rounded-full bg-[#fdba74] opacity-30 blur-[120px] motion-safe:animate-blob [animation-delay:4s]" />
          <div className="absolute bottom-[-4rem] right-[20%] h-[340px] w-[340px] rounded-full bg-[#86efac] opacity-30 blur-[120px] motion-safe:animate-blob [animation-delay:6s]" />
        </div>

        {/* Floating pill nav */}
        <header className="sticky top-4 z-50 px-4">
          <nav
            aria-label="Primary"
            className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border border-[#1e1b2e]/10 bg-white/80 px-3 py-2 shadow-[0_12px_40px_-20px_rgba(76,29,149,0.35)] backdrop-blur-xl"
          >
            <a href="#top" className={`rounded-full px-3 py-1.5 font-display text-sm font-bold ${FOCUS}`}>
              {siteConfig.shortName}
            </a>
            <div className="hidden items-center gap-1 sm:flex">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium ${MUTED} transition-colors hover:bg-[#6d28d9]/10 hover:text-[#4c1d95] ${FOCUS}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#6d28d9] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#5b21b6] ${FOCUS}`}
            >
              <Download className="size-4" aria-hidden="true" /> Resume
            </a>
          </nav>
        </header>

        <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {/* Hero */}
          <section className="grid items-center gap-10 pt-16 pb-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0 space-y-6">
              <p className="d11-hero-line inline-flex items-center gap-2 rounded-full border border-[#1e1b2e]/10 bg-white/70 px-4 py-1.5 text-sm font-medium text-[#4c1d95]">
                <Sparkles className="size-4" aria-hidden="true" /> Full-stack JavaScript developer
              </p>
              <h1 className="d11-hero-line font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Hi, I&apos;m {siteConfig.shortName}. I build calm, fast{" "}
                <span className="bg-gradient-to-r from-[#6d28d9] to-[#0369a1] bg-clip-text text-transparent">
                  web products
                </span>
                .
              </h1>
              <p className={`d11-hero-line max-w-xl text-base leading-relaxed sm:text-lg ${MUTED}`}>
                {siteConfig.description}
              </p>
              <div className="d11-hero-line flex flex-wrap gap-3">
                <a
                  href="#work"
                  className={`inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6d28d9]/25 transition-colors hover:bg-[#5b21b6] ${FOCUS}`}
                >
                  See my work <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`inline-flex items-center gap-2 rounded-full border border-[#1e1b2e]/15 bg-white px-6 py-3 text-sm font-semibold transition-colors hover:border-[#6d28d9]/50 ${FOCUS}`}
                >
                  <Mail className="size-4" aria-hidden="true" /> Get in touch
                </a>
              </div>
            </div>

            {/* Profile card */}
            <aside className={`d11-profile min-w-0 p-6 sm:p-8 ${CARD}`} aria-label="Profile">
              <div className="flex items-center gap-3">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full rounded-full bg-[#22c55e] opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-3 rounded-full bg-[#16a34a]" />
                </span>
                <span className="text-sm font-semibold text-[#166534]">Available for full-stack roles</span>
              </div>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4 border-b border-[#1e1b2e]/10 pb-4">
                  <dt className={`inline-flex items-center gap-2 ${MUTED}`}>
                    <MapPin className="size-4" aria-hidden="true" /> Based in
                  </dt>
                  <dd className="font-semibold">Dhaka, Bangladesh</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-[#1e1b2e]/10 pb-4">
                  <dt className={`inline-flex items-center gap-2 ${MUTED}`}>
                    <Clock className="size-4" aria-hidden="true" /> Local time
                  </dt>
                  <dd>
                    <LiveDhakaClock className="font-semibold" />
                  </dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { href: siteConfig.links.github, label: "GitHub", Icon: GithubIcon },
                  { href: siteConfig.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border border-[#1e1b2e]/10 bg-[#f5f3ff] px-4 py-2 text-sm font-medium text-[#4c1d95] transition-colors hover:bg-[#ede9fe] ${FOCUS}`}
                  >
                    <Icon className="size-4" /> {label}
                  </a>
                ))}
              </div>
            </aside>
          </section>

          {/* Stats */}
          <section aria-label="Highlights" className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {portfolioStats.map((s, i) => (
              <motion.div
                key={s.label}
                {...rise}
                transition={{ ...rise.transition, delay: i * 0.06 }}
                className={`p-5 text-center sm:p-6 ${CARD}`}
              >
                <p className="font-display text-3xl font-bold text-[#6d28d9] sm:text-4xl">
                  {s.value}
                  {s.suffix}
                </p>
                <p className={`mt-1 text-sm ${MUTED}`}>{s.label}</p>
              </motion.div>
            ))}
          </section>

          {/* Projects */}
          <section id="work" className="scroll-mt-24 pt-24">
            <SectionHeading eyebrow="Selected work" title="Projects I've shipped" />
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => {
                const sources = [
                  { href: p.repo, label: "Source" },
                  { href: p.frontendRepo, label: "Frontend" },
                  { href: p.backendRepo, label: "Backend" },
                ].filter((s): s is { href: string; label: string } => Boolean(s.href));
                return (
                  <motion.article
                    key={p.slug}
                    {...rise}
                    whileHover={{ y: -6 }}
                    className={`flex min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-[0_40px_80px_-30px_rgba(76,29,149,0.35)] ${CARD}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${COVERS[i % COVERS.length]}`}
                    >
                      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-2xl" />
                      <div className="absolute -bottom-12 -left-6 size-36 rounded-full bg-white/10 blur-xl" />
                      <span className="relative font-display text-6xl font-extrabold tracking-tight text-white">
                        {monogram(p.title)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                      <h3 className="font-display text-xl font-bold leading-snug">{p.title}</h3>
                      <p className={`line-clamp-3 text-sm leading-relaxed ${MUTED}`}>{p.description}</p>
                      <ul className="space-y-1.5 text-sm">
                        {p.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex gap-2">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#6d28d9]" />
                            <span className="min-w-0">{h}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                        {p.tags.slice(0, 6).map((t) => (
                          <li key={t} className="rounded-full bg-[#f5f3ff] px-2.5 py-1 text-xs font-medium text-[#4c1d95]">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-wrap gap-2 pt-2">
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-full bg-[#6d28d9] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#5b21b6] ${FOCUS}`}
                          >
                            <Globe className="size-4" aria-hidden="true" /> Live Demo
                          </a>
                        )}
                        {sources.map((s) => (
                          <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${s.label} code for ${p.title} on GitHub`}
                            className={`inline-flex items-center gap-1.5 rounded-full border border-[#1e1b2e]/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-[#6d28d9]/50 hover:text-[#4c1d95] ${FOCUS}`}
                          >
                            <GithubIcon className="size-4" /> {s.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-24 pt-24">
            <SectionHeading eyebrow="Experience" title="Where I've worked" />
            <div className="grid gap-6 md:grid-cols-3">
              {experiences.map((exp) => (
                <motion.article key={exp.id} {...rise} className={`flex min-w-0 flex-col gap-3 p-6 ${CARD}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f5f3ff] px-3 py-1 text-xs font-semibold text-[#4c1d95]">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-semibold text-[#166534]">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug">{exp.role}</h3>
                  <p className="text-sm font-semibold text-[#6d28d9]">
                    {exp.company} <span className={`font-normal ${MUTED}`}>· {exp.location}</span>
                  </p>
                  <p className={`text-sm leading-relaxed ${MUTED}`}>{exp.summary}</p>
                  <p className={`mt-auto pt-2 text-xs ${MUTED}`}>{exp.stack.slice(0, 5).join(" · ")}</p>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24 pt-24">
            <SectionHeading eyebrow="Toolkit" title="Skills I work with" />
            <div className="grid gap-6 md:grid-cols-3">
              {skillCategories.map((cat) => (
                <motion.div key={cat.title} {...rise} className={`min-w-0 p-6 ${CARD}`}>
                  <h3 className="font-display text-base font-bold">{cat.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#6d28d9]/15 bg-gradient-to-r from-[#f5f3ff] to-[#f0f9ff] px-3 py-1.5 text-sm text-[#2e2a40]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Writing */}
          {posts.length > 0 && (
            <section id="writing" className="scroll-mt-24 pt-24">
              <SectionHeading eyebrow="Writing" title="Latest from the blog" />
              <div className="grid gap-6 md:grid-cols-3">
                {posts.slice(0, 3).map((post) => (
                  <motion.div key={post.slug} {...rise} whileHover={{ y: -4 }} className="min-w-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      className={`group flex h-full flex-col gap-3 p-6 ${CARD} ${FOCUS}`}
                    >
                      <p className={`text-xs font-medium ${MUTED}`}>
                        {formatDate(post.date)} · {post.readingMinutes} min read
                      </p>
                      <h3 className="font-display text-lg font-bold leading-snug group-hover:text-[#6d28d9]">
                        {post.title}
                      </h3>
                      <p className={`line-clamp-3 text-sm leading-relaxed ${MUTED}`}>{post.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-[#6d28d9]">
                        Read article <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* Closing CTA */}
          <motion.section
            {...rise}
            className={`relative mt-24 overflow-hidden p-8 text-center sm:p-14 ${CARD}`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 -top-16 size-64 rounded-full bg-[#c4b5fd]/40 blur-3xl" />
              <div className="absolute -bottom-16 -right-16 size-64 rounded-full bg-[#7dd3fc]/40 blur-3xl" />
            </div>
            <div className="relative space-y-6">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s build something together.
              </h2>
              <p className={`mx-auto max-w-lg text-base ${MUTED}`}>
                Have a product idea or a role in mind? Send a message and I&apos;ll get back to you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`inline-flex max-w-full items-center gap-2 rounded-full bg-[#6d28d9] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5b21b6] ${FOCUS}`}
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{siteConfig.email}</span>
                </a>
                <CopyEmailButton
                  email={siteConfig.email}
                  className={`rounded-full border border-[#1e1b2e]/15 bg-white px-6 py-3 text-sm font-semibold text-[#1e1b2e] hover:border-[#6d28d9]/50 [&_svg.text-emerald-400]:text-[#15803d] ${FOCUS}`}
                />
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </MotionConfig>
  );
}
