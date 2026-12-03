"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Globe,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";

import { siteConfig } from "@/lib/site";
import type { Project } from "@/lib/projects";
import type { BlogPostMeta } from "@/lib/blog";
import { allTechStack, experiences, portfolioStats } from "@/lib/portfolio-data";
import {
  CopyEmailButton,
  GithubIcon,
  LinkedinIcon,
  LiveDhakaClock,
  prefersReducedMotion,
} from "@/components/designs/motion-primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  projects: Project[];
  posts: BlogPostMeta[];
};

const CARD_COLORS = [
  "bg-[#fff44f]",
  "bg-[#ff7eb6]",
  "bg-[#7ce8ff]",
  "bg-[#a7f3d0]",
  "bg-[#fed7aa]",
  "bg-[#ddd6fe]",
  "bg-[#fde047]",
] as const;

export function DesignFourBrutalist({ projects, posts }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTag, setSelectedTag] = useState<string>("ALL");

  const filterTags = ["ALL", "Next.js", "TypeScript", "GraphQL", "MongoDB", "PostgreSQL"];
  const visibleProjects =
    selectedTag === "ALL"
      ? projects
      : projects.filter((p) =>
          p.tags.some((t) => t.toLowerCase().includes(selectedTag.toLowerCase()))
        );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".d4-pop", {
        y: 36,
        scale: 0.92,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "back.out(1.6)",
      });

      gsap.from(".d4-scroll-card", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".d4-projects-section",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#fffdf5] text-black selection:bg-[#ff3e8a] selection:text-white pb-32 overflow-x-hidden"
    >
      {/* Subtle graph paper pattern */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Thick-Border Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b-[3px] border-black bg-[#fff44f]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2 border-[2.5px] border-black bg-white px-3 py-1 text-sm font-black uppercase tracking-tight shadow-[3px_3px_0_#000]"
          >
            <Zap className="size-4 fill-[#ff3e8a] text-black" />
            {siteConfig.shortName}
          </a>

          <nav className="hidden items-center gap-5 text-xs font-black uppercase tracking-wider md:flex">
            <a href="#projects" className="hover:underline decoration-[3px] underline-offset-4">
              Projects
            </a>
            <a href="#experience" className="hover:underline decoration-[3px] underline-offset-4">
              Experience
            </a>
            <a href="#blog" className="hover:underline decoration-[3px] underline-offset-4">
              Blog
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className="inline-flex items-center gap-1.5 border-[2.5px] border-black bg-white px-3.5 py-1.5 text-xs font-black uppercase shadow-[3px_3px_0_#000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
            >
              <Download className="size-3.5" />
              CV
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1 border-[2.5px] border-black bg-[#ff3e8a] px-3.5 py-1.5 text-xs font-black uppercase text-black shadow-[3px_3px_0_#000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              Hire Me!
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-16">
        {/* NEO-BRUTALIST HERO */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-8">
            <div className="d4-pop inline-flex -rotate-1 items-center gap-2 border-[3px] border-black bg-[#7ce8ff] px-4 py-1.5 text-xs font-black uppercase tracking-wider shadow-[4px_4px_0_#000]">
              <Sparkles className="size-4" />
              Available for Full-Stack Roles · Dhaka BST <LiveDhakaClock />
            </div>

            <h1 className="d4-pop text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
              I BUILD{" "}
              <span className="inline-block border-[3px] border-black bg-[#fff44f] px-3 py-0.5 shadow-[5px_5px_0_#000] rotate-1">
                FAST
              </span>{" "}
              FULL-STACK WEB APPS THAT{" "}
              <span className="inline-block border-[3px] border-black bg-[#ff7eb6] px-3 py-0.5 shadow-[5px_5px_0_#000] -rotate-1">
                SCALE!
              </span>
            </h1>

            <p className="d4-pop max-w-2xl border-[3px] border-black bg-white p-5 text-base font-medium leading-relaxed shadow-[6px_6px_0_#000] sm:text-lg">
              {siteConfig.description} Currently shipping real-time platforms &amp; NestJS
              microservices at <strong>StarConnect</strong> with ~100% Lighthouse scores.
            </p>

            <div className="d4-pop flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{ x: -3, y: -3 }}
                whileTap={{ x: 3, y: 3 }}
                href="#projects"
                className="inline-flex items-center gap-2 border-[3px] border-black bg-[#2563eb] px-7 py-3.5 text-sm font-black uppercase text-white shadow-[5px_5px_0_#000]"
              >
                See My Work
                <ArrowUpRight className="size-4" />
              </motion.a>
              <CopyEmailButton
                email={siteConfig.email}
                label="Copy Email"
                className="border-[3px] border-black bg-[#a7f3d0] px-6 py-3.5 text-sm font-black uppercase shadow-[5px_5px_0_#000] hover:-translate-x-0.5 hover:-translate-y-0.5"
              />
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center border-[3px] border-black bg-white px-4 py-3.5 shadow-[5px_5px_0_#000] hover:bg-[#fff44f]"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center border-[3px] border-black bg-white px-4 py-3.5 shadow-[5px_5px_0_#000] hover:bg-[#7ce8ff]"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>

          {/* Right Sticker Stats Stack */}
          <div className="d4-pop grid grid-cols-2 gap-4 lg:col-span-4">
            {portfolioStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                whileHover={{ rotate: i % 2 === 0 ? -2 : 2, scale: 1.04 }}
                className={`border-[3px] border-black p-5 shadow-[6px_6px_0_#000] ${CARD_COLORS[i]}`}
              >
                <div className="text-4xl font-black tracking-tight">
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="mt-1 text-xs font-extrabold uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CAUTION TAPE TECH MARQUEE */}
        <section className="my-16 -mx-4 border-y-[3px] border-black bg-black py-3.5 text-[#fff44f] overflow-hidden sm:mx-0 sm:border-[3px] sm:shadow-[6px_6px_0_#ff3e8a]">
          <div className="flex w-max animate-marquee items-center gap-6">
            {[...allTechStack, ...allTechStack].map((t, i) => (
              <span key={`${t}-${i}`} className="flex items-center gap-6 text-sm font-black uppercase tracking-widest">
                <span>{t}</span>
                <Star className="size-4 fill-[#ff3e8a] text-[#ff3e8a]" />
              </span>
            ))}
          </div>
        </section>

        {/* PROJECTS GRID */}
        <section id="projects" className="d4-projects-section mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block border-[2.5px] border-black bg-[#ff7eb6] px-3 py-0.5 text-xs font-black uppercase shadow-[3px_3px_0_#000]">
                Shipped Builds
              </span>
              <h2 className="mt-3 text-3xl font-black uppercase sm:text-5xl">
                Featured Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`border-[2.5px] border-black px-3.5 py-1.5 text-xs font-black uppercase shadow-[3px_3px_0_#000] transition-transform active:translate-x-0.5 active:translate-y-0.5 cursor-pointer ${
                    selectedTag === tag ? "bg-[#fff44f]" : "bg-white hover:bg-zinc-100"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                whileHover={{ x: -3, y: -3 }}
                className="d4-scroll-card flex flex-col justify-between border-[3px] border-black bg-white p-6 shadow-[7px_7px_0_#000]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`border-[2px] border-black px-2.5 py-0.5 text-xs font-black uppercase ${
                        CARD_COLORS[idx % CARD_COLORS.length]
                      }`}
                    >
                      #0{idx + 1}
                    </span>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border-[2px] border-black bg-black px-3 py-1 text-xs font-black uppercase text-white hover:bg-[#2563eb]"
                      >
                        Live <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-black leading-tight">{project.title}</h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-zinc-700">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="border-[2px] border-black bg-[#fffdf5] px-2 py-0.5 text-[11px] font-bold uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t-[2.5px] border-black pt-4 text-xs font-black uppercase">
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#2563eb]"
                    >
                      <Globe className="size-4" /> Demo
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#ff3e8a]"
                    >
                      <GithubIcon className="size-4" /> Code
                    </a>
                  )}
                  {project.frontendRepo && (
                    <a href={project.frontendRepo} target="_blank" rel="noreferrer" className="hover:underline">
                      Frontend
                    </a>
                  )}
                  {project.backendRepo && (
                    <a href={project.backendRepo} target="_blank" rel="noreferrer" className="hover:underline">
                      Backend
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mt-20">
          <span className="inline-block border-[2.5px] border-black bg-[#7ce8ff] px-3 py-0.5 text-xs font-black uppercase shadow-[3px_3px_0_#000]">
            Track Record
          </span>
          <h2 className="mt-3 text-3xl font-black uppercase sm:text-5xl">Experience</h2>

          <div className="mt-8 space-y-6">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="border-[3px] border-black bg-white p-6 shadow-[7px_7px_0_#000]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-black">{exp.role}</h3>
                    <p className="mt-1 text-sm font-bold text-zinc-700">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span
                    className={`border-[2.5px] border-black px-3 py-1 text-xs font-black uppercase ${
                      CARD_COLORS[idx % CARD_COLORS.length]
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm font-medium text-zinc-800">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* BLOG */}
        <section id="blog" className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-black uppercase sm:text-4xl">Latest Articles</h2>
            <Link
              href="/blog"
              className="border-[2.5px] border-black bg-[#fff44f] px-4 py-1.5 text-xs font-black uppercase shadow-[3px_3px_0_#000]"
            >
              All Posts →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`block border-[3px] border-black p-5 shadow-[6px_6px_0_#000] transition-transform hover:-translate-x-1 hover:-translate-y-1 ${
                  CARD_COLORS[(idx + 2) % CARD_COLORS.length]
                }`}
              >
                <div className="text-xs font-black uppercase opacity-75">
                  {post.date} · {post.readingMinutes} min
                </div>
                <h3 className="mt-2 text-lg font-black leading-snug">{post.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
