"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Download, Globe } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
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

export function DesignNineNoir({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d9-curtain", {
        y: 50,
        opacity: 0,
        duration: 1.15,
        stagger: 0.14,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#0b0a09] text-[#f5efe6] selection:bg-[#d4af37] selection:text-[#0b0a09] pb-32"
    >
      {/* Subtle Champagne Gold Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-[150px]" />
      </div>

      {/* Luxury Top Bar */}
      <header className="sticky top-0 z-50 border-b border-[#d4af37]/20 bg-[#0b0a09]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 text-xs uppercase tracking-[0.25em]">
          <span className="text-[#d4af37] font-semibold">{siteConfig.shortName}</span>
          <nav className="hidden gap-8 text-[#f5efe6]/65 md:flex">
            <a href="#archive" className="hover:text-[#d4af37] transition-colors">Archive</a>
            <a href="#tenure" className="hover:text-[#d4af37] transition-colors">Tenure</a>
            <a href="#atelier" className="hover:text-[#d4af37] transition-colors">Atelier</a>
          </nav>
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className="inline-flex items-center gap-1.5 border border-[#d4af37]/40 px-3.5 py-1.5 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0a09] transition-colors"
          >
            <Download className="size-3" /> Dossier
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Cinematic Noir Hero */}
        <section className="py-24 md:py-36 text-center space-y-8 border-b border-[#d4af37]/20">
          <div className="d9-curtain text-xs uppercase tracking-[0.35em] text-[#d4af37]">
            Full-Stack Software Engineer · Edition MMXXVI
          </div>

          <h1
            style={{ fontFamily: "var(--font-instrument-serif)" }}
            className="d9-curtain mx-auto max-w-4xl text-5xl leading-[1.02] tracking-tight sm:text-7xl md:text-8xl"
          >
            Crafting <span className="italic text-[#d4af37]">timeless</span> digital architecture
            for the modern web.
          </h1>

          <p className="d9-curtain mx-auto max-w-xl text-sm leading-relaxed text-[#f5efe6]/65 sm:text-base">
            {siteConfig.description}
          </p>

          <div className="d9-curtain flex flex-wrap items-center justify-center gap-4 pt-4">
            <Magnetic>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 bg-[#d4af37] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0a09] hover:bg-[#e5c55a]"
              >
                Inquire <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy Address"
              className="border border-[#d4af37]/40 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#f5efe6] hover:border-[#d4af37]"
            />
          </div>
        </section>

        {/* Illuminated Project Rows */}
        <section id="archive" className="py-24 border-b border-[#d4af37]/20">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">01 / Archive</span>
              <h2
                style={{ fontFamily: "var(--font-instrument-serif)" }}
                className="mt-2 text-4xl sm:text-6xl"
              >
                Selected Works
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[#d4af37]/20 border-y border-[#d4af37]/20">
            {projects.map((p, idx) => (
              <div
                key={p.slug}
                className="group grid gap-6 py-8 transition-colors hover:bg-[#d4af37]/[0.04] px-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="font-mono text-xs text-[#d4af37] sm:col-span-1">0{idx + 1}</div>
                <div className="sm:col-span-5">
                  <h3
                    style={{ fontFamily: "var(--font-instrument-serif)" }}
                    className="text-2xl tracking-wide text-[#f5efe6] group-hover:text-[#d4af37] transition-colors sm:text-3xl"
                  >
                    {p.title}
                  </h3>
                </div>
                <div className="text-xs leading-relaxed text-[#f5efe6]/60 sm:col-span-4">
                  {p.description}
                </div>
                <div className="flex items-center gap-3 sm:col-span-2 sm:justify-end text-xs uppercase tracking-widest">
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#d4af37] hover:underline"
                    >
                      <Globe className="size-3.5" /> View
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#f5efe6]/60 hover:text-white"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tenure */}
        <section id="tenure" className="py-24 border-b border-[#d4af37]/20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">02 / Tenure</span>
          <h2
            style={{ fontFamily: "var(--font-instrument-serif)" }}
            className="mt-2 mb-12 text-4xl sm:text-6xl"
          >
            Career Chapters
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="border border-[#d4af37]/25 bg-[#12100e] p-7 space-y-4"
              >
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#d4af37]">
                  {exp.period}
                </div>
                <h3 className="text-xl font-semibold text-[#f5efe6]">{exp.role}</h3>
                <p className="text-xs uppercase tracking-widest text-[#f5efe6]/55">
                  {exp.company} · {exp.location}
                </p>
                <p className="text-sm leading-relaxed text-[#f5efe6]/70">{exp.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Atelier & Journal */}
        <section id="atelier" className="py-24 grid gap-12 md:grid-cols-2">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">03 / Disciplines</span>
            <div className="mt-6 space-y-6">
              {skillCategories.map((c) => (
                <div key={c.title} className="border-b border-[#d4af37]/15 pb-4">
                  <h3 className="text-sm uppercase tracking-widest text-[#f5efe6]">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#f5efe6]/60">
                    {c.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">04 / Monographs</span>
            <div className="mt-6 space-y-4">
              {posts.slice(0, 4).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="flex items-center justify-between border-b border-[#d4af37]/15 pb-3 text-sm hover:text-[#d4af37] transition-colors"
                >
                  <span>{post.title}</span>
                  <ArrowUpRight className="size-4 shrink-0" />
                </Link>
              ))}
            </div>
            <div className="mt-8 flex gap-4 text-xs uppercase tracking-widest text-[#d4af37]">
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                <GithubIcon className="size-4" /> GitHub
              </a>
              <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
