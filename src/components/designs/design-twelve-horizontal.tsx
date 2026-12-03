"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Download, Globe, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  Magnetic,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const REEL_ENABLED = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b4a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121110]";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
] as const;

function firstYear(period: string) {
  return period.match(/\d{4}/)?.[0] ?? period;
}

function projectLinks(p: Project) {
  const links: { href: string; label: string; live?: boolean }[] = [];
  if (p.href) links.push({ href: p.href, label: "Live site", live: true });
  if (p.repo) links.push({ href: p.repo, label: "Source" });
  if (p.frontendRepo) links.push({ href: p.frontendRepo, label: "Frontend repo" });
  if (p.backendRepo) links.push({ href: p.backendRepo, label: "Backend repo" });
  return links;
}

export function DesignTwelveHorizontal({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // matchMedia only runs each block while its query matches. With reduced
      // motion neither block runs, so all content stays visible and static.
      const mm = gsap.matchMedia(containerRef.current ?? undefined);

      mm.add(MOTION_OK, () => {
        gsap.from(".d12-rise", {
          y: 48,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        });
      });

      mm.add(REEL_ENABLED, () => {
        const reel = reelRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!reel || !viewport || !track) return;

        // Switch the reel from its default vertical stack into a horizontal
        // row. The cleanup below removes the attribute, so resizing below
        // 1024px or enabling reduced motion restores the vertical stack.
        reel.setAttribute("data-mode", "row");

        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: reel,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
          ".d12-progress",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );

        return () => {
          reel.removeAttribute("data-mode");
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-x-clip bg-[#121110] pb-32 text-[#f3ede4] selection:bg-[#ff6b4a] selection:text-[#121110]"
    >
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-[#f3ede4]/10 bg-[#121110]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#top" className={`rounded text-sm font-semibold tracking-tight ${focusRing}`}>
            {siteConfig.shortName}
          </a>
          <nav aria-label="Sections" className="hidden gap-7 text-sm text-[#b9b0a3] md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className={`rounded transition-colors hover:text-[#f3ede4] ${focusRing}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#f3ede4]/20 px-4 py-1.5 text-sm transition-colors hover:border-[#ff6b4a] hover:text-[#ff6b4a] ${focusRing}`}
          >
            <Download className="size-3.5" aria-hidden="true" /> Résumé
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
          <p className="d12-rise text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">
            Full-stack engineer · {siteConfig.location}
          </p>
          <h1 className="mt-6 text-[12vw] font-black uppercase leading-[0.88] tracking-tight sm:text-7xl md:text-8xl lg:text-[9rem]">
            <span className="d12-rise block">Building</span>
            <span
              className="d12-rise block text-transparent"
              style={{ WebkitTextStroke: "2px #ff6b4a" }}
            >
              products
            </span>
            <span className="d12-rise block">that ship.</span>
          </h1>
          <div className="d12-rise mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#b9b0a3] sm:text-lg">
              {siteConfig.description}
            </p>
            <a
              href="#work"
              className={`inline-flex w-fit items-center gap-2 rounded-full bg-[#ff6b4a] px-6 py-3 text-sm font-semibold text-[#121110] transition-colors hover:bg-[#ff8466] ${focusRing}`}
            >
              Watch the reel <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Pinned horizontal project reel (vertical stack by default) */}
        <section
          id="work"
          ref={reelRef}
          aria-labelledby="d12-work-heading"
          className="group border-y border-[#f3ede4]/10 bg-[#121110] py-16 data-[mode=row]:flex data-[mode=row]:h-screen data-[mode=row]:flex-col data-[mode=row]:justify-center data-[mode=row]:py-8"
        >
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">Selected work</p>
              <h2 id="d12-work-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
                The project reel
              </h2>
            </div>
            <p className="hidden shrink-0 font-mono text-sm text-[#b9b0a3] group-data-[mode=row]:block">
              {String(projects.length).padStart(2, "0")} projects · scroll to advance
            </p>
          </div>

          <div
            className="mx-auto mt-6 hidden h-1 w-full max-w-7xl px-5 group-data-[mode=row]:block sm:px-8"
            aria-hidden="true"
          >
            <div className="h-full w-full overflow-hidden rounded-full bg-[#f3ede4]/10">
              <div className="d12-progress h-full w-full origin-left rounded-full bg-[#ff6b4a]" />
            </div>
          </div>

          <div ref={viewportRef} className="mt-10 w-full min-w-0 group-data-[mode=row]:mt-6 group-data-[mode=row]:overflow-hidden">
            <div
              ref={trackRef}
              className="d12-track mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 group-data-[mode=row]:mx-0 group-data-[mode=row]:w-max group-data-[mode=row]:max-w-none group-data-[mode=row]:flex-row group-data-[mode=row]:gap-8 group-data-[mode=row]:px-[10vw]"
            >
              {projects.map((p, idx) => (
                <article
                  key={p.slug}
                  aria-label={`Project ${idx + 1} of ${projects.length}: ${p.title}`}
                  className="d12-slide relative flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[#f3ede4]/10 bg-[#1c1a18] p-6 sm:p-10 group-data-[mode=row]:min-h-[66vh] group-data-[mode=row]:w-[80vw] group-data-[mode=row]:shrink-0"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] font-black leading-none text-[#f3ede4]/[0.06] sm:text-[11rem] lg:text-[15rem]"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="relative grid min-w-0 flex-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
                    <div className="min-w-0 space-y-5">
                      <p className="font-mono text-sm text-[#ff6b4a]">
                        {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </p>
                      <h3 className="break-words text-2xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        {p.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#b9b0a3] sm:text-base">{p.description}</p>
                      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                        {p.tags.map((t) => (
                          <li key={t} className="rounded-full border border-[#9fc5a8]/30 px-3 py-1 text-xs text-[#9fc5a8]">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex min-w-0 flex-col justify-between gap-8">
                      <ul className="space-y-3 text-sm leading-relaxed text-[#f3ede4]/90">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex gap-3">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff6b4a]" aria-hidden="true" />
                            <span className="min-w-0">{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-3">
                        {projectLinks(p).map((l) => (
                          <a
                            key={l.href + l.label}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className={
                              l.live
                                ? `inline-flex items-center gap-2 rounded-full bg-[#ff6b4a] px-5 py-2.5 text-sm font-semibold text-[#121110] transition-colors hover:bg-[#ff8466] ${focusRing}`
                                : `inline-flex items-center gap-2 rounded-full border border-[#f3ede4]/20 px-5 py-2.5 text-sm transition-colors hover:border-[#f3ede4]/60 ${focusRing}`
                            }
                          >
                            {l.live ? (
                              <Globe className="size-4" aria-hidden="true" />
                            ) : (
                              <GithubIcon className="size-4" />
                            )}
                            {l.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience timeline */}
        <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">Experience</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">Where I have worked</h2>
          <ol className="mt-14 space-y-14 border-l border-[#f3ede4]/15 pl-6 sm:pl-10">
            {experiences.map((exp) => (
              <li key={exp.id} className="relative grid min-w-0 gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
                <span
                  className="absolute -left-[1.875rem] top-3 size-3 rounded-full bg-[#ff6b4a] sm:-left-[2.875rem]"
                  aria-hidden="true"
                />
                <p className="text-5xl font-black leading-none tracking-tight text-[#ff6b4a] sm:text-6xl">
                  {firstYear(exp.period)}
                </p>
                <div className="min-w-0 space-y-3">
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {exp.role} <span className="text-[#b9b0a3]">· {exp.company}</span>
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#9fc5a8]">
                    {exp.period} · {exp.location}
                  </p>
                  <p className="text-sm leading-relaxed text-[#b9b0a3] sm:text-base">{exp.summary}</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#f3ede4]/90">
                    {exp.highlights.map((h) => (
                      <li key={h}>— {h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-[#f3ede4]/10 bg-[#1c1a18]">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">Toolkit</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">Skills</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {skillCategories.map((c) => (
                <div key={c.title} className="min-w-0">
                  <h3 className="border-b border-[#f3ede4]/15 pb-3 text-lg font-semibold">{c.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-[#b9b0a3]">
                    {c.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">Writing</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">Latest posts</h2>
            </div>
            <Link href="/blog" className={`inline-flex items-center gap-1.5 rounded text-sm text-[#ff6b4a] hover:underline ${focusRing}`}>
              All posts <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-[#f3ede4]/10 bg-[#1c1a18] p-6 transition-colors hover:border-[#ff6b4a]/60 ${focusRing}`}
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs text-[#9fc5a8]">
                    {post.date} · {post.readingMinutes} min read
                  </p>
                  <h3 className="text-lg font-semibold leading-snug">{post.title}</h3>
                  <p className="line-clamp-3 text-sm leading-relaxed text-[#b9b0a3]">{post.description}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#ff6b4a]">
                  Read post <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <footer id="contact" className="border-t border-[#f3ede4]/10">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9fc5a8]">Contact</p>
            <h2 className="mt-4 text-[12vw] font-black uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Let&rsquo;s build{" "}
              <span className="text-transparent" style={{ WebkitTextStroke: "2px #ff6b4a" }}>
                together.
              </span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`inline-flex items-center gap-2 rounded-full bg-[#ff6b4a] px-7 py-3.5 text-sm font-semibold text-[#121110] transition-colors hover:bg-[#ff8466] ${focusRing}`}
                >
                  <Mail className="size-4" aria-hidden="true" /> Email me
                </a>
              </Magnetic>
              <CopyEmailButton
                email={siteConfig.email}
                label="Copy email"
                className={`rounded-full border border-[#f3ede4]/20 px-6 py-3.5 text-sm hover:border-[#f3ede4]/60 ${focusRing}`}
              />
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className={`inline-flex size-12 items-center justify-center rounded-full border border-[#f3ede4]/20 transition-colors hover:border-[#ff6b4a] hover:text-[#ff6b4a] ${focusRing}`}
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className={`inline-flex size-12 items-center justify-center rounded-full border border-[#f3ede4]/20 transition-colors hover:border-[#ff6b4a] hover:text-[#ff6b4a] ${focusRing}`}
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
            <p className="mt-16 text-sm text-[#b9b0a3]">
              {siteConfig.shortName} · {siteConfig.location}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
