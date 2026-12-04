import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { experiences, skillCategories } from "@/lib/portfolio-data";
import { siteConfig } from "@/lib/site";
import {
  focusRing,
  sectionTitle,
  surface,
  textLink,
} from "@/lib/design-tokens";
import { PageReveal } from "@/components/motion-primitives";
import { ExperienceTable } from "@/components/experience-table";

export const metadata = {
  title: "About",
  description: "About Tusar Imran — Full-Stack JavaScript Developer.",
};

const principles = [
  {
    index: "01",
    title: "Clarify scope first",
    detail: "Align on constraints, edge cases, and acceptance criteria before writing code.",
  },
  {
    index: "02",
    title: "Ship the smallest right slice",
    detail: "Build a clean, working end-to-end version early, then iterate with real feedback.",
  },
  {
    index: "03",
    title: "Performance & accessibility as defaults",
    detail: "Fast loads, semantic HTML, keyboard focus states, and maintainable TypeScript.",
  },
  {
    index: "04",
    title: "Clear handoff",
    detail: "Deliver every milestone with a concise summary, tradeoffs, and clear next steps.",
  },
] as const;

export default function AboutPage() {
  return (
    <PageReveal className="space-y-12">
      <header data-reveal className="max-w-2xl space-y-3">
        <p className={sectionTitle}>Profile</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
          About
        </h1>
        <p className="text-sm leading-relaxed text-[#57534e]">
          I’m {siteConfig.shortName}, a product-minded Full-Stack JavaScript Developer
          based in Dhaka, Bangladesh. I design and build fast, maintainable web
          applications across the full stack—from accessible React &amp; Next.js
          interfaces to event-driven NestJS &amp; PostgreSQL backends.
        </p>
        <div className="flex flex-wrap gap-3 pt-1 text-xs font-mono">
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className={`inline-flex items-center gap-1 rounded-md border border-[#171717] bg-[#171717] px-3 py-1.5 text-white transition-colors hover:bg-[#292524] ${focusRing}`}
          >
            Download Résumé PDF
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className={`inline-flex items-center rounded-md border border-[#e7e5e4] bg-white px-3 py-1.5 text-[#171717] transition-colors hover:bg-[#fafaf9] ${focusRing}`}
          >
            Contact me
          </Link>
        </div>
      </header>

      {/* Experience (Expanded) */}
      <section data-reveal aria-labelledby="about-exp" className="space-y-4">
        <h2 id="about-exp" className={sectionTitle}>
          Experience
        </h2>
        <ExperienceTable experiences={experiences} defaultExpandAll />
      </section>

      {/* Skills */}
      <section data-reveal aria-labelledby="about-skills" className="space-y-4">
        <h2 id="about-skills" className={sectionTitle}>
          Skills &amp; Stack
        </h2>
        <dl className={`${surface} divide-y divide-[#e7e5e4]`}>
          {skillCategories.map((c) => (
            <div
              key={c.title}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4"
            >
              <dt className="text-sm font-medium text-[#171717]">{c.title}</dt>
              <dd className="text-sm text-[#57534e]">{c.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How I work */}
      <section data-reveal aria-labelledby="about-work" className="space-y-4">
        <h2 id="about-work" className={sectionTitle}>
          How I work
        </h2>
        <div className={`${surface} divide-y divide-[#e7e5e4]`}>
          {principles.map((p) => (
            <div
              key={p.index}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[3rem_12rem_1fr] sm:items-baseline sm:gap-4"
            >
              <span className="font-mono text-xs tabular-nums text-[#c2410c]">
                {p.index}
              </span>
              <h3 className="text-sm font-medium text-[#171717]">{p.title}</h3>
              <p className="text-sm text-[#57534e]">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <p data-reveal className="text-xs font-mono text-[#57534e]">
        Want to see shipped systems? Browse the{" "}
        <Link href="/projects" className={textLink}>
          Projects archive
        </Link>{" "}
        or read my{" "}
        <Link href="/blog" className={textLink}>
          engineering notes
        </Link>
        .
      </p>
    </PageReveal>
  );
}
