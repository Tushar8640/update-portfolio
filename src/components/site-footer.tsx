"use client";

import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { focusRing, textLink } from "@/lib/design-tokens";
import { CopyEmailButton } from "@/components/motion-primitives";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#e7e5e4] pt-6 pb-16 text-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className={`break-all font-mono text-xs text-[#171717] ${textLink}`}
          >
            {siteConfig.email}
          </a>
          <CopyEmailButton
            email={siteConfig.email}
            label="Copy email"
            className={`rounded-md border border-[#e7e5e4] bg-white px-2.5 py-1 font-mono text-xs text-[#171717] hover:bg-[#fafaf9] ${focusRing}`}
          />
        </div>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#57534e]">
          <li>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-0.5 ${textLink}`}
            >
              GitHub
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-0.5 ${textLink}`}
            >
              LinkedIn
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="/resume.pdf"
              download="Tusar-Imran-Full-stack-developer.pdf"
              className={`inline-flex items-center gap-0.5 ${textLink}`}
            >
              Résumé PDF
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
