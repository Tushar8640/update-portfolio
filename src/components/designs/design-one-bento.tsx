"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { allTechStack, experiences } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  GlowBentoCard,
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

const CATEGORIES = ["All", "Next.js", "GraphQL", "Real-Time", "Full-Stack", "Mobile"] as const;

export function DesignOneBento({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lighthouseCount, setLighthouseCount] = useState(100);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => {
      const joined = `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
      if (activeCategory === "Next.js") return joined.includes("next.js");
      if (activeCategory === "GraphQL") return joined.includes("graphql");
      if (activeCategory === "Real-Time")
        return joined.includes("socket.io") || joined.includes("real-time") || joined.includes("rabbitmq");
      if (activeCategory === "Mobile") return joined.includes("react native") || joined.includes("pwa");
      return true;
    });
  }, [activeCategory, projects]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Hero kinetic entrance
      gsap.from(".d1-hero-word", {
        y: 60,
        opacity: 0,
        rotateX: -35,
        duration: 0.9,
        stagger: 0.08,
        ease: "power4.out",
      });

      gsap.from(".d1-hero-fade", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.35,
        ease: "power3.out",
      });

      // Bento Grid stagger on scroll
      gsap.from(".d1-bento-item", {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".d1-bento-grid",
          start: "top 82%",
          once: true,
        },
      });

      // Animated Lighthouse counter
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 100,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".d1-bento-grid",
          start: "top 80%",
          once: true,
        },
        onStart: () => setLighthouseCount(0),
        onUpdate: () => setLighthouseCount(Math.round(counter.val)),
      });

      // Scroll-drawn Experience timeline beam
      gsap.fromTo(
        ".d1-timeline-beam",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".d1-timeline-wrap",
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      // Experience cards reveal
      gsap.from(".d1-exp-card", {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".d1-timeline-wrap",
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#06070a] text-zinc-100 selection:bg-cyan-400/30 selection:text-cyan-100 pb-28 overflow-x-hidden"
    >
      {/* Ambient Radial Mesh Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-500/12 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Floating Glass Pill Header */}
      <header className="sticky top-4 z-50 mx-auto max-w-4xl px-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-zinc-950/75 px-4 py-2.5 backdrop-blur-xl shadow-2xl shadow-black/50">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 font-bold text-zinc-950">
              T
            </span>
            <span>{siteConfig.shortName}</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#bento" className="transition-colors hover:text-white">
              Overview
            </a>
            <a href="#experience" className="transition-colors hover:text-white">
              Experience
            </a>
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#writing" className="transition-colors hover:text-white">
              Writing
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 sm:inline-flex"
            >
              <Download className="size-3.5" />
              Resume
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-transform hover:scale-105"
            >
              Hire Me
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-24">
        {/* HERO SECTION */}
        <section className="max-w-4xl space-y-8">
          <div className="d1-hero-fade inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Available for Senior Full-Stack &amp; Product Engineering Roles
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight leading-[1.06] sm:text-6xl md:text-7xl lg:text-[5rem] [perspective:800px]">
            {["Building", "fast,", "resilient"].map((word) => (
              <span key={word} className="d1-hero-word mr-3 inline-block text-white">
                {word}
              </span>
            ))}
            <br className="hidden sm:block" />
            <span className="d1-hero-word mr-3 inline-block bg-gradient-to-r from-cyan-300 via-emerald-300 to-indigo-300 bg-clip-text text-transparent">
              full-stack
            </span>
            <span className="d1-hero-word inline-block text-white">web products.</span>
          </h1>

          <p className="d1-hero-fade max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-xl">
            I&apos;m <strong className="text-zinc-100 font-semibold">{siteConfig.shortName}</strong> — a
            product-minded Full-Stack JavaScript Engineer crafting high-performance Next.js interfaces
            and event-driven NestJS microservices with 100% Lighthouse precision.
          </p>

          <div className="d1-hero-fade flex flex-wrap items-center gap-3 pt-2">
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition-colors hover:bg-cyan-300"
              >
                Explore Selected Work
                <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <CopyEmailButton
                email={siteConfig.email}
                label={siteConfig.email}
                className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/[0.08]"
              />
            </Magnetic>
          </div>
        </section>

        {/* BENTO SNAPSHOT GRID */}
        <section id="bento" className="mt-20 md:mt-28">
          <div className="d1-bento-grid grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Large Card: Current Role */}
            <GlowBentoCard className="d1-bento-item p-6 md:col-span-7">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    <Briefcase className="size-3.5" />
                    Currently Engineering At
                  </span>
                  <span className="font-mono text-xs text-zinc-400">2025 — PRESENT</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Software Engineer @ StarConnect
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    Shipping real-time chat, video calls, webinars, and distributed NestJS
                    microservices powered by Redis, RabbitMQ, and Elasticsearch.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "NestJS", "Redis", "RabbitMQ", "Socket.IO"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlowBentoCard>

            {/* Metric Card: Lighthouse 100% */}
            <GlowBentoCard
              glowColor="rgba(52, 211, 153, 0.2)"
              className="d1-bento-item p-6 md:col-span-5"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    Performance Obsessed
                  </span>
                  <Zap className="size-5 text-emerald-400" />
                </div>
                <div className="my-4">
                  <div className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text font-mono text-6xl font-black tracking-tighter text-transparent sm:text-7xl">
                    {lighthouseCount}%
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">
                    Lighthouse performance achieved in production at StarConnect through SSR, code
                    splitting &amp; caching optimization.
                  </p>
                </div>
              </div>
            </GlowBentoCard>

            {/* Location & Live Clock */}
            <GlowBentoCard className="d1-bento-item p-6 md:col-span-4">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <MapPin className="size-4 text-cyan-400" />
                  Dhaka, Bangladesh (UTC+6)
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-zinc-400">Local Time</div>
                  <LiveDhakaClock className="mt-1 block text-2xl font-bold text-white sm:text-3xl" />
                </div>
                <p className="text-xs text-zinc-400">
                  Remote-ready &amp; experienced collaborating with distributed teams worldwide.
                </p>
              </div>
            </GlowBentoCard>

            {/* Tech Stack Marquee Tile */}
            <GlowBentoCard className="d1-bento-item p-6 md:col-span-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Core Arsenal
                </span>
                <Code2 className="size-4 text-cyan-400" />
              </div>
              <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                <div className="flex w-max animate-marquee gap-2.5">
                  {[...allTechStack, ...allTechStack].map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-xs text-zinc-400">
                End-to-end TypeScript — from pixel-crisp UIs to distributed backends.
              </p>
            </GlowBentoCard>

            {/* Social Quick-Launch */}
            <GlowBentoCard
              glowColor="rgba(129, 140, 248, 0.2)"
              className="d1-bento-item p-6 md:col-span-3"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Connect
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-xs font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.08]"
                  >
                    <GithubIcon className="size-5" />
                    GitHub
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-xs font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.08]"
                  >
                    <LinkedinIcon className="size-5" />
                    LinkedIn
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Tusar-Imran-Full-stack-developer.pdf"
                    className="col-span-2 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] py-2.5 text-xs font-medium text-zinc-200 transition-all hover:border-emerald-400/40 hover:bg-emerald-400/10"
                  >
                    <Download className="size-4 text-emerald-400" />
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            </GlowBentoCard>
          </div>
        </section>

        {/* EXPERIENCE TIMELINE (GSAP SCRUBBED BEAM) */}
        <section id="experience" className="mt-28 md:mt-36">
          <div className="mb-12 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Career Trajectory
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Where I&apos;ve Built &amp; Scaled
            </h2>
          </div>

          <div className="d1-timeline-wrap relative pl-7 sm:pl-10">
            {/* Background track */}
            <div className="absolute left-2 top-2 bottom-2 w-px bg-white/10 sm:left-3" />
            {/* GSAP Scroll-scrubbed glowing beam */}
            <div className="d1-timeline-beam absolute left-2 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-cyan-400 via-emerald-400 to-indigo-400 sm:left-3" />

            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="d1-exp-card relative">
                  <span className="absolute -left-[25px] top-6 flex size-3.5 items-center justify-center rounded-full border border-cyan-400 bg-[#06070a] sm:-left-[33px]">
                    <span className="size-1.5 rounded-full bg-cyan-400" />
                  </span>

                  <GlowBentoCard className="p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">{exp.role}</h3>
                        <p className="mt-1 text-sm font-medium text-cyan-300">
                          {exp.company} · <span className="text-zinc-400">{exp.location}</span>
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlowBentoCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FILTERABLE PROJECTS SHOWCASE (FRAMER MOTION LAYOUTID) */}
        <section id="projects" className="mt-28 md:mt-36">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Selected Work
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            {/* Animated Category Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isActive ? "text-zinc-950" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="d1-project-tab"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-300 to-emerald-300"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={index === 0 && activeCategory === "All" ? "md:col-span-2" : ""}
                >
                  <GlowBentoCard className="h-full p-6 sm:p-7">
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300 sm:text-2xl">
                            {project.title}
                          </h3>
                          {project.href && (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${project.title}`}
                              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all group-hover:border-cyan-400/50 group-hover:bg-cyan-400 group-hover:text-zinc-950"
                            >
                              <ArrowUpRight className="size-4" />
                            </a>
                          )}
                        </div>

                        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                          {project.description}
                        </p>

                        <ul className="space-y-1.5 text-xs text-zinc-400">
                          {project.highlights.slice(0, 3).map((hl) => (
                            <li key={hl} className="flex items-start gap-2">
                              <Sparkles className="mt-0.5 size-3 shrink-0 text-cyan-400/80" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 6).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs font-medium">
                          {project.href && (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200"
                            >
                              <Globe className="size-3.5" />
                              Live Demo
                            </a>
                          )}
                          {project.repo && (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"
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
                              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"
                            >
                              <ExternalLink className="size-3.5" />
                              Frontend
                            </a>
                          )}
                          {project.backendRepo && (
                            <a
                              href={project.backendRepo}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"
                            >
                              <ExternalLink className="size-3.5" />
                              Backend
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlowBentoCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* WRITING / BLOG SECTION */}
        <section id="writing" className="mt-28 md:mt-36">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                Engineering Notes
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Latest Articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200"
            >
              All Articles <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full">
                <GlowBentoCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                        <span>{post.date}</span>
                        <span>{post.readingMinutes} min read</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                        {post.title}
                      </h3>
                      {post.description && (
                        <p className="mt-2 line-clamp-3 text-sm text-zinc-400">
                          {post.description}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300">
                      Read Article <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </GlowBentoCard>
              </Link>
            ))}
          </div>
        </section>

        {/* RECRUITER-READY CTA FOOTER */}
        <footer className="mt-28 md:mt-36">
          <GlowBentoCard
            glowColor="rgba(34, 211, 238, 0.22)"
            className="p-8 text-center sm:p-14"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-zinc-300">
              <Mail className="size-3.5 text-cyan-400" />
              Let&apos;s build something remarkable
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Have a product or engineering role in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
              I&apos;m open to full-stack roles, technical collaborations, and freelance product
              builds. Let&apos;s talk.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-8 py-3.5 text-sm font-semibold text-zinc-950"
                >
                  Send an Email
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <CopyEmailButton
                email={siteConfig.email}
                label="Copy Email"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-zinc-200 hover:bg-white/10"
              />
            </div>
          </GlowBentoCard>
        </footer>
      </main>
    </div>
  );
}
