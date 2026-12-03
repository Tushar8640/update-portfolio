"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Download,
  Globe,
  Radar,
  ShieldCheck,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { allTechStack, experiences, portfolioStats } from "@/lib/portfolio-data";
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

export function DesignSixCyberpunk({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project>(projects[0]);
  const inspectorRef = useRef<HTMLDivElement>(null);

  const selectProject = (p: Project) => {
    setActiveProject(p);
    // On narrow screens the inspector sits below the list: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() =>
        inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
    }
  };

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d6-hud-in", {
        x: -30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#040409] text-zinc-100 selection:bg-[#ff007a] selection:text-white pb-32 overflow-x-hidden font-mono"
    >
      {/* Cyber Neon Grid Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,245,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,0,122,0.18) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-[#ff007a]/15 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-[460px] w-[460px] rounded-full bg-[#00f5ff]/15 blur-[140px]" />
      </div>

      {/* Tactical HUD Header */}
      <header className="sticky top-0 z-50 border-b border-[#00f5ff]/30 bg-[#040409]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 text-xs">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#00f5ff] bg-[#00f5ff]/10 px-2.5 py-1 text-[#00f5ff]">
              <Radar className="size-3.5 animate-spin" />
              SYS::TUSAR_IMRAN
            </span>
            <span className="hidden text-[#b4ff39] sm:inline">[STATUS: ONLINE]</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-zinc-400 md:inline">
              DHAKA_UTC+6 // <LiveDhakaClock className="text-[#00f5ff]" />
            </span>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="inline-flex items-center gap-1.5 border border-[#ff007a] bg-[#ff007a]/15 px-3 py-1 text-[#ff007a] hover:bg-[#ff007a] hover:text-white transition-colors"
            >
              <Download className="size-3.5" />
              GET_CV.PDF
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-20">
        {/* HERO HUD */}
        <section className="relative border border-[#00f5ff]/30 bg-black/60 p-6 sm:p-10 backdrop-blur-md">
          {/* HUD Corner Brackets */}
          <span className="pointer-events-none absolute -top-px -left-px size-5 border-t-2 border-l-2 border-[#00f5ff]" />
          <span className="pointer-events-none absolute -top-px -right-px size-5 border-t-2 border-r-2 border-[#ff007a]" />
          <span className="pointer-events-none absolute -bottom-px -left-px size-5 border-b-2 border-l-2 border-[#ff007a]" />
          <span className="pointer-events-none absolute -bottom-px -right-px size-5 border-b-2 border-r-2 border-[#00f5ff]" />

          <div className="d6-hud-in flex items-center gap-2 text-xs text-[#b4ff39]">
            <Activity className="size-4" />
            <span>FULL_STACK_ENGINEER // NEXT.JS + NESTJS + DISTRIBUTED_SYSTEMS</span>
          </div>

          <h1
            style={{ fontFamily: "var(--font-syne)" }}
            className="d6-hud-in mt-4 text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="text-white">TUSAR </span>
            <span className="bg-gradient-to-r from-[#00f5ff] via-[#ff007a] to-[#b4ff39] bg-clip-text text-transparent">
              IMRAN
            </span>
          </h1>

          <p className="d6-hud-in mt-5 max-w-2xl font-sans text-sm leading-relaxed text-zinc-300 sm:text-base">
            {siteConfig.description}
          </p>

          <div className="d6-hud-in mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 bg-[#00f5ff] px-6 py-3 text-xs font-bold uppercase text-black transition-transform hover:scale-105"
            >
              INITIATE_CONTACT <ArrowUpRight className="size-4" />
            </a>
            <CopyEmailButton
              email={siteConfig.email}
              label="COPY_EMAIL"
              className="border border-[#ff007a] bg-[#ff007a]/10 px-5 py-3 text-xs font-bold uppercase text-[#ff007a] hover:bg-[#ff007a] hover:text-white"
            />
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-xs hover:border-[#00f5ff] hover:text-[#00f5ff]"
            >
              <GithubIcon className="size-4" /> GITHUB
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-xs hover:border-[#00f5ff] hover:text-[#00f5ff]"
            >
              <LinkedinIcon className="size-4" /> LINKEDIN
            </a>
          </div>

          {/* Telemetry Stats */}
          <div className="d6-hud-in mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
            {portfolioStats.map((s) => (
              <div key={s.label} className="border border-white/10 bg-white/[0.02] p-3">
                <div className="text-2xl font-bold text-[#00f5ff]">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="text-[10px] uppercase text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE PROJECT SCANNER */}
        <section className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-2 lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 text-xs text-[#ff007a]">
              <Cpu className="size-4" />
              SELECT_MODULE_TO_SCAN ({projects.length})
            </div>
            {projects.map((p, idx) => {
              const isSelected = activeProject.slug === p.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => selectProject(p)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center justify-between border px-4 py-3 text-left text-xs transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#00f5ff] bg-[#00f5ff]/15 text-white shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                      : "border-white/10 bg-black/50 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="truncate pr-2">
                    <span className="mr-2 text-[#ff007a]">0{idx + 1}</span>
                    {p.title}
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0" />
                </button>
              );
            })}
          </div>

          <motion.div
            ref={inspectorRef}
            key={activeProject.slug}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative min-w-0 scroll-mt-24 border border-[#ff007a]/40 bg-black/70 p-5 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center justify-between text-[11px] text-[#b4ff39]">
              <span>MODULE_INSPECTOR // ACTIVE</span>
              <ShieldCheck className="size-4" />
            </div>
            <h2 className="mt-3 font-sans text-2xl font-bold text-white sm:text-3xl">
              {activeProject.title}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-zinc-300">
              {activeProject.description}
            </p>
            <ul className="mt-5 space-y-2 font-sans text-xs text-zinc-400">
              {activeProject.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-[#00f5ff]">&gt;</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {activeProject.tags.map((t) => (
                <span
                  key={t}
                  className="border border-[#00f5ff]/30 bg-[#00f5ff]/5 px-2 py-0.5 text-[10px] text-[#00f5ff]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4 text-xs">
              {activeProject.href && (
                <a
                  href={activeProject.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#ff007a] px-4 py-2 font-bold text-black"
                >
                  <Globe className="size-3.5" /> LAUNCH_LIVE
                </a>
              )}
              {activeProject.repo && (
                <a
                  href={activeProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#00f5ff] px-4 py-2 text-[#00f5ff]"
                >
                  <GithubIcon className="size-3.5" /> VIEW_SOURCE
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE LOGS */}
        <section className="mt-16 space-y-4">
          <div className="text-xs text-[#00f5ff]">{"// CAREER_LOGS"}</div>
          <div className="grid gap-4 md:grid-cols-3">
            {experiences.map((exp) => (
              <div key={exp.id} className="border border-white/15 bg-black/60 p-5">
                <div className="text-[11px] text-[#b4ff39]">{exp.period}</div>
                <h3 className="mt-1 font-sans text-lg font-bold text-white">{exp.role}</h3>
                <p className="text-xs text-[#ff007a]">{exp.company}</p>
                <p className="mt-3 font-sans text-xs leading-relaxed text-zinc-400">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* TECH & BLOG */}
        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="border border-white/15 bg-black/60 p-6">
            <div className="text-xs text-[#ff007a] mb-4">{"// TECH_MATRIX"}</div>
            <div className="flex flex-wrap gap-2">
              {allTechStack.map((t) => (
                <span key={t} className="border border-white/15 px-2.5 py-1 text-[11px] text-zinc-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="border border-white/15 bg-black/60 p-6">
            <div className="text-xs text-[#00f5ff] mb-4">{"// LATEST_TRANSMISSIONS"}</div>
            <div className="space-y-3">
              {posts.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block border-b border-white/10 pb-2.5 text-xs hover:text-[#00f5ff]"
                >
                  <div className="font-sans text-sm font-semibold text-white">{post.title}</div>
                  <div className="mt-0.5 text-[10px] text-zinc-400">{post.date}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
