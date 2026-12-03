"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Globe,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  Magnetic,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

export function DesignEightExecutive({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d8-fade", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white text-slate-900 selection:bg-emerald-500/20 selection:text-emerald-900 pb-32"
    >
      {/* Crisp Architectural Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-slate-900">
            <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-700 text-xs font-bold text-white">
              TI
            </span>
            {siteConfig.shortName}
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#projects" className="hover:text-emerald-600 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-emerald-600 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-emerald-600 transition-colors">Capabilities</a>
            <a href="#articles" className="hover:text-emerald-600 transition-colors">Articles</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              <Download className="size-3.5" /> Resume
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 md:pt-20">
        {/* Stripe / Linear Clean Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-8 sm:p-14">
          <div className="max-w-3xl space-y-6">
            <div className="d8-fade inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <Sparkles className="size-3.5" />
              Software Engineer (Full Stack) · StarConnect
            </div>

            <h1 className="d8-fade text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl leading-[1.08]">
              Engineering scalable web platforms with{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                production precision.
              </span>
            </h1>

            <p className="d8-fade text-base leading-relaxed text-slate-600 sm:text-xl">
              {siteConfig.description}
            </p>

            <div className="d8-fade flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 hover:bg-emerald-800"
                >
                  View Case Studies <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <CopyEmailButton
                email={siteConfig.email}
                label={siteConfig.email}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              />
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <GithubIcon className="size-4" /> GitHub
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="d8-fade mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4">
            {portfolioStats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-slate-950">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Portfolio
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                Production Projects
              </h2>
            </div>
            <Layers className="size-5 text-slate-400" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-950 group-hover:text-emerald-700 transition-colors">
                      {p.title}
                    </h3>
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-emerald-500 hover:text-emerald-600"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">{p.description}</p>
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                    {p.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 border-t border-slate-100 pt-3 text-xs font-semibold">
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                      >
                        <Globe className="size-3.5" /> Live Demo
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-950"
                      >
                        <GithubIcon className="size-3.5" /> Repository
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Career
              </span>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                Professional Experience
              </h2>
            </div>
            <Shield className="size-5 text-slate-400" />
          </div>

          <div className="space-y-5">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-950">{exp.role}</h3>
                    <p className="text-sm font-medium text-emerald-700">
                      {exp.company} · <span className="text-slate-500">{exp.location}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS & ARTICLES */}
        <section id="skills" className="mt-20 grid gap-6 md:grid-cols-3">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-bold text-slate-950">{cat.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="articles" className="mt-20">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold text-slate-950">Engineering Writing</h2>
            <Link href="/blog" className="text-sm font-semibold text-emerald-700 hover:underline">
              All {posts.length} articles →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-2xl border border-slate-200 p-5 hover:border-emerald-300 transition-colors"
              >
                <div className="text-xs text-slate-500">
                  {post.date} · {post.readingMinutes} min
                </div>
                <h3 className="mt-2 font-bold text-slate-900">{post.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
