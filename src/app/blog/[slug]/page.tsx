import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";

import { mdxComponents } from "@/components/mdx-components";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { formatIndexDate, surface } from "@/lib/design-tokens";
import { BackButton } from "@/components/back-button";
import { BlogSidebar } from "@/components/blog-sidebar";
import { PageReveal } from "@/components/motion-primitives";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = getPostBySlug(slug);
    return {
      title: meta.title,
      description: meta.description,
    };
  } catch {
    return {
      title: "Post not found",
    };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const compiled = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
    },
  });

  return (
    <PageReveal className="space-y-6">
      <div data-reveal>
        <BackButton />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_230px]">
        {/* Main Article */}
        <article
          data-reveal
          className={`${surface} min-w-0 p-5 sm:p-8`}
        >
          <header className="mb-8 space-y-3 border-b border-[#e7e5e4] pb-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#57534e]">
              <time dateTime={post.meta.date}>
                {formatIndexDate(post.meta.date)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.meta.readingMinutes} min read</span>
              {post.meta.tags.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <div className="flex flex-wrap gap-1.5">
                    {post.meta.tags.map((tag) => (
                      <span key={tag} className="text-[#c2410c]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <h1 className="text-2xl font-semibold leading-snug tracking-tight text-[#171717] sm:text-3xl">
              {post.meta.title}
            </h1>

            {post.meta.description && (
              <p className="text-sm leading-relaxed text-[#57534e] sm:text-base">
                {post.meta.description}
              </p>
            )}
          </header>

          <div className="min-w-0">{compiled.content}</div>
        </article>

        {/* Minimal Sidebar */}
        <div data-reveal className="lg:sticky lg:top-8 lg:self-start">
          <BlogSidebar currentSlug={slug} />
        </div>
      </div>
    </PageReveal>
  );
}
