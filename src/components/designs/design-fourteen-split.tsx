"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { experiences, portfolioStats, skillCategories } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Palette (contrast measured against sand #f4efe6 / paper #fbf8f2):
 * ink #22201c (~15:1), muted #5a554c (~6.9:1), olive #5f6b3a (~5:1).
 * Terracotta #b4532a is only 4.3:1 on sand, so text accents and buttons use
 * the darker #9a4422 (5.6:1 on sand, 6.5:1 white-on-terracotta).
 * #b4532a is kept for decorative accent bars only.
 */

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4422] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe6]";

const role = siteConfig.name.split("—")[1]?.trim() ?? "Full-Stack JS Developer";

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

function SectionHeading({ index, title, id }: { index: string; title: string; id?: string }) {
  return (
    <div className="mb-8 flex items-baseline gap-4 border-b border-[#22201c]/15 pb-3">
      <span className="font-mono text-xs text-[#9a4422]">{index}</span>
      <h2 id={id} className="font-serif-editorial text-4xl leading-none text-[#22201c] sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.href, label: "Live site" },
    { href: project.repo, label: "Source" },
    { href: project.frontendRepo, label: "Frontend repo" },
    { href: project.backendRepo, label: "Backend repo" },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));

  if (links.length === 0) return null;

  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${l.label} for ${project.title} (opens in a new tab)`}
          className={`inline-flex items-center gap-1 rounded-sm text-sm font-medium text-[#9a4422] underline-offset-4 hover:underline ${focusRing}`}
        >
          {l.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function DesignFourteenSplit({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id as SectionId);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d14-intro", {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power2.out",
      });

      gsap.utils.toArray<HTMLElement>(".d14-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: containerRef }
  );

  const latestPosts = posts.slice(0, 3);

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-x-clip bg-[#f4efe6] pb-32 text-[#22201c] selection:bg-[#9a4422] selection:text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        {/* LEFT: identity column (sticky on desktop) */}
        <aside className="min-w-0 border-b border-[#22201c]/15 px-6 pt-12 pb-10 sm:px-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[40%] lg:shrink-0 lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-r lg:border-b-0 lg:py-14">
          <div>
            <p className="d14-intro font-mono text-xs tracking-widest text-[#5f6b3a] uppercase">
              Based in {siteConfig.location}
            </p>
            <h1 className="d14-intro mt-4 font-serif-editorial text-6xl leading-[0.95] break-words text-[#22201c] sm:text-7xl">
              {siteConfig.shortName}
            </h1>
            <p className="d14-intro mt-4 text-lg font-medium text-[#9a4422]">{role}</p>
            <p className="d14-intro mt-3 max-w-sm text-[15px] leading-relaxed text-[#5a554c]">
              {siteConfig.description}
            </p>

            <nav aria-label="Page sections" className="d14-intro mt-8 lg:mt-10">
              <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
                {SECTIONS.map((s, i) => {
                  const isActive = active === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-center gap-3 rounded-sm py-1.5 text-sm transition-colors ${focusRing} ${
                          isActive ? "text-[#22201c]" : "text-[#5a554c] hover:text-[#22201c]"
                        }`}
                      >
                        <span className="hidden w-6 font-mono text-xs lg:inline">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          aria-hidden="true"
                          className={`hidden h-px transition-all duration-300 lg:block ${
                            isActive ? "w-12 bg-[#b4532a]" : "w-6 bg-[#5a554c]/50 group-hover:w-10"
                          }`}
                        />
                        <span className={isActive ? "font-semibold" : ""}>{s.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="d14-intro mt-10">
            <dl className="mb-8 hidden grid-cols-2 gap-3 lg:grid">
              {portfolioStats.map((s) => (
                <div key={s.label} className="min-w-0 rounded-lg border border-[#22201c]/10 bg-[#fbf8f2] p-3">
                  <dt className="text-xs text-[#5a554c]">{s.label}</dt>
                  <dd className="font-serif-editorial text-3xl text-[#22201c]">
                    {s.value}
                    {s.suffix}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/resume.pdf"
                download="Tusar-Imran-Full-stack-developer.pdf"
                className={`inline-flex items-center gap-2 rounded-full bg-[#9a4422] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7f381c] ${focusRing}`}
              >
                <Download className="size-4" aria-hidden="true" /> Résumé
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`inline-flex items-center gap-2 rounded-full border border-[#22201c]/25 px-5 py-2.5 text-sm font-medium text-[#22201c] transition-colors hover:border-[#9a4422] hover:text-[#9a4422] ${focusRing}`}
              >
                <Mail className="size-4" aria-hidden="true" /> Email me
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className={`rounded-full p-2.5 text-[#5a554c] transition-colors hover:text-[#22201c] ${focusRing}`}
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className={`rounded-full p-2.5 text-[#5a554c] transition-colors hover:text-[#22201c] ${focusRing}`}
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </aside>

        {/* RIGHT: scrolling content */}
        <main className="min-w-0 flex-1 space-y-24 px-6 py-14 sm:px-10 lg:py-20">
          <section id="about" aria-labelledby="d14-about-h" className="d14-reveal scroll-mt-8">
            <SectionHeading index="01" title="About" id="d14-about-h" />
            <p className="font-serif-editorial text-3xl leading-snug text-[#22201c] sm:text-4xl">
              {experiences[0]?.summary}
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-[#5a554c]">
              Currently {experiences[0]?.role} at {experiences[0]?.company}.{" "}
              {experiences[0]?.highlights[1]}.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-3 lg:hidden">
              {portfolioStats.map((s) => (
                <div key={s.label} className="min-w-0 rounded-lg border border-[#22201c]/10 bg-[#fbf8f2] p-3">
                  <dt className="text-xs text-[#5a554c]">{s.label}</dt>
                  <dd className="font-serif-editorial text-3xl text-[#22201c]">
                    {s.value}
                    {s.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="projects" className="scroll-mt-8">
            <SectionHeading index="02" title="Selected projects" />
            <ul className="space-y-6">
              {projects.map((project) => (
                <motion.li
                  key={project.slug}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="d14-reveal relative min-w-0 overflow-hidden rounded-xl border border-[#22201c]/10 bg-[#fbf8f2] p-6 pl-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#b4532a]" />
                  <h3 className="text-xl font-semibold text-[#22201c]">{project.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#5a554c]">{project.description}</p>
                  {project.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-[#22201c]">
                      {project.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#5f6b3a]" />
                          <span className="min-w-0">{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {project.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[#5f6b3a]/30 bg-[#f4efe6] px-2.5 py-0.5 text-xs text-[#5f6b3a]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <ProjectLinks project={project} />
                </motion.li>
              ))}
            </ul>
          </section>

          <section id="experience" className="scroll-mt-8">
            <SectionHeading index="03" title="Experience" />
            <ol className="space-y-8">
              {experiences.map((exp) => (
                <li key={exp.id} className="d14-reveal grid min-w-0 gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="font-mono text-xs leading-6 text-[#5a554c]">{exp.period}</p>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#22201c]">
                      {exp.role} <span className="text-[#9a4422]">· {exp.company}</span>
                    </h3>
                    <p className="text-sm text-[#5a554c]">{exp.location}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#22201c]">{exp.summary}</p>
                    <p className="mt-2 text-xs text-[#5f6b3a]">{exp.stack.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="skills" className="scroll-mt-8">
            <SectionHeading index="04" title="Skills" />
            <div className="grid gap-6 sm:grid-cols-3">
              {skillCategories.map((cat) => (
                <div key={cat.title} className="d14-reveal min-w-0">
                  <h3 className="mb-3 text-sm font-semibold text-[#9a4422]">{cat.title}</h3>
                  <ul className="space-y-1.5 text-sm text-[#22201c]">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="writing" className="scroll-mt-8">
            <SectionHeading index="05" title="Writing" />
            {latestPosts.length === 0 ? (
              <p className="text-[#5a554c]">New articles are on the way.</p>
            ) : (
              <ul className="divide-y divide-[#22201c]/10 border-y border-[#22201c]/10">
                {latestPosts.map((post) => (
                  <li key={post.slug} className="d14-reveal">
                    <Link
                      href={`/blog/${post.slug}`}
                      className={`group flex min-w-0 flex-col gap-1 rounded-sm py-5 sm:flex-row sm:items-baseline sm:gap-6 ${focusRing}`}
                    >
                      <span className="shrink-0 font-mono text-xs text-[#5a554c] sm:w-28">{post.date}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-[#22201c] transition-colors group-hover:text-[#9a4422]">
                          {post.title}
                        </span>
                        {post.description && (
                          <span className="mt-1 line-clamp-2 block text-sm text-[#5a554c]">
                            {post.description}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 text-xs text-[#5a554c]">{post.readingMinutes} min read</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/blog"
              className={`mt-5 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-[#9a4422] underline-offset-4 hover:underline ${focusRing}`}
            >
              All articles <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </section>

          <section id="contact" className="scroll-mt-8">
            <SectionHeading index="06" title="Get in touch" />
            <div className="d14-reveal rounded-xl border border-[#22201c]/10 bg-[#fbf8f2] p-6 sm:p-8">
              <p className="max-w-xl leading-relaxed text-[#5a554c]">
                Open to full-stack roles and collaborations. The quickest way to reach me is by email.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`mt-4 block rounded-sm font-serif-editorial text-2xl break-all text-[#22201c] underline decoration-[#b4532a] decoration-2 underline-offset-4 hover:text-[#9a4422] sm:text-3xl ${focusRing}`}
              >
                {siteConfig.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className={`inline-flex items-center gap-2 rounded-full bg-[#9a4422] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7f381c] ${focusRing}`}
                >
                  <Mail className="size-4" aria-hidden="true" /> Send an email
                </a>
                <CopyEmailButton
                  email={siteConfig.email}
                  label="Copy email"
                  className={`rounded-full border border-[#22201c]/25 px-5 py-2.5 text-sm font-medium text-[#22201c] hover:border-[#9a4422] hover:text-[#9a4422] ${focusRing}`}
                />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
