"use client";

import React, { useState } from "react";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import { CopyEmailButton, LiveDhakaClock } from "@/components/designs/motion-primitives";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

/* Palette: paper #ffffff, ink #0a0a0a, grey #595959 (7:1 on white). Nothing else. */
const focusRing =
  "rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a] focus-visible:ring-offset-4 focus-visible:ring-offset-white";
const inkLink = `d16-link underline decoration-transparent decoration-1 underline-offset-4 hover:decoration-current motion-safe:transition-[text-decoration-color] motion-safe:duration-200 ${focusRing}`;
const rule = "border-t border-[#0a0a0a]/15";
const label = "text-[11px] font-medium uppercase tracking-[0.16em] text-[#595959]";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Section({
  id,
  title,
  aside,
  children,
}: {
  id?: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={`${rule} grid grid-cols-1 gap-y-8 py-16 md:grid-cols-12 md:gap-x-8 md:py-24`}
    >
      <div className="min-w-0 space-y-2 md:col-span-3">
        <h2 id={id ? `${id}-title` : undefined} className={label}>
          {title}
        </h2>
        {aside}
      </div>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </section>
  );
}

function ExternalTextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`text-[#0a0a0a] ${inkLink}`}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ProjectRow({
  project,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const expanded = open || hovered;
  const panelId = `d16-project-${project.slug}`;
  const links = [
    { href: project.href, text: "Live site" },
    { href: project.repo, text: "Repository" },
    { href: project.frontendRepo, text: "Frontend repository" },
    { href: project.backendRepo, text: "Backend repository" },
  ].filter((l): l is { href: string; text: string } => Boolean(l.href));

  return (
    <li
      className="d16-row border-b border-[#0a0a0a]/15"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
    >
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className={`group grid w-full min-w-0 cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_1rem] items-baseline gap-x-3 py-5 text-left sm:grid-cols-[3rem_minmax(0,1fr)_auto_1rem] sm:gap-x-6 ${focusRing}`}
        >
          <span className="font-mono text-xs tabular-nums text-[#595959]">{pad(index + 1)}</span>
          <span className="min-w-0 text-lg font-medium tracking-tight text-[#0a0a0a] underline decoration-transparent decoration-1 underline-offset-4 group-hover:decoration-current motion-safe:transition-[text-decoration-color] sm:text-xl">
            {project.title}
          </span>
          <span className="col-start-2 row-start-2 mt-1 min-w-0 truncate text-xs text-[#595959] sm:col-start-3 sm:row-start-1 sm:mt-0 sm:max-w-[16rem] sm:text-right">
            {project.tags.slice(0, 3).join(" / ")}
          </span>
          <span
            aria-hidden="true"
            className={`col-start-3 row-start-1 justify-self-end font-mono text-base leading-none text-[#0a0a0a] motion-safe:transition-transform motion-safe:duration-300 sm:col-start-4 ${
              expanded ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-label={`${project.title} details`}
        inert={!expanded}
        className={`d16-panel grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out ${
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-6 pb-8 pl-[3.0rem] pr-1 sm:pl-[4.5rem]">
            <p className="max-w-2xl text-sm leading-7 text-[#0a0a0a]">{project.description}</p>
            {project.highlights.length > 0 && (
              <ul className="max-w-2xl space-y-1.5 text-sm leading-6 text-[#595959]">
                {project.highlights.map((h) => (
                  <li key={h} className="grid grid-cols-[1rem_minmax(0,1fr)]">
                    <span aria-hidden="true">–</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
            {links.length > 0 && (
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {links.map((l) => (
                  <ExternalTextLink key={l.text} href={l.href}>
                    {l.text} ↗
                  </ExternalTextLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function DesignSixteenInk({ projects, posts }: Props) {
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(() => new Set());
  const latestPosts = posts.slice(0, 4);

  const toggle = (slug: string) => {
    setOpenSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white pb-32 font-sans text-[#0a0a0a] antialiased selection:bg-[#0a0a0a] selection:text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Header: name left, three links right */}
        <header className="flex items-center justify-between gap-4 py-8">
          <a href="#top" className={`min-w-0 truncate text-sm font-medium ${focusRing}`}>
            {siteConfig.shortName}
          </a>
          <nav aria-label="Sections">
            <ul className="flex items-center gap-5 text-sm text-[#595959] sm:gap-8">
              <li>
                <a href="#work" className={`hover:text-[#0a0a0a] ${inkLink}`}>
                  Work
                </a>
              </li>
              <li>
                <a href="#experience" className={`hover:text-[#0a0a0a] ${inkLink}`}>
                  Experience
                </a>
              </li>
              <li>
                <a href="#contact" className={`hover:text-[#0a0a0a] ${inkLink}`}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="grid grid-cols-1 gap-y-10 pb-24 pt-20 md:grid-cols-12 md:gap-x-8 md:pb-32 md:pt-32">
            <p className={`${label} md:col-span-3 md:pt-4`}>Full-stack developer</p>
            <div className="min-w-0 space-y-10 md:col-span-9">
              <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                {siteConfig.description}
              </h1>
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-[#595959]">
                <span>Dhaka, Bangladesh</span>
                <span aria-hidden="true">·</span>
                <span>
                  <LiveDhakaClock className="text-xs" /> <span className="text-xs">local time</span>
                </span>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${siteConfig.email}`} className={`break-all text-[#0a0a0a] ${inkLink}`}>
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </section>

          {/* Projects index */}
          <Section
            id="work"
            title="Index"
            aside={
              <p className="font-mono text-xs tabular-nums text-[#595959]">
                {pad(projects.length)} projects
              </p>
            }
          >
            <ol className="border-t border-[#0a0a0a]/15">
              {projects.map((p, i) => (
                <ProjectRow
                  key={p.slug}
                  project={p}
                  index={i}
                  open={openSlugs.has(p.slug)}
                  onToggle={() => toggle(p.slug)}
                />
              ))}
            </ol>
          </Section>

          {/* Experience */}
          <Section id="experience" title="Experience">
            <ul className="border-t border-[#0a0a0a]/15">
              {experiences.map((exp) => (
                <li
                  key={exp.id}
                  className="grid grid-cols-1 gap-y-1 border-b border-[#0a0a0a]/15 py-5 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:gap-x-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#595959] sm:pt-1">
                    {exp.period}
                  </span>
                  <span className="min-w-0">
                    <span className="font-medium">{exp.role}</span>
                    <span className="text-[#595959]">, {exp.company}</span>
                  </span>
                  <span className="text-sm text-[#595959] sm:text-right">{exp.location}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Skills */}
          <Section title="Skills">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
              {skillCategories.map((cat) => (
                <div key={cat.title} className="min-w-0 space-y-4">
                  <h3 className="text-sm font-medium">{cat.title}</h3>
                  <ul className="space-y-1.5 text-sm text-[#595959]">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          {/* Writing */}
          <Section
            id="writing"
            title="Writing"
            aside={
              <Link href="/blog" className={`text-xs text-[#595959] hover:text-[#0a0a0a] ${inkLink}`}>
                All posts ({posts.length})
              </Link>
            }
          >
            {latestPosts.length > 0 ? (
              <ul className="border-t border-[#0a0a0a]/15">
                {latestPosts.map((post) => (
                  <li key={post.slug} className="border-b border-[#0a0a0a]/15">
                    <Link
                      href={`/blog/${post.slug}`}
                      className={`group flex min-w-0 flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${focusRing}`}
                    >
                      <span className="min-w-0 font-medium underline decoration-transparent decoration-1 underline-offset-4 group-hover:decoration-current motion-safe:transition-[text-decoration-color]">
                        {post.title}
                      </span>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[#595959]">
                        {post.date}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#595959]">No posts published yet.</p>
            )}
          </Section>
        </main>

        {/* Footer / contact */}
        <footer
          id="contact"
          className={`${rule} grid grid-cols-1 gap-y-10 pt-16 md:grid-cols-12 md:gap-x-8 md:pt-24`}
        >
          <h2 className={`${label} md:col-span-3`}>Contact</h2>
          <div className="min-w-0 space-y-10 md:col-span-9">
            <a
              href={`mailto:${siteConfig.email}`}
              className={`block break-all text-3xl font-medium tracking-[-0.03em] sm:text-4xl lg:text-5xl ${inkLink}`}
            >
              {siteConfig.email}
            </a>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <CopyEmailButton
                email={siteConfig.email}
                label="Copy email"
                className={`text-[#0a0a0a] [&_svg]:size-3.5 [&_svg]:text-[#0a0a0a] ${focusRing}`}
              />
              <ExternalTextLink href={siteConfig.links.github}>GitHub</ExternalTextLink>
              <ExternalTextLink href={siteConfig.links.linkedin}>LinkedIn</ExternalTextLink>
              <a
                href="/resume.pdf"
                download="Tusar-Imran-Full-stack-developer.pdf"
                className={`text-[#0a0a0a] ${inkLink}`}
              >
                Résumé (PDF)
              </a>
            </div>
            <p className="font-mono text-xs text-[#595959]">
              {siteConfig.shortName} · {siteConfig.location}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
