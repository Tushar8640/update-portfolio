"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Heart, Monitor, Smartphone } from "lucide-react";
import { designVariants } from "@/lib/portfolio-data";
import { useDesignPick } from "@/components/designs/use-design-pick";
import { cn } from "@/lib/utils";

type Variant = (typeof designVariants)[number];
type Viewport = "desktop" | "mobile";

const VIEWPORTS: Record<Viewport, { w: number; h: number }> = {
  desktop: { w: 1440, h: 900 },
  mobile: { w: 390, h: 844 },
};

/** Card preview: the real page rendered in a scaled, non-interactive iframe. */
function LivePreview({ variant, viewport }: { variant: Variant; viewport: Viewport }) {
  const { w, h } = VIEWPORTS[viewport];
  // The card is 16:10; mobile previews are centred inside it at a matching height.
  const frameHeight = 225;
  const scale = frameHeight / h;
  return (
    <div
      className={cn("relative h-[225px] overflow-hidden", variant.bgPreview)}
      aria-hidden="true"
    >
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{ width: w, height: h, transform: `translateX(-50%) scale(${viewport === "desktop" ? 360 / w : scale})` }}
      >
        <iframe
          src={`/design/${variant.id}`}
          title={`${variant.name} preview`}
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none h-full w-full border-0"
        />
      </div>
    </div>
  );
}

export function DesignGallery() {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [pick, setPick] = useDesignPick();

  const togglePick = (id: string) => setPick(pick === id ? null : id);

  const picked = designVariants.find((v) => v.id === pick);

  return (
    <div className="min-h-screen bg-[#07080d] px-4 pt-16 pb-32 text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              {designVariants.length} portfolio concepts
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Choose a design
            </h1>
            <p className="max-w-2xl text-base text-zinc-300">
              Each card is a live preview of the real page. Open one to try it, then press{" "}
              <Heart className="inline size-4 -translate-y-px text-rose-400" /> to mark your pick.
              Your choice is saved in this browser.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Preview size"
            className="flex shrink-0 gap-1 self-start rounded-full border border-white/10 bg-white/[0.04] p-1 md:self-auto"
          >
            {(["desktop", "mobile"] as const).map((v) => {
              const Icon = v === "desktop" ? Monitor : Smartphone;
              return (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={viewport === v}
                  onClick={() => setViewport(v)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                    viewport === v ? "bg-white text-zinc-950" : "text-zinc-300 hover:text-white"
                  )}
                >
                  <Icon className="size-3.5" />
                  {v}
                </button>
              );
            })}
          </div>
        </header>

        {picked && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-400/30 bg-rose-400/10 px-5 py-4">
            <p className="text-sm text-zinc-100">
              Your pick: <strong className="font-semibold">#{picked.id.padStart(2, "0")} {picked.name}</strong>
            </p>
            <Link
              href={`/design/${picked.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-200 hover:text-white"
            >
              Open it <ArrowUpRight className="size-4" />
            </Link>
          </div>
        )}

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {designVariants.map((variant) => {
            const isPicked = pick === variant.id;
            return (
              <li
                key={variant.id}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-cyan-300",
                  isPicked
                    ? "border-rose-400/70 ring-2 ring-rose-400/40"
                    : "border-white/10 hover:border-white/25"
                )}
              >
                <LivePreview variant={variant} viewport={viewport} />

                <div className="flex items-start justify-between gap-3 border-t border-white/10 p-5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-zinc-400">
                        #{variant.id.padStart(2, "0")}
                      </span>
                      <span className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${variant.accent}`} />
                      <span className="text-[11px] font-medium text-zinc-300">{variant.tag}</span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-white">
                      {/* Stretched link: the whole card opens the design */}
                      <Link
                        href={`/design/${variant.id}`}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                      >
                        {variant.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-300">{variant.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePick(variant.id)}
                    aria-pressed={isPicked}
                    aria-label={isPicked ? `Unpick ${variant.name}` : `Pick ${variant.name}`}
                    className={cn(
                      "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
                      isPicked
                        ? "border-rose-400 bg-rose-500 text-white"
                        : "border-white/15 bg-white/5 text-zinc-300 hover:border-rose-400/60 hover:text-rose-300"
                    )}
                  >
                    {isPicked ? <Check className="size-4" /> : <Heart className="size-4" />}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
