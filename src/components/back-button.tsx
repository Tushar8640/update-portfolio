"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { focusRing } from "@/lib/design-tokens";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-sm font-mono text-xs text-[#57534e] transition-colors hover:text-[#171717] ${focusRing}`}
    >
      <ArrowLeft
        className="size-3.5 transition-transform group-hover:-translate-x-0.5"
        aria-hidden="true"
      />
      <span>Back</span>
    </button>
  );
}
