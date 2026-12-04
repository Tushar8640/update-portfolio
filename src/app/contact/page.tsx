import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import {
  focusRing,
  sectionTitle,
  surface,
  textLink,
} from "@/lib/design-tokens";
import { CopyEmailButton, PageReveal } from "@/components/motion-primitives";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Tusar Imran.",
};

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/Tushar8640",
    href: siteConfig.links.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/tusar-imran-680149227",
    href: siteConfig.links.linkedin,
    external: true,
  },
  {
    label: "Résumé",
    value: "Tusar-Imran-Full-stack-developer.pdf",
    href: "/resume.pdf",
    external: false,
    download: "Tusar-Imran-Full-stack-developer.pdf",
  },
] as const;

export default function ContactPage() {
  return (
    <PageReveal className="space-y-10">
      <header data-reveal className="max-w-2xl space-y-2">
        <p className={sectionTitle}>Contact</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
          Get in touch
        </h1>
        <p className="text-sm leading-relaxed text-[#57534e]">
          Need a full-stack MVP, admin dashboard, scalable NestJS/Next.js feature, or
          performance optimization? Send a short brief and target timeline.
        </p>
      </header>

      {/* Primary Email Card */}
      <section data-reveal aria-labelledby="contact-direct" className="space-y-4">
        <h2 id="contact-direct" className={sectionTitle}>
          Direct email
        </h2>
        <div className={`${surface} p-5 sm:p-6`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#57534e]">
                Best for project inquiries &amp; roles
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`mt-1 inline-block break-all font-mono text-base font-medium text-[#171717] sm:text-lg ${textLink}`}
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className={`inline-flex items-center gap-1 rounded-md border border-[#171717] bg-[#171717] px-3.5 py-2 font-mono text-xs text-white transition-colors hover:bg-[#292524] ${focusRing}`}
              >
                Send email
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <CopyEmailButton
                email={siteConfig.email}
                label="Copy address"
                className={`rounded-md border border-[#e7e5e4] bg-white px-3.5 py-2 font-mono text-xs text-[#171717] hover:bg-[#fafaf9] ${focusRing}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Channels Index Table */}
      <section data-reveal aria-labelledby="contact-channels" className="space-y-4">
        <h2 id="contact-channels" className={sectionTitle}>
          Channels &amp; links
        </h2>
        <dl className={`${surface} divide-y divide-[#e7e5e4]`}>
          {channels.map((ch) => (
            <div
              key={ch.label}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-4"
            >
              <dt className="font-mono text-xs uppercase tracking-wider text-[#57534e]">
                {ch.label}
              </dt>
              <dd className="text-sm">
                <a
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noreferrer" : undefined}
                  download={"download" in ch ? ch.download : undefined}
                  className={`inline-flex items-center gap-1 break-all font-mono text-xs text-[#171717] ${textLink}`}
                >
                  {ch.value}
                  <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Note */}
      <section data-reveal aria-label="Estimation tip">
        <div className={`${surface} border-dashed px-4 py-3 text-xs leading-relaxed text-[#57534e]`}>
          <span className="font-mono font-medium text-[#c2410c]">TIP:</span> Sharing a
          repository link, scope outline, or reproduction steps helps me reply with an
          accurate timeline on the first message.
        </div>
      </section>
    </PageReveal>
  );
}
