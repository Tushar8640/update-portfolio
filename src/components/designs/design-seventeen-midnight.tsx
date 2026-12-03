"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  LiveDhakaClock,
} from "@/components/designs/motion-primitives";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ee0b5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0f]";

const textLink = `${focusRing} text-[#ededed] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#7ee0b5] hover:decoration-[#7ee0b5]`;

const monogram = siteConfig.shortName
  .split(" ")
  .map((part) => part.charAt(0))
  .join("")
  .slice(0, 2)
  .toUpperCase();

const roleLine = siteConfig.name.split(" — ")[1] ?? "Full-Stack JS Developer";

function formatDate(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-6 text-[13px] font-medium text-[#a1a1aa]">
      {children}
    </h2>
  );
}

function ExternalTextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${textLink} inline-flex items-center gap-1`}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
    </a>
  );
}

export function DesignSeventeenMidnight({ projects, posts }: Props) {
  const [openSlug, setOpenSlug] = useState<string | null>(projects[0]?.slug ?? null);
  const reduceMotion = useReducedMotion();
  const current = experiences[0];
  const latestPosts = posts.slice(0, 4);

  const toggle = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] pb-32 text-[#ededed] antialiased selection:bg-[#7ee0b5] selection:text-[#0d0d0f]">
      <main className="mx-auto max-w-2xl px-5 pt-16 sm:px-6 sm:pt-24">
        {/* Intro */}
        <header className="space-y-6">
          <div className="flex min-w-0 items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-[13px] font-medium tracking-wide text-[#ededed]"
            >
              {monogram}
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-base font-medium text-[#ededed]">{siteConfig.shortName}</h1>
              <p className="truncate text-sm text-[#a1a1aa]">{roleLine}</p>
            </div>
          </div>

          <p className="text-[15px] leading-7 text-[#a1a1aa]">
            {siteConfig.description} Based in {siteConfig.location}, currently working as{" "}
            <span className="text-[#ededed]">{current.role}</span> at{" "}
            <span className="text-[#ededed]">{current.company}</span>.
          </p>

          <nav aria-label="Contact and profiles" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href={`mailto:${siteConfig.email}`} className={textLink}>
              Email
            </a>
            <ExternalTextLink href={siteConfig.links.github}>GitHub</ExternalTextLink>
            <ExternalTextLink href={siteConfig.links.linkedin}>LinkedIn</ExternalTextLink>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className={textLink}
            >
              Résumé
            </a>
          </nav>
        </header>

        {/* Now */}
        <section aria-labelledby="d17-now" className="mt-14 border-t border-white/10 pt-8">
          <SectionLabel id="d17-now">Now</SectionLabel>
          <dl className="grid gap-3 text-sm sm:grid-cols-[7rem_1fr]">
            <dt className="text-[#a1a1aa]">Working</dt>
            <dd className="min-w-0 flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#7ee0b5]"
              />
              <span className="min-w-0">
                {current.role}, {current.company}
                <span className="block text-[#a1a1aa]">{current.period}</span>
              </span>
            </dd>
            <dt className="text-[#a1a1aa]">Local time</dt>
            <dd className="min-w-0">
              <LiveDhakaClock className="text-[#ededed]" />
              <span className="text-[#a1a1aa]"> · Dhaka, Bangladesh</span>
            </dd>
          </dl>
        </section>

        {/* Projects accordion */}
        <section aria-labelledby="d17-projects" className="mt-14 border-t border-white/10 pt-8">
          <SectionLabel id="d17-projects">Projects</SectionLabel>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {projects.map((project) => {
              const isOpen = openSlug === project.slug;
              const panelId = `d17-panel-${project.slug}`;
              const buttonId = `d17-button-${project.slug}`;
              const links = [
                { label: "Live site", href: project.href },
                { label: "Source", href: project.repo },
                { label: "Frontend repo", href: project.frontendRepo },
                { label: "Backend repo", href: project.backendRepo },
              ].filter((l): l is { label: string; href: string } => Boolean(l.href));

              return (
                <li key={project.slug}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(project.slug)}
                      className={`${focusRing} group flex w-full min-w-0 items-center gap-4 py-4 text-left`}
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[15px] font-medium transition-colors group-hover:text-[#7ee0b5] ${
                            isOpen ? "text-[#7ee0b5]" : "text-[#ededed]"
                          }`}
                        >
                          {project.title}
                        </span>
                        <span className="mt-1 line-clamp-1 text-sm text-[#a1a1aa]">
                          {project.description}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 shrink-0 text-[#a1a1aa] transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? "rotate-180 text-[#7ee0b5]" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        key="panel"
                        className="d17-panel overflow-hidden"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
                      >
                        <div className="space-y-4 pb-6 text-sm">
                          {project.highlights.length > 0 && (
                            <ul className="space-y-1.5 text-[#a1a1aa]">
                              {project.highlights.map((h) => (
                                <li key={h} className="flex gap-3">
                                  <span aria-hidden="true" className="text-white/30">
                                    –
                                  </span>
                                  <span className="min-w-0">{h}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          <p className="break-words text-[13px] text-[#a1a1aa]">
                            {project.tags.join(" · ")}
                          </p>
                          {links.length > 0 && (
                            <div className="flex flex-wrap gap-x-5 gap-y-2">
                              {links.map((l) => (
                                <ExternalTextLink key={l.label} href={l.href}>
                                  {l.label}
                                </ExternalTextLink>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Experience */}
        <section aria-labelledby="d17-experience" className="mt-14 border-t border-white/10 pt-8">
          <SectionLabel id="d17-experience">Experience</SectionLabel>
          <ul className="space-y-4 text-sm">
            {experiences.map((exp) => (
              <li
                key={exp.id}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="min-w-0 text-[#ededed]">
                  {exp.role} <span className="text-[#a1a1aa]">— {exp.company}</span>
                </span>
                <span className="shrink-0 tabular-nums text-[#a1a1aa]">{exp.period}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section aria-labelledby="d17-skills" className="mt-14 border-t border-white/10 pt-8">
          <SectionLabel id="d17-skills">Skills</SectionLabel>
          <ul className="space-y-3 text-sm">
            {skillCategories.map((cat) => (
              <li key={cat.title} className="min-w-0 leading-6">
                <span className="text-[#ededed]">{cat.title}</span>
                <span className="text-[#a1a1aa]"> — {cat.items.slice(0, 5).join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Writing */}
        {latestPosts.length > 0 && (
          <section aria-labelledby="d17-writing" className="mt-14 border-t border-white/10 pt-8">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2 id="d17-writing" className="text-[13px] font-medium text-[#a1a1aa]">
                Writing
              </h2>
              <Link href="/blog" className={`${focusRing} text-[13px] text-[#a1a1aa] hover:text-[#7ee0b5]`}>
                All posts
              </Link>
            </div>
            <ul className="space-y-1">
              {latestPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`${focusRing} group flex min-w-0 flex-col gap-0.5 py-2 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6`}
                  >
                    <span className="min-w-0 text-[#ededed] transition-colors group-hover:text-[#7ee0b5]">
                      {post.title}
                    </span>
                    <time dateTime={post.date} className="shrink-0 tabular-nums text-[#a1a1aa]">
                      {formatDate(post.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Footer */}
        <footer aria-labelledby="d17-contact" className="mt-14 border-t border-white/10 pt-8">
          <SectionLabel id="d17-contact">Get in touch</SectionLabel>
          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
            <a href={`mailto:${siteConfig.email}`} className={`${textLink} min-w-0 break-all`}>
              {siteConfig.email}
            </a>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy email"
              className={`${focusRing} w-fit text-[#a1a1aa] hover:text-[#7ee0b5]`}
            />
          </div>
        </footer>
      </main>
    </div>
  );
}
