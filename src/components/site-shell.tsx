"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AnimatedBackground } from "@/components/animated-background";
import { DesignSwitcher } from "@/components/designs/design-switcher";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDesignShowcase = pathname.startsWith("/design");

  if (isDesignShowcase) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen relative">
          {children}
          <DesignSwitcher />
        </div>
      </MotionConfig>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative pb-16">
      <AnimatedBackground />
      <div className="relative z-10">
        <SiteHeader />
        <main className="mx-auto max-w-5xl px-4 py-10 sm:py-12 md:py-16">
          {children}
        </main>
        <SiteFooter />
      </div>
      <DesignSwitcher />
    </div>
  );
}
