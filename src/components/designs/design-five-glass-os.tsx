"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Download,
  FolderGit2,
  Globe,
  Mail,
  User,
  Wifi,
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
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

const APPS = [
  { id: "about", label: "About", icon: User, color: "from-sky-400 to-blue-500" },
  { id: "projects", label: "Projects", icon: FolderGit2, color: "from-violet-400 to-purple-500" },
  { id: "experience", label: "Career", icon: Briefcase, color: "from-emerald-400 to-teal-500" },
  { id: "blog", label: "Articles", icon: BookOpen, color: "from-amber-400 to-orange-500" },
  { id: "contact", label: "Contact", icon: Mail, color: "from-rose-400 to-pink-500" },
] as const;

type AppId = (typeof APPS)[number]["id"];

export function DesignFiveGlassOS({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeApp, setActiveApp] = useState<AppId>("about");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d5-window", {
        scale: 0.94,
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden bg-[#0a0f1f] text-white pb-36"
    >
      {/* VisionOS / macOS Aurora Wallpaper */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-sky-500/30 blur-[130px]" />
        <div className="absolute top-1/4 right-0 h-[560px] w-[560px] rounded-full bg-indigo-600/30 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-teal-400/20 blur-[130px]" />
      </div>

      {/* macOS Top Menu Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2 text-xs backdrop-blur-2xl sm:px-6">
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-tight"> {siteConfig.shortName} OS</span>
          <span className="hidden text-white/60 sm:inline">Full-Stack Engineer</span>
          <span className="hidden text-white/65 md:inline">Next.js 16 · NestJS · TypeScript</span>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <Wifi className="size-3.5 text-sky-300" />
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-0.5 hover:bg-white/20"
          >
            <Download className="size-3" /> Resume
          </a>
          <LiveDhakaClock className="text-[11px]" />
        </div>
      </header>

      {/* Spatial Floating Window Stage */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-8 sm:px-6 md:pt-12">
        {/* App Dock Bar (Top-of-stage Spatial Switcher) */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-2xl shadow-2xl">
            {APPS.map((app) => {
              const Icon = app.icon;
              const isActive = activeApp === app.id;
              return (
                <motion.button
                  key={app.id}
                  type="button"
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveApp(app.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="d5-dock-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-br ${app.color} shadow-lg`}
                    />
                  )}
                  <Icon className="relative z-10 size-4" />
                  <span className="relative z-10 hidden sm:inline">{app.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Main Frosted Glass OS Window */}
        <div className="d5-window overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.08] shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          {/* Window Title Bar */}
          <div className="flex items-center justify-between border-b border-white/15 bg-white/[0.05] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#ff5f56]" />
              <span className="size-3 rounded-full bg-[#ffbd2e]" />
              <span className="size-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="rounded-full border border-white/15 bg-black/20 px-4 py-1 font-mono text-[11px] text-white/80">
              ~/portfolio/{activeApp}.app
            </div>
            <span className="text-[11px] text-white/50">VisionUI</span>
          </div>

          {/* Window Content Body */}
          <div className="min-h-[540px] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {activeApp === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/15 px-3.5 py-1 text-xs font-medium text-sky-200">
                      <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                      Software Engineer @ StarConnect
                    </span>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                      {siteConfig.shortName} — Full-Stack JavaScript Architect
                    </h1>
                    <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                      {siteConfig.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {portfolioStats.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-center"
                      >
                        <div className="text-3xl font-bold text-sky-300">
                          {s.value}
                          {s.suffix}
                        </div>
                        <div className="mt-1 text-xs text-white/65">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {skillCategories.map((cat) => (
                      <div
                        key={cat.title}
                        className="rounded-2xl border border-white/15 bg-white/[0.05] p-5"
                      >
                        <h3 className="text-sm font-semibold text-sky-200">{cat.title}</h3>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {cat.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-white/90"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeApp === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 md:grid-cols-2"
                >
                  {projects.map((p) => (
                    <div
                      key={p.slug}
                      className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 transition-colors hover:bg-white/[0.1]"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-white">{p.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-white/70">
                          {p.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.tags.slice(0, 5).map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-sky-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-3 text-xs font-medium">
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sky-300 hover:underline"
                          >
                            <Globe className="size-3.5" /> Live Demo
                          </a>
                        )}
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-white/75 hover:text-white"
                          >
                            <GithubIcon className="size-3.5" /> Source
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeApp === "experience" && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-2xl border border-white/15 bg-white/[0.06] p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold">{exp.role}</h3>
                          <p className="text-sm text-sky-200">
                            {exp.company} · {exp.location}
                          </p>
                        </div>
                        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-1.5 text-sm text-white/75 list-disc pl-5">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeApp === "blog" && (
                <motion.div
                  key="blog"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  {posts.slice(0, 6).map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.12]"
                    >
                      <div>
                        <h3 className="font-semibold text-white">{post.title}</h3>
                        <p className="mt-1 text-xs text-white/60">
                          {post.date} · {post.readingMinutes} min read
                        </p>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-sky-300" />
                    </Link>
                  ))}
                </motion.div>
              )}

              {activeApp === "contact" && (
                <motion.div
                  key="contact"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center py-12 text-center space-y-6"
                >
                  <div className="flex size-16 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-400 to-indigo-500 shadow-xl">
                    <Mail className="size-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold">Let&apos;s Connect</h2>
                  <p className="max-w-md text-sm text-white/70">
                    Open to full-stack engineering roles, architecture consulting, and product
                    collaborations.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
                    >
                      Send Email <ArrowUpRight className="size-4" />
                    </a>
                    <CopyEmailButton
                      email={siteConfig.email}
                      label={siteConfig.email}
                      className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium hover:bg-white/20"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <a
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs"
                    >
                      <GithubIcon className="size-4" /> GitHub
                    </a>
                    <a
                      href={siteConfig.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs"
                    >
                      <LinkedinIcon className="size-4" /> LinkedIn
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
