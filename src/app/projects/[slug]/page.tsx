import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { projects, type Project } from "@/lib/projects";
import { focusRing, sectionTitle, surface, textLink } from "@/lib/design-tokens";
import { PageReveal } from "@/components/motion-primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.description };
}

function linksOf(p: Project) {
  return [
    { label: "Live site", url: p.href },
    { label: "Source code", url: p.repo },
    { label: "Frontend repo", url: p.frontendRepo },
    { label: "Backend repo", url: p.backendRepo },
  ].filter((l): l is { label: string; url: string } => Boolean(l.url));
}

const tagClass =
  "rounded border border-[#d6d3d1] bg-[#fafaf9] px-2.5 py-1 font-mono text-xs font-bold text-[#171717]";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const links = linksOf(project);
  const shots = project.screenshots ?? [];
  const contain = project.imageFit === "contain";

  return (
    <PageReveal className="space-y-10">
      <div data-reveal>
        <Link
          href="/projects"
          className={`group inline-flex items-center gap-1.5 rounded-sm font-mono text-xs text-[#57534e] transition-colors hover:text-[#171717] ${focusRing}`}
        >
          <ArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          All projects
        </Link>
      </div>

      <header data-reveal className="space-y-5">
        <p className={sectionTitle}>
          Project {String(index + 1).padStart(2, "0")} of{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#171717]">
          {project.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#57534e]">
          {project.description}
        </p>
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-3">
            {links.map((l, i) => (
              <li key={l.label}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                    i === 0
                      ? "border-[#171717] bg-[#171717] text-white hover:border-[#c2410c] hover:bg-[#c2410c]"
                      : "border-[#d6d3d1] bg-white text-[#171717] hover:bg-[#fafaf9]"
                  }`}
                >
                  {l.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div
        data-reveal
        className={`${surface} relative aspect-[16/9] overflow-hidden bg-[#f5f5f4]`}
      >
        <Image
          src={project.image}
          alt={`Cover image of ${project.title}`}
          fill
          priority
          sizes="(min-width: 1024px) 960px, 100vw"
          unoptimized={project.image.endsWith(".svg")}
          className={`${contain ? "object-contain p-8" : "object-cover"} ${
            project.imagePosition === "center" ? "object-center" : "object-top"
          }`}
        />
      </div>

      <div data-reveal className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px]">
        <section aria-labelledby="pd-highlights" className="space-y-3">
          <h2 id="pd-highlights" className={sectionTitle}>
            Highlights
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#171717]">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pd-stack" className="space-y-3">
          <h2 id="pd-stack" className={sectionTitle}>
            Tech stack
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className={tagClass}>
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {shots.length > 0 && (
        <section data-reveal aria-labelledby="pd-shots" className="space-y-4">
          <h2 id="pd-shots" className={sectionTitle}>
            Screenshots
          </h2>
          <ul className="grid grid-cols-2 items-start gap-4 md:grid-cols-3">
            {shots.map((s) => {
              const wide = s.width > s.height;
              return (
                <li
                  key={s.src}
                  className={`${surface} overflow-hidden ${
                    wide ? "col-span-2 md:col-span-3" : ""
                  }`}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes={wide ? "(min-width: 1024px) 960px, 100vw" : "(min-width: 768px) 310px, 50vw"}
                    className="h-auto w-full"
                  />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <nav
        data-reveal
        aria-label="More projects"
        className="grid gap-3 border-t border-[#e7e5e4] pt-6 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className={`${surface} group flex flex-col gap-1 p-4 transition-colors hover:bg-[#fafaf9] ${focusRing}`}
          >
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#57534e]">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
            </span>
            <span className="text-sm font-medium group-hover:text-[#c2410c]">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className={`${surface} group flex flex-col items-end gap-1 p-4 text-right transition-colors hover:bg-[#fafaf9] ${focusRing}`}
          >
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[#57534e]">
              Next <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium group-hover:text-[#c2410c]">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
      <p className="sr-only">
        <Link href="/projects" className={textLink}>
          Back to all projects
        </Link>
      </p>
    </PageReveal>
  );
}
