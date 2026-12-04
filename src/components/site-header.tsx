"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { focusRing, textLink } from "@/lib/design-tokens";
import { LiveDhakaClock } from "@/components/motion-primitives";

const navItems = [
  { href: "/", label: "Index" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const role = siteConfig.name.split(" — ")[1] ?? siteConfig.description;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-[#e7e5e4] py-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className={`inline-block rounded-sm text-xl font-semibold tracking-tight text-[#171717] transition-colors hover:text-[#c2410c] ${focusRing}`}
          >
            {siteConfig.shortName}
          </Link>
          <p className="mt-1 text-sm text-[#57534e]">{role}</p>
          <p className="mt-1 font-mono text-xs text-[#57534e]">
            Dhaka, Bangladesh · <LiveDhakaClock />
          </p>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors ${focusRing} ${
                  active
                    ? "font-medium text-[#171717]"
                    : "text-[#57534e] hover:text-[#171717]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#c2410c]"
                  />
                )}
              </Link>
            );
          })}
          <a
            href="/resume.pdf"
            download="Tusar-Imran-Full-stack-developer.pdf"
            className={`inline-flex items-center gap-0.5 font-mono text-xs text-[#57534e] ${textLink}`}
          >
            Résumé
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
