"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { designVariants } from "@/lib/portfolio-data";
import { useDesignPick, useIsEmbedded } from "@/components/designs/use-design-pick";
import { cn } from "@/lib/utils";

export function DesignSwitcher() {
  const pathname = usePathname();
  const embedded = useIsEmbedded();
  const navRef = useRef<HTMLElement>(null);

  // With many designs the bar scrolls sideways on phones: keep the current one visible.
  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    active?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname, embedded]);
  const [pick] = useDesignPick();

  const match = pathname.match(/^\/design\/(\d+)$/);
  const currentNum = match ? Number(match[1]) : null;
  const total = designVariants.length;

  const prevHref =
    currentNum === null
      ? `/design/${total}`
      : currentNum <= 1
        ? "/"
        : `/design/${currentNum - 1}`;

  const nextHref =
    currentNum === null
      ? "/design/1"
      : currentNum >= total
        ? "/"
        : `/design/${currentNum + 1}`;

  if (embedded) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-[100] -translate-x-1/2 px-3 w-full max-w-[96vw] flex justify-center pointer-events-none">
      <motion.nav
        ref={navRef}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.15 }}
        aria-label="Portfolio Design Switcher"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/90 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl max-w-full overflow-x-auto"
      >
        <Link
          href="/design"
          title={`All ${total} designs`}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors",
            pathname === "/design"
              ? "bg-cyan-400 text-zinc-950 font-semibold"
              : "text-zinc-300 hover:bg-white/10 hover:text-white"
          )}
        >
          <LayoutGrid className="size-3.5" />
          <span className="hidden sm:inline">All</span>
        </Link>

        <Link
          href={prevHref}
          aria-label="Previous design"
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="size-4" />
        </Link>

        <Link
          href="/"
          title="Original Portfolio"
          className={cn(
            "relative flex shrink-0 items-center rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors",
            pathname === "/" ? "text-zinc-950 font-bold" : "text-zinc-400 hover:text-white"
          )}
        >
          {pathname === "/" && (
            <motion.span
              layoutId="design-switcher-active-pill"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute inset-0 rounded-full bg-white"
            />
          )}
          <span className="relative z-10">00</span>
        </Link>

        {designVariants.map((variant) => {
          const href = `/design/${variant.id}`;
          const isActive = pathname === href;
          return (
            <Link
              key={variant.id}
              href={href}
              title={`Design ${variant.id}: ${variant.name}${pick === variant.id ? " (your pick)" : ""}`}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors",
                isActive ? "text-zinc-950 font-bold" : "text-zinc-400 hover:text-white"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="design-switcher-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <span className="relative z-10">{variant.id.padStart(2, "0")}</span>
              {pick === variant.id && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 right-0.5 z-10 size-1.5 rounded-full bg-rose-400"
                />
              )}
            </Link>
          );
        })}

        <Link
          href={nextHref}
          aria-label="Next design"
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="size-4" />
        </Link>
      </motion.nav>
    </div>
  );
}
