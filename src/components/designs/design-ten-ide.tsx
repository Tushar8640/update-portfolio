"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  FileCode2,
  FileJson,
  FileText,
  GitBranch,
  Globe,
  Terminal,
} from "lucide-react";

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

const FILES = [
  { id: "about", name: "about.ts", icon: FileCode2, color: "text-blue-400" },
  { id: "projects", name: "projects.tsx", icon: FileCode2, color: "text-cyan-400" },
  { id: "experience", name: "experience.json", icon: FileJson, color: "text-amber-400" },
  { id: "skills", name: "skills.yml", icon: FileText, color: "text-emerald-400" },
  { id: "blog", name: "articles.md", icon: FileText, color: "text-purple-400" },
] as const;

type FileId = (typeof FILES)[number]["id"];

const KW = "text-[#c586c0]";
const PROP = "text-[#9cdcfe]";
const STR = "text-[#ce9178]";
const NUM = "text-[#b5cea8]";

const ABOUT_LINES: React.ReactNode[] = [
  <>
    <span className={KW}>export const</span> <span className="text-[#4fc1ff]">developer</span>{" "}
    <span className="text-white">=</span> {"{"}
  </>,
  <>
    {"  "}<span className={PROP}>name</span>: <span className={STR}>&quot;{siteConfig.shortName}&quot;</span>,
  </>,
  <>
    {"  "}<span className={PROP}>role</span>:{" "}
    <span className={STR}>&quot;Software Engineer (Full Stack) @ StarConnect&quot;</span>,
  </>,
  <>
    {"  "}<span className={PROP}>location</span>:{" "}
    <span className={STR}>&quot;Dhaka, Bangladesh (Remote-ready)&quot;</span>,
  </>,
  <>
    {"  "}<span className={PROP}>lighthouseScore</span>: <span className={NUM}>100</span>,
  </>,
  <>
    {"  "}<span className={PROP}>email</span>: <span className={STR}>&quot;{siteConfig.email}&quot;</span>,
  </>,
  <>{"}"};</>,
];

export function DesignTenIDE({ projects, posts }: Props) {
  const [activeFile, setActiveFile] = useState<FileId>("about");

  return (
    <div className="min-h-screen bg-[#1e1e1e] text-[#d4d4d4] font-mono pb-28 flex flex-col">
      {/* VS Code Titlebar */}
      <header className="flex items-center justify-between border-b border-[#2d2d2d] bg-[#323233] px-4 py-2 text-xs text-[#cccccc]">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-[#ff5f56]" />
          <span className="size-3 rounded-full bg-[#ffbd2e]" />
          <span className="size-3 rounded-full bg-[#27c93f]" />
          <span className="ml-3 hidden sm:inline text-[#9cdcfe]">
            {siteConfig.shortName} — portfolio (Next.js 16.5)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className="inline-flex items-center gap-1 rounded bg-[#007acc] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1f8ad2]"
          >
            <Download className="size-3" /> resume.pdf
          </a>
        </div>
      </header>

      {/* Main Workbench */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row border-x border-[#2d2d2d]">
        {/* Left Explorer Sidebar */}
        <aside className="w-full shrink-0 border-b border-[#2d2d2d] bg-[#252526] md:w-60 md:border-r md:border-b-0">
          <div className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#bbbbbb]">
            Explorer
          </div>
          <div className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-white">
            <ChevronDown className="size-3.5" />
            <span>TUSAR-PORTFOLIO</span>
          </div>
          <div className="mt-1 flex flex-row overflow-x-auto md:flex-col px-2 pb-2 md:px-0">
            {FILES.map((file) => {
              const Icon = file.icon;
              const isActive = activeFile === file.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setActiveFile(file.id)}
                  className={`flex shrink-0 items-center gap-2 px-4 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#37373d] text-white"
                      : "text-[#cccccc] hover:bg-[#2a2d2e]"
                  }`}
                >
                  <Icon className={`size-3.5 ${file.color}`} />
                  <span>{file.name}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Links inside Sidebar */}
          <div className="hidden border-t border-[#2d2d2d] p-4 space-y-2 text-xs md:block">
            <div className="text-[10px] uppercase tracking-wider text-[#a0a0a0]">Quick Links</div>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#9cdcfe] hover:underline"
            >
              <GithubIcon className="size-3.5" /> github.com/Tushar8640
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#9cdcfe] hover:underline"
            >
              <LinkedinIcon className="size-3.5" /> linkedin/tusar-imran
            </a>
            <CopyEmailButton
              email={siteConfig.email}
              label="Copy Email"
              className="mt-2 w-full justify-center rounded bg-[#2d2d2d] px-3 py-1.5 text-[11px] text-white hover:bg-[#3c3c3c]"
            />
          </div>
        </aside>

        {/* Right Editor Pane */}
        <section className="flex flex-1 flex-col bg-[#1e1e1e]">
          {/* Open Editor Tabs */}
          <div className="flex overflow-x-auto border-b border-[#2d2d2d] bg-[#252526]">
            {FILES.map((file) => {
              const Icon = file.icon;
              const isActive = activeFile === file.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setActiveFile(file.id)}
                  className={`relative flex shrink-0 items-center gap-2 border-r border-[#2d2d2d] px-4 py-2.5 text-xs cursor-pointer ${
                    isActive
                      ? "bg-[#1e1e1e] text-white"
                      : "bg-[#2d2d2d] text-[#969696] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="d10-ide-tab-top"
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[#007acc]"
                    />
                  )}
                  <Icon className={`size-3.5 ${file.color}`} />
                  <span>{file.name}</span>
                </button>
              );
            })}
          </div>

          {/* Code / Interactive View Body */}
          <div className="flex-1 p-5 sm:p-8 overflow-y-auto">
            <AnimatePresence mode="wait">
              {activeFile === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="overflow-x-auto rounded-lg border border-[#2d2d2d] bg-[#181818] py-4 text-xs leading-7 sm:text-sm">
                    {ABOUT_LINES.map((line, i) => (
                      <div key={i} className="flex whitespace-pre">
                        <span className="w-12 shrink-0 select-none pr-4 text-right text-[#6e7681]">
                          {i + 1}
                        </span>
                        <span className="pr-5">{line}</span>
                      </div>
                    ))}
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-[#cccccc] max-w-2xl">
                    {siteConfig.description} Click the files in the Explorer sidebar (or tabs above)
                    to inspect shipped projects, work experience, tech stack, and technical articles.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveFile("projects")}
                      className="inline-flex items-center gap-2 rounded bg-[#007acc] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f8ad2] cursor-pointer"
                    >
                      Open projects.tsx <ArrowUpRight className="size-3.5" />
                    </button>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex items-center gap-2 rounded border border-[#3c3c3c] bg-[#252526] px-4 py-2 text-xs text-white hover:bg-[#323233]"
                    >
                      Send Email
                    </a>
                  </div>

                  {/* Workspace summary: fills the editor like VS Code's welcome view */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {portfolioStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg border border-[#2d2d2d] bg-[#252526] p-4"
                      >
                        <div className="text-2xl font-bold text-[#4fc1ff]">
                          {stat.value}
                          {stat.suffix}
                        </div>
                        <div className="mt-1 font-sans text-xs text-[#a0a0a0]">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="mb-3 text-[11px] uppercase tracking-wider text-[#a0a0a0]">
                      Recent — featured projects
                    </div>
                    <div className="divide-y divide-[#2d2d2d] overflow-hidden rounded-lg border border-[#2d2d2d] bg-[#181818]">
                      {projects.slice(0, 4).map((p) => (
                        <button
                          key={p.slug}
                          type="button"
                          onClick={() => setActiveFile("projects")}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs transition-colors hover:bg-[#2a2d2e] cursor-pointer"
                        >
                          <FileCode2 className="size-3.5 shrink-0 text-cyan-400" />
                          <span className="min-w-0 flex-1 truncate font-sans text-[#e5e5e5]">
                            {p.title}
                          </span>
                          <span className="hidden shrink-0 text-[#a0a0a0] sm:inline">
                            {p.tags.slice(0, 3).join(" · ")}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeFile === "projects" && (
                <motion.div
                  key="projects"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-4 md:grid-cols-2"
                >
                  {projects.map((p) => (
                    <div
                      key={p.slug}
                      className="flex flex-col justify-between rounded-lg border border-[#323233] bg-[#252526] p-5"
                    >
                      <div>
                        <div className="text-xs text-[#6a9955]">{`// ${p.slug}`}</div>
                        <h3 className="mt-1 font-sans text-lg font-bold text-[#dcdcaa]">
                          {p.title}
                        </h3>
                        <p className="mt-2 font-sans text-xs leading-relaxed text-[#cccccc]">
                          {p.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.tags.slice(0, 5).map((t) => (
                            <span
                              key={t}
                              className="rounded bg-[#1e1e1e] px-2 py-0.5 text-[10px] text-[#9cdcfe]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 flex gap-4 border-t border-[#323233] pt-3 text-xs">
                        {p.href && (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#4ec9b0] hover:underline"
                          >
                            <Globe className="size-3.5" /> live()
                          </a>
                        )}
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#ce9178] hover:underline"
                          >
                            <GithubIcon className="size-3.5" /> repo()
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeFile === "experience" && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-lg border border-[#323233] bg-[#252526] p-5 space-y-2"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="font-sans text-lg font-bold text-[#dcdcaa]">{exp.role}</h3>
                        <span className="text-xs text-[#b5cea8]">{exp.period}</span>
                      </div>
                      <div className="text-xs text-[#4ec9b0]">
                        {exp.company} · {exp.location}
                      </div>
                      <ul className="mt-2 space-y-1 font-sans text-xs text-[#cccccc] list-disc pl-5">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeFile === "skills" && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-4 md:grid-cols-3"
                >
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.title}
                      className="rounded-lg border border-[#323233] bg-[#252526] p-5"
                    >
                      <div className="text-xs font-bold text-[#c586c0]">{cat.title}:</div>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#9cdcfe]">
                        {cat.items.map((item) => (
                          <li key={item}>- {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeFile === "blog" && (
                <motion.div
                  key="blog"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {posts.slice(0, 6).map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="flex items-center justify-between gap-4 rounded-lg border border-[#323233] bg-[#252526] p-4 hover:border-[#007acc]"
                    >
                      <div>
                        <div className="font-sans text-sm font-semibold text-[#dcdcaa]">
                          # {post.title}
                        </div>
                        <div className="mt-1 text-[11px] text-[#6a9955]">
                          {post.date} · {post.readingMinutes} min read
                        </div>
                      </div>
                      <ArrowUpRight className="size-4 text-[#9cdcfe]" />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* VS Code Bottom Status Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-2 bg-[#007acc] px-4 py-1 text-[11px] text-white">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <GitBranch className="size-3" /> main*
              </span>
              <span className="inline-flex items-center gap-1">
                <Terminal className="size-3" /> 0 Errors
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span>TypeScript 6</span>
              <span>Next.js 16.5</span>
              <LiveDhakaClock />
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
