import Link from "next/link";
import { surface, textLink } from "@/lib/design-tokens";

export default function BlogPostNotFound() {
  return (
    <div className={`${surface} space-y-3 p-6`}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c2410c]">
        404 · Article not found
      </p>
      <h1 className="text-xl font-semibold tracking-tight text-[#171717]">
        This post does not exist
      </h1>
      <p className="text-sm text-[#57534e]">
        The article you’re looking for may have been moved or removed.
      </p>
      <div className="pt-2">
        <Link href="/blog" className={`font-mono text-xs ${textLink}`}>
          ← Back to all articles
        </Link>
      </div>
    </div>
  );
}
