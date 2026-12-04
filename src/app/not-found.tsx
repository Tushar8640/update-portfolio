import Link from "next/link";
import { surface, textLink } from "@/lib/design-tokens";

export default function NotFound() {
  return (
    <div className={`${surface} space-y-3 p-6`}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c2410c]">
        404 · Page not found
      </p>
      <h1 className="text-xl font-semibold tracking-tight text-[#171717]">
        This page does not exist
      </h1>
      <p className="text-sm text-[#57534e]">
        The route you’re looking for isn’t here. Return to the main index to browse
        projects, experience, and writing.
      </p>
      <div className="pt-2">
        <Link href="/" className={`font-mono text-xs ${textLink}`}>
          ← Back to index
        </Link>
      </div>
    </div>
  );
}
