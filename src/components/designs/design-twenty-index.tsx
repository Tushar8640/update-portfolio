"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronUp, Search } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import { CopyEmailButton, LiveDhakaClock } from "@/components/designs/motion-primitives";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

type SortMode = "original" | "asc" | "desc";

// Palette: page #f5f5f4, surface #ffffff, ink #171717, secondary #57534e (7.6:1 on white,
// 7.0:1 on page), hairline #e7e5e4, accent #c2410c (5.2:1 on white, 4.8:1 on page).
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2410c] focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const textLink = `underline decoration-[#d6d3d1] underline-offset-4 hover:decoration-[#171717] rounded-sm ${focusRing}`;
const sectionTitle = "font-mono text-xs uppercase tracking-[0.14em] text-[#57534e]";
const surface = "rounded-md border border-[#e7e5e4] bg-white";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}

function projectLinks(p: Project) {
  return [
    { label: "Live", url: p.href, aria: `Live site for ${p.title}` },
    { label: "Code", url: p.repo, aria: `Source code for ${p.title}` },
    { label: "Frontend", url: p.frontendRepo, aria: `Frontend repository for ${p.title}` },
    { label: "Backend", url: p.backendRepo, aria: `Backend repository for ${p.title}` },
  ].filter((l): l is { label: string; url: string; aria: string } => Boolean(l.url));
}

function LinkList({ project }: { project: Project }) {
  const links = projectLinks(project);
  if (links.length === 0) return <span className="text-[#57534e]">—</span>;
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.url}
            target="_blank"
            rel="noreferrer"
            aria-label={l.aria}
            className={`inline-flex items-center gap-0.5 font-mono text-xs ${textLink}`}
          >
            {l.label}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Detail({ project, open, id }: { project: Project; open: boolean; id: string }) {
  return (
    <div
      id={id}
      inert={!open}
      aria-hidden={!open}
      className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="overflow-hidden">
        <div className="space-y-3 py-4 text-sm leading-relaxed">
          <p className="max-w-2xl text-[#171717]">{project.description}</p>
          {project.highlights.length > 0 && (
            <ul className="max-w-2xl list-disc space-y-1 pl-5 text-[#57534e]">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function DesignTwentyIndex({ projects, posts }: Props) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>("original");
  const [expanded, setExpanded] = useState<string | null>(null);

  const role = siteConfig.name.split(" — ")[1] ?? siteConfig.description;

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [projects]);

  const indexed = useMemo(() => projects.map((p, i) => ({ project: p, n: i + 1 })), [projects]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = indexed.filter(({ project: p }) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return [p.title, p.description, ...p.tags].some((s) => s.toLowerCase().includes(q));
    });
    if (sort === "original") return filtered;
    const dir = sort === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => a.project.title.localeCompare(b.project.title) * dir);
  }, [indexed, query, activeTag, sort]);

  const latestPosts = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [posts]
  );

  const clearFilters = () => {
    setQuery("");
    setActiveTag(null);
  };
  const toggle = (slug: string) => setExpanded((cur) => (cur === slug ? null : slug));
  const cycleTitleSort = () => setSort((s) => (s === "asc" ? "desc" : "asc"));

  const chip = (selected: boolean) =>
    `rounded-full border px-3 py-1 text-xs transition-colors ${focusRing} ${
      selected
        ? "border-[#c2410c] bg-white text-[#c2410c] font-medium"
        : "border-[#e7e5e4] bg-white text-[#57534e] hover:bg-[#fafaf9] hover:text-[#171717]"
    }`;

  const SortIcon = sort === "desc" ? ChevronDown : ChevronUp;

  return (
    <div className="min-h-screen bg-[#f5f5f4] font-sans text-[#171717] pb-32 selection:bg-[#171717] selection:text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-[#e7e5e4] py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{siteConfig.shortName}</h1>
            <p className="mt-1 text-sm text-[#57534e]">{role}</p>
            <p className="mt-1 font-mono text-xs text-[#57534e]">
              Dhaka, Bangladesh · <LiveDhakaClock />
            </p>
          </div>
          <nav aria-label="Contact and profiles">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={textLink}>Email</a>
              </li>
              <li>
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className={textLink}>GitHub</a>
              </li>
              <li>
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className={textLink}>LinkedIn</a>
              </li>
              <li>
                <a href="/resume.pdf" download="Tusar-Imran-Full-stack-developer.pdf" className={textLink}>Résumé</a>
              </li>
            </ul>
          </nav>
        </header>

        <p className="py-6 text-sm leading-relaxed text-[#57534e]">{siteConfig.description}</p>

        {/* Projects index */}
        <section aria-labelledby="d20-work" className="space-y-4">
          <h2 id="d20-work" className={sectionTitle}>Index of work</h2>

          <div className="flex flex-col gap-3">
            <div className="relative max-w-sm">
              <label htmlFor="d20-search" className="sr-only">Search projects</label>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#57534e]" aria-hidden="true" />
              <input
                id="d20-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, description or stack"
                className={`w-full rounded-md border border-[#e7e5e4] bg-white py-2 pl-9 pr-3 text-sm placeholder:text-[#78716c] ${focusRing}`}
              />
            </div>
            <div role="group" aria-label="Filter by technology" className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={activeTag === null} onClick={() => setActiveTag(null)} className={chip(activeTag === null)}>
                All
              </button>
              {topTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag((cur) => (cur === tag ? null : tag))}
                  className={chip(activeTag === tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Sort projects" className="flex flex-wrap gap-2 sm:hidden">
              {(
                [
                  ["original", "Original order"],
                  ["asc", "A–Z"],
                  ["desc", "Z–A"],
                ] as const
              ).map(([mode, label]) => (
                <button key={mode} type="button" aria-pressed={sort === mode} onClick={() => setSort(mode)} className={chip(sort === mode)}>
                  {label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="font-mono text-xs text-[#57534e]">
              Showing {visible.length} of {projects.length} projects
            </p>
          </div>

          {visible.length === 0 ? (
            <div className={`${surface} px-6 py-10 text-center`}>
              <p className="text-sm">No projects match those filters.</p>
              <button type="button" onClick={clearFilters} className={`mt-3 text-sm font-medium ${textLink}`}>
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className={`${surface} hidden overflow-x-auto sm:block`}>
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">Projects, with stack and links. Select a title to show details.</caption>
                  <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
                    <tr>
                      <th scope="col" aria-sort={sort === "original" ? "ascending" : "none"} className="w-14 px-4 py-2.5 font-medium">
                        <button type="button" onClick={() => setSort("original")} className={`inline-flex items-center gap-1 rounded-sm font-mono ${focusRing}`}>
                          #
                          {sort === "original" && <ChevronUp className="size-3 text-[#c2410c]" aria-hidden="true" />}
                          <span className="sr-only">, restore original order</span>
                        </button>
                      </th>
                      <th
                        scope="col"
                        aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : "none"}
                        className="px-4 py-2.5 font-medium"
                      >
                        <button type="button" onClick={cycleTitleSort} className={`inline-flex items-center gap-1 rounded-sm ${focusRing}`}>
                          Project
                          {sort !== "original" && <SortIcon className="size-3 text-[#c2410c]" aria-hidden="true" />}
                          <span className="sr-only">, sort {sort === "asc" ? "Z to A" : "A to Z"}</span>
                        </button>
                      </th>
                      <th scope="col" className="px-4 py-2.5 font-medium">Stack</th>
                      <th scope="col" className="px-4 py-2.5 font-medium">Links</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map(({ project: p, n }) => {
                      const open = expanded === p.slug;
                      return (
                        <React.Fragment key={p.slug}>
                          <tr className="border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]">
                            <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#57534e]">{String(n).padStart(2, "0")}</td>
                            <th scope="row" className="px-4 py-3 text-left font-medium">
                              <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`d20-detail-${p.slug}`}
                                onClick={() => toggle(p.slug)}
                                className={`inline-flex items-start gap-1 rounded-sm text-left hover:underline ${focusRing}`}
                              >
                                <ChevronDown className={`mt-0.5 size-4 shrink-0 text-[#57534e] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                                {p.title}
                              </button>
                            </th>
                            <td className="px-4 py-3 font-mono text-xs text-[#57534e]">{p.tags.slice(0, 4).join(" · ")}</td>
                            <td className="px-4 py-3"><LinkList project={p} /></td>
                          </tr>
                          <tr>
                            <td colSpan={4} className={`px-4 ${open ? "border-t border-dashed border-[#e7e5e4]" : ""}`}>
                              <div className="pl-14">
                                <Detail project={p} open={open} id={`d20-detail-${p.slug}`} />
                              </div>
                            </td>
                          </tr>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile stacked cards */}
              <ol className="space-y-3 sm:hidden" aria-label="Projects">
                {visible.map(({ project: p, n }) => {
                  const open = expanded === p.slug;
                  return (
                    <li key={p.slug} className={`${surface} px-4 py-3`}>
                      <div className="flex items-start gap-3">
                        <span className="pt-0.5 font-mono text-xs tabular-nums text-[#57534e]">{String(n).padStart(2, "0")}</span>
                        <div className="min-w-0 flex-1 space-y-2">
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={`d20-mdetail-${p.slug}`}
                            onClick={() => toggle(p.slug)}
                            className={`flex w-full items-start justify-between gap-2 rounded-sm text-left text-sm font-medium ${focusRing}`}
                          >
                            <span className="break-words">{p.title}</span>
                            <ChevronDown className={`mt-0.5 size-4 shrink-0 text-[#57534e] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                          </button>
                          <p className="font-mono text-xs text-[#57534e]">
                            <span className="sr-only">Stack: </span>
                            {p.tags.slice(0, 4).join(" · ")}
                          </p>
                          <LinkList project={p} />
                          <Detail project={p} open={open} id={`d20-mdetail-${p.slug}`} />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
        </section>

        {/* Experience */}
        <section aria-labelledby="d20-exp" className="mt-14 space-y-4">
          <h2 id="d20-exp" className={sectionTitle}>Experience</h2>
          <div className={`${surface} hidden overflow-x-auto sm:block`}>
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Employment history</caption>
              <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
                <tr>
                  {["Period", "Role", "Company", "Location"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-2.5 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {experiences.map((e) => (
                  <tr key={e.id} className="border-t border-[#e7e5e4] transition-colors hover:bg-[#fafaf9]">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#57534e]">{e.period}</td>
                    <th scope="row" className="px-4 py-3 text-left font-medium">{e.role}</th>
                    <td className="px-4 py-3">{e.company}</td>
                    <td className="px-4 py-3 text-[#57534e]">{e.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-3 sm:hidden">
            {experiences.map((e) => (
              <li key={e.id} className={`${surface} px-4 py-3`}>
                <p className="font-mono text-xs text-[#57534e]">{e.period}</p>
                <p className="mt-1 text-sm font-medium">{e.role}</p>
                <p className="text-sm text-[#57534e]">
                  {e.company} · {e.location}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section aria-labelledby="d20-skills" className="mt-14 space-y-4">
          <h2 id="d20-skills" className={sectionTitle}>Skills</h2>
          <dl className={`${surface} divide-y divide-[#e7e5e4]`}>
            {skillCategories.map((c) => (
              <div key={c.title} className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <dt className="text-sm font-medium">{c.title}</dt>
                <dd className="text-sm text-[#57534e]">{c.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Writing */}
        {latestPosts.length > 0 && (
          <section aria-labelledby="d20-writing" className="mt-14 space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="d20-writing" className={sectionTitle}>Writing</h2>
              <Link href="/blog" className={`text-sm ${textLink}`}>All posts</Link>
            </div>
            <div className={`${surface} overflow-x-auto`}>
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Latest five blog posts</caption>
                <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Date</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Title</th>
                    <th scope="col" className="hidden px-4 py-2.5 text-right font-medium sm:table-cell">Read time</th>
                  </tr>
                </thead>
                <tbody>
                  {latestPosts.map((post) => (
                    <tr key={post.slug} className="border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]">
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-[#57534e]">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/blog/${post.slug}`} className={textLink}>{post.title}</Link>
                        <span className="mt-1 block font-mono text-xs text-[#57534e] sm:hidden">{post.readingMinutes} min read</span>
                      </td>
                      <td className="hidden whitespace-nowrap px-4 py-3 text-right font-mono text-xs tabular-nums text-[#57534e] sm:table-cell">
                        {post.readingMinutes} min
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 flex flex-col gap-3 border-t border-[#e7e5e4] pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${siteConfig.email}`} className={`break-all font-mono text-xs ${textLink}`}>
            {siteConfig.email}
          </a>
          <CopyEmailButton
            email={siteConfig.email}
            label="Copy email"
            className={`self-start rounded-md border border-[#e7e5e4] bg-white px-3 py-1.5 text-xs text-[#171717] hover:bg-[#fafaf9] ${focusRing}`}
          />
        </footer>
      </div>
    </div>
  );
}
