"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
} from "@/components/designs/motion-primitives";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

// Palette: white #ffffff, ultramarine #1f3fd1 (7.81:1 against white both ways),
// ink #111111, grey #555555 (7.46:1 on white).
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3fd1] focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const focusRingOnBlue =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f3fd1]";

const navLinks = [
  { href: "#d19-work", label: "Work" },
  { href: "#d19-experience", label: "Experience" },
  { href: "#d19-skills", label: "Skills" },
  { href: "#d19-writing", label: "Writing" },
  { href: "#d19-contact", label: "Contact" },
];

const SCROLL_LOCK = "overflow-hidden";

/** Keeps Tab / Shift+Tab inside the given container. */
function trapTab(e: KeyboardEvent, container: HTMLElement | null) {
  if (e.key !== "Tab" || !container) return;
  const focusable = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function projectLinks(p: Project) {
  return [
    { href: p.href, label: "Live site" },
    { href: p.repo, label: "Repository" },
    { href: p.frontendRepo, label: "Frontend repository" },
    { href: p.backendRepo, label: "Backend repository" },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));
}

export function DesignNineteenKlein({ projects, posts }: Props) {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<Project | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openMenu = () => {
    document.body.classList.add(SCROLL_LOCK);
    setMenuOpen(true);
  };

  const closeMenu = useCallback((restoreFocus = true) => {
    document.body.classList.remove(SCROLL_LOCK);
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  const openDrawer = (project: Project, trigger: HTMLButtonElement) => {
    drawerTriggerRef.current = trigger;
    document.body.classList.add(SCROLL_LOCK);
    setActive(project);
  };

  const closeDrawer = useCallback(() => {
    document.body.classList.remove(SCROLL_LOCK);
    setActive(null);
    drawerTriggerRef.current?.focus();
  }, []);

  // Move focus into the open layer (no state updates here).
  useEffect(() => {
    if (menuOpen) menuCloseRef.current?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (active) drawerCloseRef.current?.focus();
  }, [active]);

  // Escape closes; Tab is trapped inside whichever layer is open.
  useEffect(() => {
    if (!menuOpen && !active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (active) closeDrawer();
        else closeMenu();
        return;
      }
      trapTab(e, active ? drawerRef.current : menuRef.current);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, active, closeMenu, closeDrawer]);

  // Never leave the page scroll-locked after unmount (e.g. switching designs).
  useEffect(() => () => document.body.classList.remove(SCROLL_LOCK), []);

  const fade = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
  const slide = reduceMotion
    ? { initial: { x: 0 }, animate: { x: 0 }, exit: { x: 0 } }
    : { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } };
  const duration = reduceMotion ? 0 : 0.35;

  const latestPosts = posts.slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-[#111111] selection:bg-[#1f3fd1] selection:text-white pb-32">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-6 sm:px-10">
        <a href="#d19-top" className={`min-w-0 truncate text-lg font-semibold tracking-tight ${focusRing}`}>
          {siteConfig.shortName}
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={openMenu}
          aria-expanded={menuOpen}
          aria-controls="d19-menu"
          className={`shrink-0 bg-[#1f3fd1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#111111] transition-colors ${focusRing}`}
        >
          Menu
        </button>
      </header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="d19-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="d19-menu fixed inset-0 z-[60] overflow-y-auto bg-[#1f3fd1] text-white"
            {...fade}
            transition={{ duration }}
          >
            <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 py-6 sm:px-10">
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0 truncate text-lg font-semibold">{siteConfig.shortName}</span>
                <button
                  ref={menuCloseRef}
                  type="button"
                  onClick={() => closeMenu()}
                  className={`shrink-0 border border-white px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-[#1f3fd1] transition-colors ${focusRingOnBlue}`}
                >
                  Close
                </button>
              </div>
              <nav aria-label="Sections" className="mt-14 flex-1">
                <ul className="space-y-2">
                  {navLinks.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => closeMenu(false)}
                        className={`block break-words text-[clamp(2.5rem,9vw,6.5rem)] font-semibold leading-[1.05] tracking-tight hover:underline underline-offset-8 ${focusRingOnBlue}`}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white pt-6 text-base font-medium">
                <a href={`mailto:${siteConfig.email}`} onClick={() => closeMenu(false)} className={`min-w-0 break-all hover:underline ${focusRingOnBlue}`}>
                  {siteConfig.email}
                </a>
                <a href="/resume.pdf" download="Tusar-Imran-Full-stack-developer.pdf" onClick={() => closeMenu(false)} className={`hover:underline ${focusRingOnBlue}`}>
                  Résumé (PDF)
                </a>
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" onClick={() => closeMenu(false)} className={`inline-flex items-center gap-2 hover:underline ${focusRingOnBlue}`}>
                  <GithubIcon className="size-4" /> GitHub
                </a>
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" onClick={() => closeMenu(false)} className={`inline-flex items-center gap-2 hover:underline ${focusRingOnBlue}`}>
                  <LinkedinIcon className="size-4" /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="d19-top">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-10 sm:pt-28 sm:pb-36">
          <h1 className="max-w-6xl break-words text-[clamp(2.5rem,8vw,7.5rem)] font-semibold leading-[0.98] tracking-tight">
            Building scalable, clean web apps with{" "}
            <span className="text-[#1f3fd1]">Next.js, TypeScript and Node/NestJS.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg text-[#555555] sm:text-xl">{siteConfig.description}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <span>Dhaka, Bangladesh</span>
            <span aria-hidden="true" className="h-px w-8 bg-[#1f3fd1]" />
            <span className="text-[#555555]">
              Local time <LiveDhakaClock className="text-[#111111]" />
            </span>
          </div>
        </section>

        {/* Stats band */}
        <section aria-label="At a glance" className="bg-[#1f3fd1] text-white">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 py-20 sm:px-10 lg:grid-cols-4">
            {portfolioStats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="whitespace-nowrap text-[clamp(2.5rem,10vw,7rem)] lg:text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none tracking-tight tabular-nums">
                  {s.value}
                  {s.suffix}
                </dd>
                <dd aria-hidden="true" className="mt-3 text-sm font-medium sm:text-base">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Projects */}
        <section id="d19-work" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-24 sm:px-10 sm:py-32">
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-none tracking-tight">Selected work</h2>
          <ul className="mt-14 grid grid-cols-1 gap-px bg-[#1f3fd1] border border-[#1f3fd1] md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.slug} className="flex min-w-0 flex-col bg-white p-6 sm:p-10">
                <span className="text-[clamp(3rem,7vw,5rem)] font-semibold leading-none tracking-tight text-[#1f3fd1] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 break-words text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
                <p className="mt-3 line-clamp-2 text-[#555555]">{p.description}</p>
                <p className="mt-5 break-words text-sm text-[#555555]">{p.tags.slice(0, 6).join(" · ")}</p>
                <div className="mt-auto pt-8">
                  <button
                    type="button"
                    onClick={(e) => openDrawer(p, e.currentTarget)}
                    aria-haspopup="dialog"
                    className={`inline-flex items-center gap-2 border border-[#1f3fd1] px-5 py-2.5 text-sm font-semibold text-[#1f3fd1] hover:bg-[#1f3fd1] hover:text-white transition-colors ${focusRing}`}
                  >
                    View details<span className="sr-only">: {p.title}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section id="d19-experience" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-24 sm:px-10 sm:pb-32">
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-none tracking-tight">Experience</h2>
          <ol className="mt-14 border-t border-[#1f3fd1]">
            {experiences.map((x) => (
              <li key={x.id} className="grid grid-cols-1 gap-3 border-b border-[#1f3fd1] py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
                <p className="text-sm font-medium text-[#555555]">{x.period}</p>
                <div className="min-w-0">
                  <h3 className="break-words text-xl font-semibold sm:text-2xl">
                    {x.role} <span className="text-[#1f3fd1]">— {x.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-[#555555]">{x.location}</p>
                  <p className="mt-4 max-w-3xl text-[#555555]">{x.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="d19-skills" className="scroll-mt-6 bg-[#1f3fd1] text-white">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32">
            <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-none tracking-tight">Skills</h2>
            <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
              {skillCategories.map((c) => (
                <div key={c.title} className="min-w-0 border-t border-white pt-6">
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <ul className="mt-5 space-y-2 text-base">
                    {c.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Writing */}
        {latestPosts.length > 0 && (
          <section id="d19-writing" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-24 sm:px-10 sm:py-32">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-none tracking-tight">Writing</h2>
              <Link href="/blog" className={`text-sm font-semibold text-[#1f3fd1] hover:underline ${focusRing}`}>
                All articles
              </Link>
            </div>
            <ul className="mt-14 border-t border-[#1f3fd1]">
              {latestPosts.map((post) => (
                <li key={post.slug} className="border-b border-[#1f3fd1]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className={`group grid grid-cols-1 gap-2 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-10 ${focusRing}`}
                  >
                    <span className="min-w-0 break-words text-xl font-semibold group-hover:text-[#1f3fd1] sm:text-3xl">
                      {post.title}
                    </span>
                    <span className="text-sm text-[#555555]">
                      {post.date} · {post.readingMinutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer id="d19-contact" className="scroll-mt-6 bg-[#1f3fd1] text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32">
          <a
            href={`mailto:${siteConfig.email}`}
            className={`block break-words text-[clamp(3.5rem,14vw,12rem)] font-semibold leading-[0.9] tracking-tight hover:underline underline-offset-[0.08em] ${focusRingOnBlue}`}
          >
            Say hello
          </a>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-base font-medium">
            <CopyEmailButton
              email={siteConfig.email}
              className={`border border-white px-5 py-2.5 hover:bg-white hover:text-[#1f3fd1] ${focusRingOnBlue}`}
            />
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 hover:underline ${focusRingOnBlue}`}>
              <GithubIcon className="size-4" /> GitHub
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 hover:underline ${focusRingOnBlue}`}>
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
          </div>
          <p className="mt-16 text-sm">© {siteConfig.shortName} · {siteConfig.location}</p>
        </div>
      </footer>

      {/* Project drawer */}
      <AnimatePresence>
        {active && (
          <motion.div key="d19-drawer" className="d19-drawer fixed inset-0 z-[60]" {...fade} transition={{ duration }}>
            <div aria-hidden="true" onClick={closeDrawer} className="absolute inset-0 bg-[#111111]/60" />
            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="d19-drawer-title"
              className="d19-drawer-panel absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto bg-white"
              {...slide}
              transition={{ duration, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#1f3fd1] px-6 py-5 sm:px-10">
                <span className="text-sm font-semibold text-[#1f3fd1]">Project</span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close project details"
                  className={`inline-flex size-10 items-center justify-center border border-[#1f3fd1] text-[#1f3fd1] hover:bg-[#1f3fd1] hover:text-white transition-colors ${focusRing}`}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="min-w-0 px-6 py-10 sm:px-10">
                <h2 id="d19-drawer-title" className="break-words text-[clamp(1.75rem,5vw,2.75rem)] font-semibold leading-tight tracking-tight">
                  {active.title}
                </h2>
                <p className="mt-6 text-[#555555]">{active.description}</p>
                {active.highlights.length > 0 && (
                  <>
                    <h3 className="mt-10 text-sm font-semibold text-[#1f3fd1]">Highlights</h3>
                    <ul className="mt-4 space-y-3 border-l border-[#1f3fd1] pl-5">
                      {active.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </>
                )}
                <h3 className="mt-10 text-sm font-semibold text-[#1f3fd1]">Stack</h3>
                <p className="mt-3 break-words text-sm text-[#555555]">{active.tags.join(" · ")}</p>
                {projectLinks(active).length > 0 && (
                  <ul className="mt-10 flex flex-col gap-3">
                    {projectLinks(active).map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 font-semibold text-[#1f3fd1] hover:underline ${focusRing}`}
                        >
                          {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
