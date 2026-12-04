"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  focusRing,
  formatIndexDate,
  sectionTitle,
  textLink,
} from "@/lib/design-tokens";
import {
  CopyEmailButton,
  LiveDhakaClock,
  PageReveal,
} from "@/components/motion-primitives";

export function LayoutThreeSheet({
  projects,
  posts,
}: {
  projects: Project[];
  posts: BlogPostMeta[];
}) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const role = siteConfig.name.split(" — ")[1] ?? siteConfig.description;
  const latestPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#eae8e4] px-3 py-8 pb-28 text-[#171717] sm:px-6 sm:py-12">
      {/* Physical Paper CV Sheet */}
      <article className="mx-auto max-w-4xl rounded-sm border border-[#d6d3d1] bg-white px-6 py-8 shadow-[0_2px_6px_rgba(23,23,23,0.04),0_24px_60px_-28px_rgba(23,23,23,0.18)] sm:px-12 sm:py-12">
        <PageReveal className="space-y-10">
          {/* CV Masthead */}
          <header
            data-reveal
            className="flex flex-col gap-5 border-b-2 border-[#171717] pb-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2410c]">
                Curriculum Vitae
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[#171717]">
                {siteConfig.shortName}
              </h1>
              <p className="mt-1 text-sm text-[#57534e]">{role}</p>
            </div>
            <div className="space-y-1 text-left font-mono text-xs text-[#57534e] sm:text-right">
              <p>
                Dhaka, Bangladesh · <LiveDhakaClock />
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className={textLink}>
                  {siteConfig.email}
                </a>
              </p>
              <p className="flex flex-wrap gap-x-3 sm:justify-end">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className={textLink}
                >
                  GitHub
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={textLink}
                >
                  LinkedIn
                </a>
                <a
                  href="/resume.pdf"
                  download="Tusar-Imran-Full-stack-developer.pdf"
                  className={`text-[#c2410c] ${textLink}`}
                >
                  PDF ↓
                </a>
              </p>
            </div>
          </header>

          {/* Summary */}
          <section data-reveal className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <h2 className={`${sectionTitle} pt-0.5`}>Summary</h2>
            <p className="text-sm leading-relaxed text-[#292524]">
              {siteConfig.description} Focused on production performance (~100%
              Lighthouse), real-time architectures, and clean TypeScript codebases.
            </p>
          </section>

          <hr className="border-[#e7e5e4]" />

          {/* Experience */}
          <section data-reveal className="grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <h2 className={`${sectionTitle} pt-0.5`}>Experience</h2>
            <div className="space-y-7">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-[#171717]">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-[#57534e]">
                        {exp.company} — {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#57534e]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#44403c]">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-[#e7e5e4]" />

          {/* Selected Projects with Hover Popover Thumbnail */}
          <section data-reveal className="grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <div>
              <h2 className={`${sectionTitle} pt-0.5`}>Selected Work</h2>
              <p className="mt-1 font-mono text-[11px] text-[#78716c]">
                Hover any entry for UI preview
              </p>
            </div>
            <div className="divide-y divide-[#e7e5e4] border-y border-[#e7e5e4]">
              {projects.map((p, idx) => {
                const isHovered = hoveredSlug === p.slug;
                return (
                  <div
                    key={p.slug}
                    onMouseEnter={() => setHoveredSlug(p.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    className="relative py-3.5 transition-colors"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] tabular-nums text-[#c2410c]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-sm font-medium text-[#171717]">
                          {p.title}
                        </h3>
                      </div>
                      <div className="flex shrink-0 gap-3 font-mono text-xs">
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-0.5 ${textLink}`}
                          >
                            Live
                            <ArrowUpRight className="size-3" aria-hidden="true" />
                          </a>
                        )}
                        {(p.repo ?? p.frontendRepo) && (
                          <a
                            href={p.repo ?? p.frontendRepo}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-0.5 text-[#57534e] ${textLink}`}
                          >
                            Code
                            <ArrowUpRight className="size-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 pl-6 text-xs leading-relaxed text-[#57534e]">
                      {p.description}
                    </p>
                    <p className="mt-1.5 pl-6 font-mono text-[11px] text-[#78716c]">
                      {p.tags.slice(0, 5).join(" · ")}
                    </p>

                    {/* Anchored Hover Thumbnail Popover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="pointer-events-none absolute right-0 -top-4 z-30 hidden w-64 -translate-y-full overflow-hidden rounded-md border border-[#d6d3d1] bg-white shadow-xl md:block"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image}
                            alt=""
                            className="aspect-[16/10] w-full bg-[#f5f5f4] object-cover"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          <hr className="border-[#e7e5e4]" />

          {/* Skills 3-Column Sheet Grid */}
          <section data-reveal className="grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <h2 className={`${sectionTitle} pt-0.5`}>Capabilities</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {skillCategories.map((c) => (
                <div key={c.title} className="space-y-1.5">
                  <h3 className="font-mono text-xs font-medium text-[#171717]">
                    {c.title}
                  </h3>
                  <ul className="space-y-0.5 text-xs text-[#57534e]">
                    {c.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-[#e7e5e4]" />

          {/* Writing */}
          {latestPosts.length > 0 && (
            <section data-reveal className="grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <div>
                <h2 className={`${sectionTitle} pt-0.5`}>Writing</h2>
                <Link
                  href="/blog"
                  className={`mt-1 inline-block font-mono text-[11px] text-[#57534e] ${textLink}`}
                >
                  View all →
                </Link>
              </div>
              <ul className="space-y-2.5 text-sm">
                {latestPosts.map((post) => (
                  <li
                    key={post.slug}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <Link href={`/blog/${post.slug}`} className={textLink}>
                      {post.title}
                    </Link>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#57534e]">
                      {formatIndexDate(post.date)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Sheet Colophon */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e5e4] pt-6 font-mono text-xs text-[#57534e]">
            <span>{siteConfig.shortName} · Dhaka, Bangladesh</span>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy email"
              className={`rounded border border-[#e7e5e4] bg-[#fafaf9] px-2.5 py-1 text-xs text-[#171717] hover:bg-[#f5f5f4] ${focusRing}`}
            />
          </footer>
        </PageReveal>
      </article>
    </div>
  );
}
