"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Download } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  LiveDhakaClock,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

export function DesignSevenZen({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d7-zen-fade", {
        y: 22,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: "power2.out",
      });

      gsap.utils.toArray<HTMLElement>(".d7-section").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#f2efe9] text-[#1c1b18] selection:bg-[#4a6741] selection:text-[#f2efe9] pb-32"
    >
      {/* Calm Hairline Header */}
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-10 text-xs tracking-widest uppercase text-[#5c5850]">
        <span className="font-medium text-[#1c1b18]">{siteConfig.shortName}</span>
        <div className="flex items-center gap-6">
          <a href="#work" className="hover:text-[#4a6741] transition-colors">Work</a>
          <a href="#path" className="hover:text-[#4a6741] transition-colors">Path</a>
          <a href="#notes" className="hover:text-[#4a6741] transition-colors">Notes</a>
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className="inline-flex items-center gap-1 text-[#4a6741] hover:underline"
          >
            <Download className="size-3" /> CV
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        {/* Zen Hero */}
        <section className="py-16 md:py-24 space-y-8 border-b border-[#1c1b18]/10">
          <div className="d7-zen-fade flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#4a6741]">
            <span className="h-px w-8 bg-[#4a6741]" />
            <span>Craft · Clarity · Longevity</span>
          </div>

          <h1
            style={{ fontFamily: "var(--font-instrument-serif)" }}
            className="d7-zen-fade text-5xl leading-[1.08] tracking-tight text-[#1c1b18] sm:text-7xl"
          >
            Quietly engineered software, built with intention and care.
          </h1>

          <p className="d7-zen-fade max-w-xl text-base leading-8 text-[#5c5850]">
            I&apos;m {siteConfig.shortName}, a full-stack JavaScript developer in Bangladesh
            crafting calm, fast, maintainable web applications with Next.js, TypeScript, and
            NestJS.
          </p>

          <div className="d7-zen-fade flex flex-wrap items-center gap-6 pt-2 text-xs uppercase tracking-widest">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 border-b border-[#1c1b18] pb-1 font-medium hover:border-[#4a6741] hover:text-[#4a6741] transition-colors"
            >
              Write an email <ArrowUpRight className="size-3.5" />
            </a>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy address"
              className="text-[#5c5850] hover:text-[#1c1b18]"
            />
            <span className="ml-auto font-mono text-[11px] text-[#66615a]">
              Dhaka · <LiveDhakaClock />
            </span>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="d7-section py-20 border-b border-[#1c1b18]/10 space-y-12">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs uppercase tracking-[0.22em] text-[#4a6741]">I. Selected Work</h2>
            <span className="font-mono text-xs text-[#66615a]">{projects.length} works</span>
          </div>

          <div className="space-y-10">
            {projects.map((p, idx) => (
              <article key={p.slug} className="group space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium text-[#1c1b18] group-hover:text-[#4a6741] transition-colors sm:text-2xl">
                    <span className="mr-3 font-mono text-xs text-[#9c968b]">0{idx + 1}</span>
                    {p.title}
                  </h3>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 text-xs text-[#4a6741] hover:underline"
                    >
                      Visit <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </div>
                <p className="text-sm leading-7 text-[#5c5850] pl-7">{p.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pl-7 font-mono text-[11px] text-[#66615a]">
                  {p.tags.slice(0, 6).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="text-[#1c1b18] underline">
                      source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Career Path */}
        <section id="path" className="d7-section py-20 border-b border-[#1c1b18]/10 space-y-10">
          <h2 className="text-xs uppercase tracking-[0.22em] text-[#4a6741]">II. Experience</h2>

          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.id} className="grid gap-2 sm:grid-cols-12">
                <div className="font-mono text-xs text-[#66615a] sm:col-span-4">{exp.period}</div>
                <div className="space-y-2 sm:col-span-8">
                  <h3 className="text-lg font-medium text-[#1c1b18]">{exp.role}</h3>
                  <p className="text-sm text-[#4a6741]">
                    {exp.company} — {exp.location}
                  </p>
                  <p className="text-sm leading-7 text-[#5c5850]">{exp.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Craft / Tools */}
        <section className="d7-section py-20 border-b border-[#1c1b18]/10 space-y-8">
          <h2 className="text-xs uppercase tracking-[0.22em] text-[#4a6741]">III. Tools &amp; Craft</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="space-y-3">
                <h3 className="text-sm font-medium text-[#1c1b18]">{cat.title}</h3>
                <ul className="space-y-1.5 text-sm text-[#5c5850]">
                  {cat.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Journal */}
        <section id="notes" className="d7-section py-20 space-y-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs uppercase tracking-[0.22em] text-[#4a6741]">IV. Notes</h2>
            <Link href="/blog" className="text-xs text-[#5c5850] hover:text-[#1c1b18]">
              Archive ({posts.length}) →
            </Link>
          </div>
          <div className="space-y-4">
            {posts.slice(0, 4).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex items-baseline justify-between gap-4 border-b border-[#1c1b18]/10 pb-3 hover:text-[#4a6741] transition-colors"
              >
                <span className="text-base">{post.title}</span>
                <span className="shrink-0 font-mono text-xs text-[#66615a]">{post.date}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
