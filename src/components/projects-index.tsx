"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search,
} from "lucide-react";

import type { Project } from "@/lib/projects";
import { focusRing, surface, textLink } from "@/lib/design-tokens";

type SortMode = "original" | "asc" | "desc";

function KeywordList({ tags, max = 4 }: { tags: string[]; max?: number }) {
  const shown = tags.slice(0, max);
  const extra = tags.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
      {shown.map((t) => (
        <li
          key={t}
          className="rounded border border-[#d6d3d1] bg-[#fafaf9] px-2 py-0.5 font-mono text-xs font-bold text-[#171717]"
        >
          {t}
        </li>
      ))}
      {extra > 0 && (
        <li className="px-1 py-0.5 font-mono text-xs font-semibold text-[#57534e]">
          +{extra}
        </li>
      )}
    </ul>
  );
}

function CoverImage({
  project,
  sizes,
  alt,
}: {
  project: Project;
  sizes: string;
  alt: string;
}) {
  const fit = project.imageFit === "contain" ? "object-contain p-3" : "object-cover";
  const position =
    project.imagePosition === "center" ? "object-center" : "object-top";
  return (
    <Image
      src={project.image}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={project.image.endsWith(".svg")}
      className={`${fit} ${position}`}
    />
  );
}

function Gallery({ project }: { project: Project }) {
  const shots = project.screenshots ?? [];
  if (shots.length < 2) return null;
  return (
    <div
      role="region"
      aria-label={`Screenshots of ${project.title}`}
      tabIndex={0}
      className={`flex gap-3 overflow-x-auto pb-3 ${focusRing}`}
    >
      {shots.map((s) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          width={s.width}
          height={s.height}
          sizes="(min-width: 640px) 400px, 70vw"
          className="h-52 w-auto max-w-none shrink-0 rounded-md border border-[#e7e5e4] bg-[#f5f5f4]"
        />
      ))}
    </div>
  );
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
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <li>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Details page for ${project.title}`}
          className={`inline-flex items-center gap-1 rounded-md border border-[#171717] bg-[#171717] px-2.5 py-1 font-mono text-xs font-bold text-white transition-colors hover:border-[#c2410c] hover:bg-[#c2410c] ${focusRing}`}
        >
          Details
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </li>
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

function DetailDrawer({
  project,
  open,
  id,
}: {
  project: Project;
  open: boolean;
  id: string;
}) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="grid gap-5 py-4 text-sm leading-relaxed md:grid-cols-[minmax(0,1fr)_240px] md:items-start">
            <div className="space-y-3">
              <p className="text-[#171717]">{project.description}</p>
              {project.highlights.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-[#57534e]">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <Link
                href={`/projects/${project.slug}`}
                className={`inline-flex items-center gap-1 pt-1 text-sm font-medium ${textLink}`}
              >
                View full details
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <div className="space-y-2 pt-2">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#171717]">
                  Tech stack
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-[#d6d3d1] bg-[#fafaf9] px-2 py-0.5 font-mono text-xs font-bold text-[#171717]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-[#e7e5e4] bg-[#f5f5f4]">
              <div className="relative aspect-[16/10] w-full">
                <CoverImage
                  project={project}
                  sizes="240px"
                  alt={`Preview of ${project.title}`}
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <Gallery project={project} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsIndex({
  projects,
  idPrefix = "idx",
  pageSize,
}: {
  projects: Project[];
  idPrefix?: string;
  /** When set, results are split into pages of this size. */
  pageSize?: number;
}) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>("original");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [page, setPage] = useState(1);
  const listTop = useRef<HTMLDivElement>(null);

  // Smooth spring-driven floating preview coordinates
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const previewX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const previewY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  const handleRowPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const cardW = 304;
    const cardH = 224;
    const offset = 20;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;

    let nextX = e.clientX + offset;
    let nextY = e.clientY - cardH / 2;

    if (nextX + cardW + 16 > vw) {
      nextX = e.clientX - cardW - offset;
    }
    if (nextY < 16) nextY = 16;
    if (nextY + cardH + 16 > vh) nextY = vh - cardH - 16;

    rawX.set(nextX);
    rawY.set(nextY);
  };

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) =>
      p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))
    );
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [projects]);

  const indexed = useMemo(
    () => projects.map((p, i) => ({ project: p, n: i + 1 })),
    [projects]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = indexed.filter(({ project: p }) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return [p.title, p.description, ...p.tags].some((s) =>
        s.toLowerCase().includes(q)
      );
    });
    if (sort === "original") return filtered;
    const dir = sort === "asc" ? 1 : -1;
    return [...filtered].sort(
      (a, b) => a.project.title.localeCompare(b.project.title) * dir
    );
  }, [indexed, query, activeTag, sort]);

  const pageCount = pageSize ? Math.max(1, Math.ceil(visible.length / pageSize)) : 1;
  const currentPage = Math.min(page, pageCount);
  const paged = pageSize
    ? visible.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : visible;

  const goToPage = (next: number) => {
    setPage(next);
    setExpanded(null);
    setHovered(null);
    listTop.current?.scrollIntoView({ block: "start" });
  };

  const clearFilters = () => {
    setQuery("");
    setActiveTag(null);
    setPage(1);
  };

  const toggle = (slug: string) => {
    setExpanded((cur) => (cur === slug ? null : slug));
  };

  const cycleTitleSort = () => setSort((s) => (s === "asc" ? "desc" : "asc"));

  const chipClass = (selected: boolean) =>
    `relative cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${focusRing} ${
      selected
        ? "border-[#c2410c] bg-white font-medium text-[#c2410c]"
        : "border-[#e7e5e4] bg-white text-[#57534e] hover:bg-[#fafaf9] hover:text-[#171717]"
    }`;

  const SortIcon = sort === "desc" ? ChevronDown : ChevronUp;

  return (
    <div className="space-y-4">
      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm">
          <label htmlFor={`${idPrefix}-search`} className="sr-only">
            Search projects
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#57534e]"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-search`}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search title, description or stack"
            className={`w-full rounded-md border border-[#e7e5e4] bg-white py-2 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#78716c] ${focusRing}`}
          />
        </div>

        <div
          role="group"
          aria-label="Filter by technology"
          className="flex flex-wrap gap-2"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            aria-pressed={activeTag === null}
            onClick={() => {
              setActiveTag(null);
              setPage(1);
            }}
            className={chipClass(activeTag === null)}
          >
            All
          </motion.button>
          {topTags.map((tag) => (
            <motion.button
              key={tag}
              type="button"
              whileTap={{ scale: 0.96 }}
              aria-pressed={activeTag === tag}
              onClick={() => {
                setActiveTag((cur) => (cur === tag ? null : tag));
                setPage(1);
              }}
              className={chipClass(activeTag === tag)}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Sort projects"
          className="flex flex-wrap gap-2 sm:hidden"
        >
          {(
            [
              ["original", "Original order"],
              ["asc", "A–Z"],
              ["desc", "Z–A"],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              aria-pressed={sort === mode}
              onClick={() => setSort(mode)}
              className={chipClass(sort === mode)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#57534e]">
          <p aria-live="polite">
            {pageSize && visible.length > pageSize
              ? `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(
                  currentPage * pageSize,
                  visible.length
                )} of ${visible.length}`
              : `Showing ${visible.length}`}
            {visible.length !== projects.length && ` (filtered from ${projects.length})`}{" "}
            projects
          </p>
          <p className="hidden sm:block text-[#78716c]">
            Hover a row to preview · Click title to expand
          </p>
        </div>
      </div>

      <div ref={listTop} className="scroll-mt-20" />
      {visible.length === 0 ? (
        <div className={`${surface} px-6 py-10 text-center`}>
          <p className="text-sm text-[#171717]">No projects match those filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className={`mt-3 cursor-pointer text-sm font-medium ${textLink}`}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div
            className={`${surface} hidden overflow-x-auto sm:block`}
            onPointerLeave={() => setHovered(null)}
          >
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Projects, with stack and links. Select a title to show details.
              </caption>
              <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
                <tr>
                  <th
                    scope="col"
                    aria-sort={sort === "original" ? "ascending" : "none"}
                    className="w-14 px-4 py-2.5 font-medium"
                  >
                    <button
                      type="button"
                      onClick={() => setSort("original")}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-sm font-mono ${focusRing}`}
                    >
                      #
                      {sort === "original" && (
                        <ChevronUp
                          className="size-3 text-[#c2410c]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="sr-only">, restore original order</span>
                    </button>
                  </th>
                  <th
                    scope="col"
                    aria-sort={
                      sort === "asc"
                        ? "ascending"
                        : sort === "desc"
                        ? "descending"
                        : "none"
                    }
                    className="px-4 py-2.5 font-medium"
                  >
                    <button
                      type="button"
                      onClick={cycleTitleSort}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-sm ${focusRing}`}
                    >
                      Project
                      {sort !== "original" && (
                        <SortIcon
                          className="size-3 text-[#c2410c]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="sr-only">
                        , sort {sort === "asc" ? "Z to A" : "A to Z"}
                      </span>
                    </button>
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Stack
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Links
                  </th>
                </tr>
              </thead>
              <tbody>
                {paged.map(({ project: p, n }) => {
                  const open = expanded === p.slug;
                  return (
                    <React.Fragment key={p.slug}>
                      <tr
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse" && !open) {
                            handleRowPointerMove(e);
                            setHovered(p);
                          }
                        }}
                        onPointerMove={(e) => {
                          if (e.pointerType === "mouse" && !open) {
                            handleRowPointerMove(e);
                            if (hovered?.slug !== p.slug) setHovered(p);
                          }
                        }}
                        onPointerLeave={() => setHovered(null)}
                        className="group border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]"
                      >
                        <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#57534e]">
                          {String(n).padStart(2, "0")}
                        </td>
                        <th scope="row" className="px-4 py-3 text-left font-medium">
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={`${idPrefix}-detail-${p.slug}`}
                            onClick={() => {
                              setHovered(null);
                              toggle(p.slug);
                            }}
                            className={`inline-flex cursor-pointer items-start gap-1.5 rounded-sm text-left transition-colors group-hover:text-[#c2410c] ${focusRing}`}
                          >
                            <ChevronDown
                              className={`mt-0.5 size-4 shrink-0 text-[#57534e] transition-transform duration-200 motion-reduce:transition-none ${
                                open ? "rotate-180 text-[#c2410c]" : ""
                              }`}
                              aria-hidden="true"
                            />
                            <span>{p.title}</span>
                          </button>
                        </th>
                        <td className="px-4 py-3">
                          <KeywordList tags={p.tags} />
                        </td>
                        <td className="px-4 py-3">
                          <LinkList project={p} />
                        </td>
                      </tr>
                      <tr>
                        <td
                          colSpan={4}
                          className={`px-4 ${
                            open ? "border-t border-dashed border-[#e7e5e4] bg-[#fafaf9]/50" : ""
                          }`}
                        >
                          <div className="pl-10 pr-2">
                            <DetailDrawer
                              project={p}
                              open={open}
                              id={`${idPrefix}-detail-${p.slug}`}
                            />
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
            {paged.map(({ project: p, n }) => {
              const open = expanded === p.slug;
              return (
                <li key={p.slug} className={`${surface} px-4 py-3`}>
                  <div className="flex items-start gap-3">
                    <span className="pt-0.5 font-mono text-xs tabular-nums text-[#57534e]">
                      {String(n).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1 space-y-2">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${idPrefix}-mdetail-${p.slug}`}
                        onClick={() => toggle(p.slug)}
                        className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-sm text-left text-sm font-medium ${focusRing}`}
                      >
                        <span className="break-words">{p.title}</span>
                        <ChevronDown
                          className={`mt-0.5 size-4 shrink-0 text-[#57534e] transition-transform duration-200 motion-reduce:transition-none ${
                            open ? "rotate-180 text-[#c2410c]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <KeywordList tags={p.tags} />
                      <LinkList project={p} />
                      <DetailDrawer
                        project={p}
                        open={open}
                        id={`${idPrefix}-mdetail-${p.slug}`}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {pageSize && pageCount > 1 && (
            <nav
              aria-label="Projects pagination"
              className="flex flex-wrap items-center justify-between gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#e7e5e4] bg-white px-3 py-1.5 text-xs text-[#171717] transition-colors hover:bg-[#fafaf9] disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
              >
                <ChevronLeft className="size-3.5" aria-hidden="true" />
                Previous
              </button>
              <ul className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    <button
                      type="button"
                      onClick={() => goToPage(n)}
                      aria-label={`Page ${n}`}
                      aria-current={n === currentPage ? "page" : undefined}
                      className={`size-8 cursor-pointer rounded-md border font-mono text-xs tabular-nums transition-colors ${focusRing} ${
                        n === currentPage
                          ? "border-[#c2410c] bg-white font-medium text-[#c2410c]"
                          : "border-[#e7e5e4] bg-white text-[#57534e] hover:bg-[#fafaf9] hover:text-[#171717]"
                      }`}
                    >
                      {n}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === pageCount}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#e7e5e4] bg-white px-3 py-1.5 text-xs text-[#171717] transition-colors hover:bg-[#fafaf9] disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`}
              >
                Next
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}

      {/* Floating Cursor-Following Project Preview Card (Desktop Mouse) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="project-hover-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: previewX, y: previewY }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[304px] overflow-hidden rounded-md border border-[#d6d3d1] bg-white shadow-[0_18px_40px_-14px_rgba(23,23,23,0.22)] sm:block"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f4]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hovered.slug}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0"
                >
                  <CoverImage project={hovered} sizes="304px" alt="" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#e7e5e4] bg-white px-3 py-2">
              <span className="truncate text-xs font-medium text-[#171717]">
                {hovered.title}
              </span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#c2410c]">
                Preview
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
