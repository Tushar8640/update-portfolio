import { projects } from "@/lib/projects";
import { sectionTitle } from "@/lib/design-tokens";
import { PageReveal } from "@/components/motion-primitives";
import { ProjectsIndex } from "@/components/projects-index";

export const metadata = {
  title: "Projects",
  description: "Selected projects and full-stack engineering work.",
};

export default function ProjectsPage() {
  return (
    <PageReveal className="space-y-8">
      <header data-reveal className="max-w-2xl space-y-2">
        <p className={sectionTitle}>Archive</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
          Projects
        </h1>
        <p className="text-sm leading-relaxed text-[#57534e]">
          Selected full-stack work across real-time platforms, multi-tenant dashboards,
          GraphQL tooling, and scalable backend services. Hover any row to preview or
          click a title for architecture highlights.
        </p>
      </header>

      <section data-reveal aria-label="Projects table">
        <ProjectsIndex projects={projects} idPrefix="projects" pageSize={8} />
      </section>
    </PageReveal>
  );
}
