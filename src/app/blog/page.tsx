import { BlogSearch } from "@/components/blog-search";
import { PageReveal } from "@/components/motion-primitives";
import { getAllPosts } from "@/lib/blog";
import { formatIndexDate, sectionTitle } from "@/lib/design-tokens";

export const metadata = {
  title: "Writing",
  description: "Notes on shipping real-world web apps.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;

  const posts = [...getAllPosts()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      date: formatIndexDate(p.date),
      isoDate: p.date,
      readingMinutes: p.readingMinutes,
      tags: p.tags ?? [],
    }));

  return (
    <PageReveal className="space-y-8">
      <header data-reveal className="max-w-2xl space-y-2">
        <p className={sectionTitle}>Writing</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
          Engineering Notes
        </h1>
        <p className="text-sm leading-relaxed text-[#57534e]">
          Short, practical notes on TypeScript, Next.js, backend systems, and shipping
          reliable web applications.
        </p>
      </header>

      <section data-reveal aria-label="Articles index">
        <BlogSearch posts={posts} initialTag={tag ?? null} />
      </section>
    </PageReveal>
  );
}
