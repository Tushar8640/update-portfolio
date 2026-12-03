"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll } from "framer-motion";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import { CopyEmailButton, LiveDhakaClock } from "@/components/designs/motion-primitives";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

type Note = {
  n: number;
  label: string;
  project: string;
  url: string;
};

const INK = "text-[#1c1b19]";
const MUTED = "text-[#5c5852]";
const FOCUS =
  "rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]";
const LINK = `text-[#1e40af] underline decoration-[#1e40af]/50 underline-offset-[3px] hover:decoration-[#1e40af] ${FOCUS}`;
const SMALL_CAPS = "[font-variant-caps:all-small-caps] tracking-[0.12em]";

const LINK_KINDS: { key: "href" | "repo" | "frontendRepo" | "backendRepo"; label: string }[] = [
  { key: "href", label: "Live site" },
  { key: "repo", label: "Source code" },
  { key: "frontendRepo", label: "Frontend source" },
  { key: "backendRepo", label: "Backend source" },
];

function shortTitle(title: string) {
  return title.split(" — ")[0];
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function joinWithAnd(items: React.ReactNode[]) {
  return items.map((item, i) => (
    <React.Fragment key={i}>
      {i > 0 && (i === items.length - 1 ? " and " : ", ")}
      {item}
    </React.Fragment>
  ));
}

function ReadingProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="d18-progress fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#1c1b19] motion-reduce:hidden"
    />
  );
}

function SectionHeading({ n, id, children }: { n: number; id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className={`font-serif-editorial text-2xl ${INK} ${SMALL_CAPS} mb-6 scroll-mt-12`}
    >
      § {n} {children}
    </h2>
  );
}

export function DesignEighteenLetter({ projects, posts }: Props) {
  const current = experiences[0];
  const role = siteConfig.name.split(" — ")[1] ?? siteConfig.name;
  const location = current?.location ?? siteConfig.location;

  // Footnotes are numbered once, in reading order, across the Work section.
  const notes: Note[] = [];
  const projectNotes = projects.map((p) =>
    LINK_KINDS.flatMap(({ key, label }) => {
      const url = p[key];
      if (!url) return [];
      const note: Note = { n: notes.length + 1, label, project: shortTitle(p.title), url };
      notes.push(note);
      return [note];
    })
  );

  return (
    <div className={`min-h-screen bg-[#fdfcf9] ${INK} pb-32 selection:bg-[#1e40af] selection:text-[#fdfcf9]`}>
      <ReadingProgress />

      <article className="mx-auto max-w-[640px] px-5 pt-16 sm:px-6 sm:pt-24 text-[17px] leading-[1.75] sm:text-[18px]">
        {/* Letterhead */}
        <header className="border-b border-[#1c1b19]/15 pb-6">
          <p className="font-serif-editorial text-3xl leading-tight">{siteConfig.shortName}</p>
          <div className={`mt-2 flex flex-col gap-0.5 text-[15px] leading-6 ${MUTED} sm:flex-row sm:flex-wrap sm:gap-x-3`}>
            <span>{role}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>{location}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <a href={`mailto:${siteConfig.email}`} className={`${LINK} break-all`}>
              {siteConfig.email}
            </a>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>
              Local time <LiveDhakaClock className="text-[14px]" />
            </span>
          </div>
        </header>

        {/* Opening */}
        <section aria-label="Introduction" className="py-12">
          <p className={`text-[15px] ${MUTED} ${SMALL_CAPS}`}>Dear reader,</p>
          <p className="font-serif-editorial mt-4 text-[26px] leading-[1.45] sm:text-[30px]">
            I am {siteConfig.shortName}, a product-minded full-stack JavaScript developer building
            scalable, clean web apps with Next.js, TypeScript and Node/NestJS.
            {current && (
              <>
                {" "}
                Currently, as {current.role} at {current.company}, I am {lowerFirst(current.summary)}
              </>
            )}
          </p>
        </section>

        {/* § 1 Work */}
        <section aria-labelledby="d18-work" className="border-t border-[#1c1b19]/10 py-12">
          <SectionHeading n={1} id="d18-work">Work</SectionHeading>
          <div className="space-y-10">
            {projects.map((p, i) => (
              <div key={p.slug}>
                <p>
                  <strong className="font-semibold">{p.title}.</strong>{" "}
                  <span className={MUTED}>{p.description}</span>
                </p>
                {p.highlights.length > 0 && (
                  <ul className={`mt-3 list-disc space-y-1 pl-6 marker:text-[#5c5852] ${MUTED}`}>
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {projectNotes[i].length > 0 && (
                  <p className={`mt-3 ${MUTED}`}>
                    See the{" "}
                    {joinWithAnd(
                      projectNotes[i].map((note) => (
                        <span key={note.n}>
                          {note.label.toLowerCase()}
                          <sup>
                            <a
                              id={`d18-ref-${note.n}`}
                              href={`#d18-note-${note.n}`}
                              aria-label={`Note ${note.n}: ${note.label} for ${note.project}`}
                              className={`${LINK} ml-0.5 px-0.5 text-[12px]`}
                            >
                              {note.n}
                            </a>
                          </sup>
                        </span>
                      ))
                    )}
                    .
                  </p>
                )}
              </div>
            ))}
          </div>

          {notes.length > 0 && (
            <aside aria-labelledby="d18-notes" className="mt-12 border-t border-[#1c1b19]/15 pt-6">
              <h3 id="d18-notes" className={`text-[15px] ${MUTED} ${SMALL_CAPS}`}>
                Notes
              </h3>
              <ol className="mt-3 space-y-2 text-[15px] leading-6">
                {notes.map((note) => (
                  <li key={note.n} id={`d18-note-${note.n}`} className="flex gap-3 scroll-mt-12">
                    <a
                      href={`#d18-ref-${note.n}`}
                      aria-label={`Back to reference ${note.n}`}
                      className={`${MUTED} w-6 shrink-0 tabular-nums ${FOCUS}`}
                    >
                      {note.n}.
                    </a>
                    <span className="min-w-0">
                      <span className={MUTED}>
                        {note.label} for {note.project}:{" "}
                      </span>
                      <a href={note.url} target="_blank" rel="noreferrer" className={`${LINK} break-all`}>
                        {note.url}
                      </a>
                    </span>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </section>

        {/* § 2 Experience */}
        <section aria-labelledby="d18-experience" className="border-t border-[#1c1b19]/10 py-12">
          <SectionHeading n={2} id="d18-experience">Experience</SectionHeading>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <p key={exp.id}>
                <span className={`${MUTED} ${SMALL_CAPS}`}>{exp.period}.</span>{" "}
                <strong className="font-semibold">{exp.role}</strong>, {exp.company}, {exp.location}.{" "}
                <span className={MUTED}>{exp.summary}</span>
              </p>
            ))}
          </div>
        </section>

        {/* § 3 Toolkit */}
        <section aria-labelledby="d18-toolkit" className="border-t border-[#1c1b19]/10 py-12">
          <SectionHeading n={3} id="d18-toolkit">Toolkit</SectionHeading>
          <p>
            {skillCategories.map((cat) => (
              <React.Fragment key={cat.title}>
                <span className="font-semibold">{cat.title}:</span>{" "}
                <span className={MUTED}>I work with {joinWithAnd([...cat.items])}.</span>{" "}
              </React.Fragment>
            ))}
          </p>
        </section>

        {/* § 4 Writing */}
        <section aria-labelledby="d18-writing" className="border-t border-[#1c1b19]/10 py-12">
          <SectionHeading n={4} id="d18-writing">Writing</SectionHeading>
          {posts.length > 0 ? (
            <ul className="space-y-3">
              {posts.slice(0, 4).map((post) => (
                <li key={post.slug} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                  <Link href={`/blog/${post.slug}`} className={`${LINK} min-w-0`}>
                    {post.title}
                  </Link>
                  <time dateTime={post.date} className={`shrink-0 text-[15px] ${MUTED} sm:ml-auto`}>
                    {formatDate(post.date)}
                  </time>
                </li>
              ))}
            </ul>
          ) : (
            <p className={MUTED}>No posts yet.</p>
          )}
          <p className="mt-6 text-[15px]">
            <Link href="/blog" className={LINK}>
              All writing
            </Link>
          </p>
        </section>

        {/* Sign-off */}
        <footer className="border-t border-[#1c1b19]/10 pt-12">
          <p className={MUTED}>Kind regards,</p>
          <p className="font-serif-editorial mt-2 text-5xl italic leading-tight sm:text-6xl">
            {siteConfig.shortName}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px]">
            <a href={`mailto:${siteConfig.email}`} className={`${LINK} break-all`}>
              {siteConfig.email}
            </a>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy address"
              className={`${MUTED} hover:text-[#1c1b19] ${FOCUS}`}
            />
          </div>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className={LINK}>
              GitHub
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className={LINK}>
              LinkedIn
            </a>
            <a href="/resume.pdf" download="Tusar-Imran-Full-stack-developer.pdf" className={LINK}>
              Résumé (PDF)
            </a>
          </p>
        </footer>
      </article>
    </div>
  );
}
