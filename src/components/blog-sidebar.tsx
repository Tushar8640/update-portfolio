import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import {
  focusRing,
  formatIndexDate,
  sectionTitle,
  surface,
  textLink,
} from "@/lib/design-tokens";

export function BlogSidebar({ currentSlug }: { currentSlug: string }) {
  const allPosts = getAllPosts();
  const currentPost = allPosts.find((p) => p.slug === currentSlug);

  const relatedPosts = currentPost
    ? allPosts
        .filter((p) => p.slug !== currentSlug)
        .filter((p) => p.tags.some((tag) => currentPost.tags.includes(tag)))
        .slice(0, 3)
    : [];

  const recentPosts = [...allPosts]
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const allTags = Array.from(new Set(allPosts.flatMap((p) => p.tags))).slice(0, 12);

  return (
    <aside className="space-y-4">
      {relatedPosts.length > 0 && (
        <div className={`${surface} p-4`}>
          <h3 className={`${sectionTitle} mb-3`}>Related</h3>
          <ul className="space-y-3">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={`block text-xs font-medium leading-snug text-[#171717] ${textLink}`}
                >
                  {post.title}
                </Link>
                <p className="mt-0.5 font-mono text-[11px] text-[#57534e]">
                  {post.readingMinutes} min read
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={`${surface} p-4`}>
        <h3 className={`${sectionTitle} mb-3`}>Recent</h3>
        <ul className="space-y-3">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className={`block text-xs font-medium leading-snug text-[#171717] ${textLink}`}
              >
                {post.title}
              </Link>
              <p className="mt-0.5 font-mono text-[11px] text-[#57534e]">
                {formatIndexDate(post.date)}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {allTags.length > 0 && (
        <div className={`${surface} p-4`}>
          <h3 className={`${sectionTitle} mb-3`}>Tags</h3>
          <div className="flex flex-wrap gap-1.5">
            {allTags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className={`rounded-full border border-[#e7e5e4] bg-[#fafaf9] px-2.5 py-0.5 font-mono text-[11px] text-[#57534e] transition-colors hover:border-[#c2410c] hover:text-[#c2410c] ${focusRing}`}
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className={`${surface} p-4`}>
        <h3 className={`${sectionTitle} mb-2.5`}>Navigate</h3>
        <ul className="space-y-1.5 font-mono text-xs text-[#57534e]">
          <li>
            <Link href="/blog" className={textLink}>
              All articles
            </Link>
          </li>
          <li>
            <Link href="/projects" className={textLink}>
              Projects archive
            </Link>
          </li>
          <li>
            <Link href="/contact" className={textLink}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
