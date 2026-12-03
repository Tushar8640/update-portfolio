"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
  Magnetic,
  TiltCard3D,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

type TerminalEntry = {
  cmd: string;
  output: string[];
};

const QUICK_COMMANDS = ["whoami", "stack", "projects", "contact", "help"] as const;

export function DesignThreeStudio({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedExpId, setSelectedExpId] = useState(experiences[0].id);
  const [statValues, setStatValues] = useState<number[]>(portfolioStats.map((s) => s.value));
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: "whoami",
      output: [
        "Tusar Imran — Full-Stack JavaScript Developer",
        "Currently: Software Engineer @ StarConnect (Dhaka, BD)",
        "Specialty: Next.js, TypeScript, NestJS, Redis, RabbitMQ, PostgreSQL",
      ],
    },
  ]);

  const activeExp = experiences.find((e) => e.id === selectedExpId) ?? experiences[0];

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    let output: string[];
    if (cmd === "help") {
      output = [
        "Available commands:",
        "  whoami     — Bio & current role",
        "  stack      — Core frontend & backend stack",
        "  projects   — List featured shipped apps",
        "  contact    — Email, GitHub & LinkedIn",
        "  clear      — Clear terminal output",
      ];
    } else if (cmd === "whoami") {
      output = [
        "Tusar Imran — Product-Minded Full-Stack Engineer",
        "Location : Dhaka, Bangladesh (Remote-ready)",
        "Focus    : ~100% Lighthouse UX + scalable Node/NestJS systems",
      ];
    } else if (cmd === "stack") {
      output = [
        "Frontend : Next.js 16, React 19, TypeScript, Tailwind, GSAP, Framer Motion",
        "Backend  : NestJS, Node.js, Express, GraphQL, Socket.IO",
        "Data/Ops : PostgreSQL, Prisma, MongoDB, Redis, RabbitMQ, Elasticsearch",
      ];
    } else if (cmd === "projects") {
      output = projects.slice(0, 5).map((p, i) => `0${i + 1}. ${p.title}`);
    } else if (cmd === "contact") {
      output = [
        `Email    : ${siteConfig.email}`,
        `GitHub   : ${siteConfig.links.github}`,
        `LinkedIn : ${siteConfig.links.linkedin}`,
      ];
    } else {
      output = [`Command not found: "${cmd}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev.slice(-4), { cmd, output }]);
    setInputVal("");
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d3-hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Animate metrics counters on scroll
      portfolioStats.forEach((stat, idx) => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: stat.value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".d3-stats-bar",
            start: "top 85%",
            once: true,
          },
          onStart: () => {
            setStatValues((prev) => {
              const next = [...prev];
              next[idx] = 0;
              return next;
            });
          },
          onUpdate: () => {
            setStatValues((prev) => {
              const next = [...prev];
              next[idx] = Math.round(obj.v);
              return next;
            });
          },
        });
      });

      // Stagger 3D project cards
      gsap.from(".d3-project-card", {
        y: 44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".d3-projects-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#070812] text-slate-100 selection:bg-violet-500/40 selection:text-white pb-28 overflow-x-hidden"
    >
      {/* Dot-matrix + Ambient Neon Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-36 right-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/18 blur-[140px]" />
        <div className="absolute top-1/2 -left-32 h-[460px] w-[460px] rounded-full bg-cyan-500/14 blur-[140px]" />
      </div>

      {/* HUD Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070812]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-mono text-sm font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Terminal className="size-4" />
            </span>
            <span>tusar.dev</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-mono uppercase tracking-wider text-slate-400 md:flex">
            <a href="#projects" className="transition-colors hover:text-cyan-300">
              /projects
            </a>
            <a href="#experience" className="transition-colors hover:text-cyan-300">
              /experience
            </a>
            <a href="#stack" className="transition-colors hover:text-cyan-300">
              /stack
            </a>
            <a href="#blog" className="transition-colors hover:text-cyan-300">
              /blog
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-400 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              BST <LiveDhakaClock className="text-slate-200" />
            </span>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform hover:scale-105"
            >
              <Download className="size-3.5" />
              Resume
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-20">
        {/* SPLIT HERO WITH LIVE INTERACTIVE TERMINAL */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-7 lg:col-span-7">
            <div className="d3-hero-stagger inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 font-mono text-xs text-violet-300">
              <Sparkles className="size-3.5 text-cyan-300" />
              Interactive Full-Stack Engineering Studio
            </div>

            <h1
              style={{ fontFamily: "var(--font-syne)" }}
              className="d3-hero-stagger text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl"
            >
              Crafting{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Next-Gen
              </span>{" "}
              Web Systems &amp; Fluid UIs.
            </h1>

            <p className="d3-hero-stagger max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Hi, I&apos;m <strong className="text-white">{siteConfig.shortName}</strong>. I build
              production-grade Next.js applications, real-time collaborative platforms, and
              resilient NestJS microservices.
            </p>

            <div className="d3-hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                >
                  Inspect Projects
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <CopyEmailButton
                  email={siteConfig.email}
                  label="Copy Email"
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 hover:border-violet-400/50 hover:bg-white/[0.08]"
                />
              </Magnetic>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* LIVE INTERACTIVE TERMINAL */}
          <div className="d3-hero-stagger lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c0e1a]/95 shadow-2xl shadow-violet-950/40 backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-rose-500/80" />
                  <span className="size-2.5 rounded-full bg-amber-400/80" />
                  <span className="size-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">tusar@dhaka: ~</span>
                <span className="font-mono text-[10px] text-cyan-400">zsh</span>
              </div>

              {/* Quick command chips */}
              <div className="flex flex-wrap gap-1.5 border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300 transition-colors hover:bg-cyan-400/20 cursor-pointer"
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>

              {/* Terminal output */}
              <div className="h-64 space-y-3 overflow-y-auto p-4 font-mono text-xs">
                {history.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span>➜</span>
                      <span className="text-cyan-300">~</span>
                      <span className="text-white">{entry.cmd}</span>
                    </div>
                    <div className="space-y-0.5 pl-4 text-slate-300">
                      {entry.output.map((line, i) => (
                        <div key={i} className="leading-relaxed">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(inputVal);
                }}
                className="flex items-center gap-2 border-t border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs"
              >
                <span className="text-emerald-400">➜</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder='Type "help", "stack", "projects"...'
                  className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Run command"
                  className="rounded-md bg-white/10 p-1.5 text-cyan-300 hover:bg-white/20 cursor-pointer"
                >
                  <Send className="size-3" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* GSAP ANIMATED IMPACT METRICS BAR */}
        <section className="d3-stats-bar mt-20 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md md:grid-cols-4">
          {portfolioStats.map((stat, idx) => (
            <div key={stat.label} className="text-center md:border-r md:border-white/10 md:last:border-r-0">
              <div
                style={{ fontFamily: "var(--font-syne)" }}
                className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl"
              >
                {statValues[idx]}
                {stat.suffix}
              </div>
              <div className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* 3D PERSPECTIVE TILT PROJECTS GRID */}
        <section id="projects" className="mt-24 md:mt-32">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                <Layers className="size-3.5" />
                Spatial Showcase
              </span>
              <h2
                style={{ fontFamily: "var(--font-syne)" }}
                className="mt-2 text-3xl font-bold text-white sm:text-4xl"
              >
                3D Interactive Project Deck
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400">
              Hover cards for 3D spring tilt &amp; specular lighting
            </p>
          </div>

          <div className="d3-projects-grid grid gap-6 md:grid-cols-2 [perspective:1200px]">
            {projects.map((project, idx) => (
              <div key={project.slug} className="d3-project-card">
                <TiltCard3D className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-violet-400">
                          PROJECT // 0{idx + 1}
                        </span>
                        {project.href && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-slate-950"
                          >
                            Live <ArrowUpRight className="size-3" />
                          </a>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-300/80">
                        {project.highlights.slice(0, 2).map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-3.5 font-mono text-xs">
                        {project.href && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-cyan-300 hover:underline"
                          >
                            <Globe className="size-3.5" /> Demo
                          </a>
                        )}
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
                          >
                            <GithubIcon className="size-3.5" /> Repo
                          </a>
                        )}
                        {project.frontendRepo && (
                          <a
                            href={project.frontendRepo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
                          >
                            <ExternalLink className="size-3.5" /> FE
                          </a>
                        )}
                        {project.backendRepo && (
                          <a
                            href={project.backendRepo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
                          >
                            <ExternalLink className="size-3.5" /> BE
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE EXPERIENCE TABS (FRAMER MOTION LAYOUTID) */}
        <section id="experience" className="mt-24 md:mt-32">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
              <Cpu className="size-3.5" />
              Work History
            </span>
            <h2
              style={{ fontFamily: "var(--font-syne)" }}
              className="mt-2 text-3xl font-bold text-white sm:text-4xl"
            >
              Engineering Experience
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Tab selector */}
            <div className="flex flex-row gap-2 overflow-x-auto lg:col-span-4 lg:flex-col">
              {experiences.map((exp) => {
                const isSelected = exp.id === activeExp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedExpId(exp.id)}
                    className={`relative flex shrink-0 flex-col rounded-2xl border px-5 py-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-cyan-400/40 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="d3-exp-active-bg"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-cyan-500/15"
                      />
                    )}
                    <span className="relative z-10 text-base font-bold">{exp.company}</span>
                    <span className="relative z-10 mt-0.5 font-mono text-xs opacity-75">
                      {exp.period}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Experience Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-white/10 bg-[#0e101c]/90 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{activeExp.role}</h3>
                      <p className="mt-1 font-mono text-xs text-cyan-300">
                        {activeExp.company} · {activeExp.location}
                      </p>
                    </div>
                    <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-200">
                      {activeExp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{activeExp.summary}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
                    {activeExp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeExp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* TECH STACK MATRIX */}
        <section id="stack" className="mt-24 md:mt-32">
          <h2
            style={{ fontFamily: "var(--font-syne)" }}
            className="mb-8 text-3xl font-bold text-white sm:text-4xl"
          >
            Stack Architecture
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
              >
                <h3 className="font-mono text-sm font-semibold text-cyan-300">{cat.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BLOG POSTS */}
        <section id="blog" className="mt-24 md:mt-32">
          <div className="mb-8 flex items-end justify-between">
            <h2
              style={{ fontFamily: "var(--font-syne)" }}
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Latest Technical Writing
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 hover:underline"
            >
              /blog ({posts.length}) <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="font-mono text-[11px] text-slate-400">
                  {post.date} · {post.readingMinutes} min
                </div>
                <h3 className="mt-2 text-base font-bold text-white group-hover:text-cyan-300">
                  {post.title}
                </h3>
                {post.description && (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {post.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* FOOTER CTA */}
        <footer className="mt-24 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-[#0e101c] to-cyan-500/10 p-8 text-center sm:p-14">
          <h2
            style={{ fontFamily: "var(--font-syne)" }}
            className="text-3xl font-extrabold text-white sm:text-5xl"
          >
            Ready to Ship Together?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-400 sm:text-base">
            Available for full-stack roles, system architecture consulting, and ambitious web
            products.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/20"
              >
                Email {siteConfig.shortName}
                <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
            <CopyEmailButton
              email={siteConfig.email}
              label={siteConfig.email}
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-mono text-xs text-slate-200 hover:bg-white/10"
            />
          </div>
        </footer>
      </main>
    </div>
  );
}
