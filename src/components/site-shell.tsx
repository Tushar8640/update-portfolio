"use client";

import { MotionConfig } from "framer-motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5f5f4] font-sans text-[#171717] selection:bg-[#171717] selection:text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SiteHeader />
          <main className="py-8">{children}</main>
          <SiteFooter />
        </div>
      </div>
    </MotionConfig>
  );
}
