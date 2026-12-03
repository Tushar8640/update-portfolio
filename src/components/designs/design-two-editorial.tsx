"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Globe,
  Plus,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { allTechStack, experiences, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
  Magnetic,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

export function DesignTwoEditorial({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedSlug, setExpandedSlug] = useState<string>(projects[0]?.slug ?? "");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Masked line reveal for editorial headline
      gsap.from(".d2-mask-line", {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.12,
        ease: "power4.out",
      });

      gsap.from(".d2-fade-up", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.35,
        ease: "power3.out",
      });

      // Reveal editorial sections on scroll
      gsap.utils.toArray<HTMLElement>(".d2-reveal-section").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Scroll-reactive horizontal drift on the editorial ticker
      gsap.to(".d2-scroll-ticker", {
        xPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#f6f4ef] text-[#121212] selection:bg-[#cf2e1d] selection:text-white pb-28 overflow-x-hidden"
    >
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[90] h-[3px] origin-left bg-[#cf2e1d]"
      />

      {/* Editorial Topbar */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f6f4ef]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="size-2.5 rounded-full bg-[#cf2e1d]" />
            <span>{siteConfig.shortName}</span>
            <span className="hidden text-black/60 sm:inline">/ FOLIO &apos;26</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-black/65 md:flex">
            <a href="#works" className="transition-colors hover:text-[#cf2e1d]">
              01 Works
            </a>
            <a href="#career" className="transition-colors hover:text-[#cf2e1d]">
              02 Career
            </a>
            <a href="#capabilities" className="transition-colors hover:text-[#cf2e1d]">
              03 Stack
            </a>
            <a href="#journal" className="transition-colors hover:text-[#cf2e1d]">
              04 Journal
            </a>
          </nav>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden font-mono text-black/60 lg:inline-flex items-center gap-2">
              DHAKA <LiveDhakaClock className="text-black" />
            </span>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="inline-flex items-center gap-1.5 border border-black/20 px-3.5 py-1.5 font-medium uppercase tracking-wider transition-colors hover:border-black hover:bg-black hover:text-[#f6f4ef]"
            >
              <Download className="size-3.5" />
              CV
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* MONUMENTAL EDITORIAL HERO */}
        <section className="border-b border-black/15 pt-14 pb-16 md:pt-24 md:pb-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <div className="d2-fade-up mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-black/60">
                <span className="text-[#cf2e1d] font-bold">●</span>
                <span>Full-Stack JavaScript Engineer · Bangladesh</span>
              </div>

              <h1 className="text-[clamp(3rem,8.8vw,7.5rem)] font-bold leading-[0.94] tracking-[-0.04em] uppercase">
                <span className="block overflow-hidden">
                  <span className="d2-mask-line block">Product-Minded</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="d2-mask-line block">
                    <span
                      style={{ fontFamily: "var(--font-instrument-serif)" }}
                      className="font-normal italic lowercase tracking-normal text-[#cf2e1d] pr-3"
                    >
                      full-stack
                    </span>
                    Engineer
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="d2-mask-line block">&amp; Systems Builder.</span>
                </span>
              </h1>
            </div>

            <div className="d2-fade-up flex flex-col justify-between gap-6 lg:col-span-3 lg:pb-3">
              <p className="text-sm leading-relaxed text-black/70">
                Designing and engineering clean, scalable web platforms with Next.js, TypeScript,
                NestJS, PostgreSQL, and real-time distributed systems.
              </p>

              <Magnetic strength={0.35}>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex size-28 flex-col items-center justify-center rounded-full bg-[#121212] text-center text-xs font-semibold uppercase tracking-widest text-[#f6f4ef] transition-colors duration-300 hover:bg-[#cf2e1d]"
                >
                  <span>Let&apos;s</span>
                  <span className="flex items-center gap-1">
                    Talk
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </section>

        {/* KINETIC TYPOGRAPHY TICKER */}
        <section className="overflow-hidden border-b border-black/15 py-5">
          <div className="d2-scroll-ticker flex w-max items-center gap-8 whitespace-nowrap">
            {[...allTechStack, ...allTechStack].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.22em] text-black/75"
              >
                <span>{item}</span>
                <span className="text-[#cf2e1d]">✦</span>
              </span>
            ))}
          </div>
        </section>

        {/* 01 / SELECTED WORKS (INTERACTIVE EDITORIAL ACCORDION INDEX) */}
        <section id="works" className="d2-reveal-section border-b border-black/15 py-20 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cf2e1d]">
                01 / Selected Works
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
                Case Studies &amp; Builds
              </h2>
            </div>
            <p className="max-w-sm text-xs uppercase tracking-widest text-black/60">
              Click any project row to expand architecture notes, stack, and live links.
            </p>
          </div>

          <div className="divide-y divide-black/15 border-y border-black/15">
            {projects.map((project, index) => {
              const isOpen = expandedSlug === project.slug;
              const num = String(index + 1).padStart(2, "0");

              return (
                <div key={project.slug} className="group">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isOpen ? "" : project.slug)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:bg-black/[0.025] px-2 sm:px-4 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="font-mono text-xs text-black/60">{num}</span>
                      <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-[#cf2e1d] sm:text-3xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden font-mono text-xs uppercase tracking-wider text-black/60 md:inline">
                        {project.tags.slice(0, 3).join(" · ")}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex size-9 items-center justify-center rounded-full border border-black/20 group-hover:border-[#cf2e1d] group-hover:text-[#cf2e1d]"
                      >
                        <Plus className="size-4" />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 bg-black/[0.03] px-4 py-8 sm:px-14 lg:grid-cols-12">
                          <div className="space-y-4 lg:col-span-7">
                            <p className="text-base leading-relaxed text-black/80">
                              {project.description}
                            </p>
                            <ul className="space-y-2 text-sm text-black/70">
                              {project.highlights.map((hl) => (
                                <li key={hl} className="flex items-start gap-2.5">
                                  <ArrowDownRight className="mt-0.5 size-4 shrink-0 text-[#cf2e1d]" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:border-l lg:border-black/10 lg:pl-8">
                            <div>
                              <div className="font-mono text-[11px] uppercase tracking-widest text-black/60 mb-3">
                                Technology Stack
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="border border-black/15 bg-[#f6f4ef] px-2.5 py-1 font-mono text-[11px] text-black/80"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-2">
                              {project.href && (
                                <a
                                  href={project.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 bg-[#121212] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#f6f4ef] transition-colors hover:bg-[#cf2e1d]"
                                >
                                  <Globe className="size-3.5" />
                                  Live Project
                                  <ArrowUpRight className="size-3.5" />
                                </a>
                              )}
                              {project.repo && (
                                <a
                                  href={project.repo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 border border-black/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-black hover:bg-black hover:text-white"
                                >
                                  <GithubIcon className="size-3.5" />
                                  Source Code
                                </a>
                              )}
                              {project.frontendRepo && (
                                <a
                                  href={project.frontendRepo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 border border-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white"
                                >
                                  Frontend Repo
                                </a>
                              )}
                              {project.backendRepo && (
                                <a
                                  href={project.backendRepo}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-2 border border-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-white"
                                >
                                  Backend Repo
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 02 / CAREER ARCHIVE (STICKY EDITORIAL COLUMN) */}
        <section id="career" className="d2-reveal-section border-b border-black/15 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cf2e1d]">
                  02 / Career Archive
                </span>
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                  Professional Experience
                </h2>
                <p className="text-sm leading-relaxed text-black/65">
                  3+ years shipping production web platforms across real-time networking, multi-tenant
                  SaaS, and scalable REST/GraphQL backends.
                </p>
              </div>
            </div>

            <div className="space-y-12 lg:col-span-8">
              {experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="border-t border-black/15 pt-8 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <span className="font-mono text-xs text-[#cf2e1d]">
                        0{idx + 1} · {exp.company.toUpperCase()}
                      </span>
                      <h3 className="mt-1 text-2xl font-bold sm:text-3xl">{exp.role}</h3>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-black/60">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium text-black/65">{exp.location}</p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-black/80">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="mt-2 h-px w-4 shrink-0 bg-[#cf2e1d]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-black/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-black/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / CAPABILITIES & STACK */}
        <section
          id="capabilities"
          className="d2-reveal-section border-b border-black/15 py-20 md:py-28"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cf2e1d]">
            03 / Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            Technical Discipline
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {skillCategories.map((cat, idx) => (
              <div key={cat.title} className="border-t-2 border-black pt-6">
                <div className="font-mono text-xs text-black/60">0{idx + 1}</div>
                <h3 className="mt-2 text-xl font-bold">{cat.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b border-black/10 pb-2 text-sm text-black/75"
                    >
                      <span>{item}</span>
                      <span className="font-mono text-[10px] text-[#cf2e1d]">●</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 / EDITORIAL JOURNAL */}
        <section id="journal" className="d2-reveal-section border-b border-black/15 py-20 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cf2e1d]">
                04 / Journal
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
                Recent Writing
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest hover:text-[#cf2e1d]"
            >
              View All ({posts.length}) <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-black/15">
            {posts.slice(0, 4).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between gap-3 py-6 transition-colors hover:bg-black/[0.02] sm:flex-row sm:items-center px-2"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-bold transition-colors group-hover:text-[#cf2e1d]">
                    {post.title}
                  </h3>
                  {post.description && (
                    <p className="max-w-2xl text-sm text-black/65 line-clamp-1">
                      {post.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-4 shrink-0 font-mono text-xs text-black/60">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readingMinutes} min</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#cf2e1d]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* MONUMENTAL FOOTER */}
        <footer className="py-20 md:py-28">
          <div className="space-y-8">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cf2e1d]">
              Start a Conversation
            </span>

            <a
              href={`mailto:${siteConfig.email}`}
              className="group block text-[clamp(1.75rem,5.4vw,4.8rem)] font-bold leading-tight tracking-tight transition-colors hover:text-[#cf2e1d] break-all"
            >
              {siteConfig.email}
            </a>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-black/15 pt-8">
              <div className="flex flex-wrap items-center gap-4">
                <CopyEmailButton
                  email={siteConfig.email}
                  label="Copy Email Address"
                  className="border border-black px-5 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-black hover:text-[#f6f4ef]"
                />
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-black/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest hover:border-black"
                >
                  <GithubIcon className="size-3.5" /> GitHub
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-black/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest hover:border-black"
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn
                </a>
              </div>

              <span className="font-mono text-xs text-black/60">
                © {new Date().getFullYear()} {siteConfig.shortName} · Dhaka, BD
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
