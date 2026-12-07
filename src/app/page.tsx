import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import { experiences, skillCategories } from "@/lib/portfolio-data";
import {
  formatIndexDate,
  sectionTitle,
  surface,
  textLink,
} from "@/lib/design-tokens";
import { PageReveal } from "@/components/motion-primitives";
import { ProjectsIndex } from "@/components/projects-index";
import { ExperienceTable } from "@/components/experience-table";

export default function Home() {
  const latestPosts = [...getAllPosts()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <PageReveal className="space-y-14">
      {/* Intro summary */}
      <section data-reveal aria-label="Introduction" className="max-w-2xl space-y-3">
        <p className="text-sm leading-relaxed text-[#57534e]">
          {siteConfig.description}
        </p>
        <p className="font-mono text-xs text-[#57534e]">
          Currently at <span className="text-[#171717]">StarConnect</span> · Open to
          select product engineering &amp; full-stack collaborations.{" "}
          <Link href="/contact" className={`text-[#c2410c] ${textLink}`}>
            Get in touch
          </Link>
        </p>
      </section>

      {/* Experience (Top) */}
      <section data-reveal aria-labelledby="home-exp" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="home-exp" className={sectionTitle}>
            Experience
          </h2>
          <Link href="/about" className={`font-mono text-xs text-[#57534e] ${textLink}`}>
            Full profile
          </Link>
        </div>
        <ExperienceTable experiences={experiences} />
      </section>

      {/* Projects Index */}
      <section data-reveal aria-labelledby="home-work" className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="home-work" className={sectionTitle}>
            Index of work
          </h2>
          <Link href="/projects" className={`font-mono text-xs text-[#57534e] ${textLink}`}>
            Full archive
          </Link>
        </div>
        <ProjectsIndex
          projects={projects.filter((p) => p.featured)}
          idPrefix="home"
        />
        <div className="pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#171717] bg-[#171717] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#c2410c] hover:border-[#c2410c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2410c] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            All projects ({projects.length})
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section data-reveal aria-labelledby="home-skills" className="space-y-4">
        <h2 id="home-skills" className={sectionTitle}>
          Skills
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

      {/* Latest Writing */}
      {latestPosts.length > 0 && (
        <section data-reveal aria-labelledby="home-writing" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="home-writing" className={sectionTitle}>
              Writing
            </h2>
            <Link href="/blog" className={`font-mono text-xs text-[#57534e] ${textLink}`}>
              All posts
            </Link>
          </div>
          <div className={`${surface} overflow-x-auto`}>
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Latest five blog posts</caption>
              <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Date
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-medium">
                    Title
                  </th>
                  <th
                    scope="col"
                    className="hidden px-4 py-2.5 text-right font-medium sm:table-cell"
                  >
                    Read time
                  </th>
                </tr>
              </thead>
              <tbody>
                {latestPosts.map((post) => (
                  <tr
                    key={post.slug}
                    className="border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-[#57534e]">
                      <time dateTime={post.date}>{formatIndexDate(post.date)}</time>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/blog/${post.slug}`} className={textLink}>
                        {post.title}
                      </Link>
                      <span className="mt-1 block font-mono text-xs text-[#57534e] sm:hidden">
                        {post.readingMinutes} min read
                      </span>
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
    </PageReveal>
  );
}
