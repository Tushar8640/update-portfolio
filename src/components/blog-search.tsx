"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import { focusRing, surface, textLink } from "@/lib/design-tokens";

export type BlogSearchItem = {
  slug: string;
  title: string;
  description?: string;
  date: string;
  isoDate: string;
  readingMinutes: number;
  tags: string[];
};

export function BlogSearch({
  posts,
  initialTag = null,
}: {
  posts: BlogSearchItem[];
  initialTag?: string | null;
}) {
  const [query, setQuery] = React.useState("");
  const [activeTag, setActiveTag] = React.useState<string | null>(initialTag);

  const topTags = React.useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) =>
      p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))
    );
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([tag]) => tag);
  }, [posts]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      const haystack = [p.title, p.description, p.tags.join(" ")]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, query, activeTag]);

  const chipClass = (selected: boolean) =>
    `cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${focusRing} ${
      selected
        ? "border-[#c2410c] bg-white font-medium text-[#c2410c]"
        : "border-[#e7e5e4] bg-white text-[#57534e] hover:bg-[#fafaf9] hover:text-[#171717]"
    }`;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#57534e]"
            aria-hidden="true"
          />
          <input
            id="blog-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, topic, or tag"
            className={`w-full rounded-md border border-[#e7e5e4] bg-white py-2 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#78716c] ${focusRing}`}
          />
        </div>

        {topTags.length > 0 && (
          <div role="group" aria-label="Filter posts by tag" className="flex flex-wrap gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              aria-pressed={activeTag === null}
              onClick={() => setActiveTag(null)}
              className={chipClass(activeTag === null)}
            >
              All
            </motion.button>
            {topTags.map((tag) => (
              <motion.button
                key={tag}
                type="button"
                whileTap={{ scale: 0.96 }}
                aria-pressed={activeTag === tag}
                onClick={() => setActiveTag((cur) => (cur === tag ? null : tag))}
                className={chipClass(activeTag === tag)}
              >
                #{tag}
              </motion.button>
            ))}
          </div>
        )}

        <p aria-live="polite" className="font-mono text-xs text-[#57534e]">
          Showing {filtered.length} of {posts.length} articles
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className={`${surface} px-6 py-10 text-center`}>
          <p className="text-sm text-[#171717]">No articles match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag(null);
            }}
            className={`mt-3 cursor-pointer text-sm font-medium ${textLink}`}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className={`${surface} overflow-x-auto`}>
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Blog posts index</caption>
            <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Date
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Article
                </th>
                <th
                  scope="col"
                  className="hidden px-4 py-2.5 font-medium md:table-cell"
                >
                  Tags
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
              {filtered.map((post) => (
                <tr
                  key={post.slug}
                  className="border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-[#57534e]">
                    <time dateTime={post.isoDate}>{post.date}</time>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className={`font-medium text-[#171717] ${textLink}`}
                    >
                      {post.title}
                    </Link>
                    {post.description && (
                      <p className="mt-1 line-clamp-2 max-w-xl text-xs leading-relaxed text-[#57534e]">
                        {post.description}
                      </p>
                    )}
                    <span className="mt-1 block font-mono text-xs text-[#57534e] sm:hidden">
                      {post.readingMinutes} min read
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 font-mono text-xs text-[#57534e] md:table-cell">
                    {post.tags.slice(0, 3).map((t) => `#${t}`).join(" · ") || "—"}
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-right font-mono text-xs tabular-nums text-[#57534e] sm:table-cell">
                    {post.readingMinutes} min
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
