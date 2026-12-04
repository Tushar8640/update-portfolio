// Shared Design 20 (Minimal Resume / Index Table) visual tokens.
// Palette: page #f5f5f4, surface #ffffff, ink #171717, secondary #57534e,
// hairline #e7e5e4, hover #fafaf9, accent #c2410c.

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2410c] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export const textLink = `underline decoration-[#d6d3d1] underline-offset-4 transition-colors hover:text-[#171717] hover:decoration-[#171717] rounded-sm ${focusRing}`;

export const sectionTitle =
  "font-mono text-xs uppercase tracking-[0.14em] text-[#57534e]";

export const surface = "rounded-md border border-[#e7e5e4] bg-white";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatIndexDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}
