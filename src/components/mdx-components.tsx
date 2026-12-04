import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { CodeBlock, InlineCode } from "./code-block";
import { textLink } from "@/lib/design-tokens";

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mt-8 mb-3 text-2xl font-semibold tracking-tight text-[#171717]">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-8 mb-3 border-b border-[#e7e5e4] pb-2 text-xl font-semibold tracking-tight text-[#171717]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-6 mb-2 text-lg font-semibold tracking-tight text-[#171717]">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-4 mb-2 text-base font-semibold tracking-tight text-[#171717]">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="my-4 text-[15px] leading-relaxed text-[#292524]">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-1.5 pl-5 text-[15px] text-[#292524]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-1.5 pl-5 text-[15px] text-[#292524]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-4 rounded-r border-l-2 border-[#c2410c] bg-[#fafaf9] py-2 pl-4 italic text-[#57534e]">
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => {
    const isInline = !className;
    if (isInline) {
      return <InlineCode>{children}</InlineCode>;
    }
    return (
      <CodeBlock className={className}>
        {String(children).replace(/\n$/, "")}
      </CodeBlock>
    );
  },
  pre: ({ children }) => <>{children}</>,
  strong: ({ children }) => (
    <strong className="font-semibold text-[#171717]">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-[#292524]">{children}</em>,
  a: ({ href, children }) => {
    if (!href) return <span>{children}</span>;
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`break-words font-medium text-[#c2410c] ${textLink}`}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={`break-words font-medium text-[#c2410c] ${textLink}`}
      >
        {children}
      </Link>
    );
  },
};
