import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/projects";
import { designVariants } from "@/lib/portfolio-data";
import { siteConfig } from "@/lib/site";
import { DesignOneBento } from "@/components/designs/design-one-bento";
import { DesignTwoEditorial } from "@/components/designs/design-two-editorial";
import { DesignThreeStudio } from "@/components/designs/design-three-studio";
import { DesignFourBrutalist } from "@/components/designs/design-four-brutalist";
import { DesignFiveGlassOS } from "@/components/designs/design-five-glass-os";
import { DesignSixCyberpunk } from "@/components/designs/design-six-cyberpunk";
import { DesignSevenZen } from "@/components/designs/design-seven-zen";
import { DesignEightExecutive } from "@/components/designs/design-eight-executive";
import { DesignNineNoir } from "@/components/designs/design-nine-noir";
import { DesignTenIDE } from "@/components/designs/design-ten-ide";
import { DesignElevenAurora } from "@/components/designs/design-eleven-aurora";
import { DesignTwelveHorizontal } from "@/components/designs/design-twelve-horizontal";
import { DesignThirteenBlueprint } from "@/components/designs/design-thirteen-blueprint";
import { DesignFourteenSplit } from "@/components/designs/design-fourteen-split";
import { DesignFifteenBauhaus } from "@/components/designs/design-fifteen-bauhaus";
import { DesignSixteenInk } from "@/components/designs/design-sixteen-ink";
import { DesignSeventeenMidnight } from "@/components/designs/design-seventeen-midnight";
import { DesignEighteenLetter } from "@/components/designs/design-eighteen-letter";
import { DesignNineteenKlein } from "@/components/designs/design-nineteen-klein";
import { DesignTwentyIndex } from "@/components/designs/design-twenty-index";

export function generateStaticParams() {
  return designVariants.map((variant) => ({ id: variant.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const variant = designVariants.find((d) => d.id === id);
  if (!variant) return { title: siteConfig.name };
  return {
    title: `Design ${variant.id}: ${variant.name} — ${siteConfig.shortName}`,
    description: variant.subtitle,
  };
}

export default async function DynamicDesignPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const posts = getAllPosts();

  switch (id) {
    case "1":
      return <DesignOneBento projects={projects} posts={posts} />;
    case "2":
      return <DesignTwoEditorial projects={projects} posts={posts} />;
    case "3":
      return <DesignThreeStudio projects={projects} posts={posts} />;
    case "4":
      return <DesignFourBrutalist projects={projects} posts={posts} />;
    case "5":
      return <DesignFiveGlassOS projects={projects} posts={posts} />;
    case "6":
      return <DesignSixCyberpunk projects={projects} posts={posts} />;
    case "7":
      return <DesignSevenZen projects={projects} posts={posts} />;
    case "8":
      return <DesignEightExecutive projects={projects} posts={posts} />;
    case "9":
      return <DesignNineNoir projects={projects} posts={posts} />;
    case "10":
      return <DesignTenIDE projects={projects} posts={posts} />;
    case "11":
      return <DesignElevenAurora projects={projects} posts={posts} />;
    case "12":
      return <DesignTwelveHorizontal projects={projects} posts={posts} />;
    case "13":
      return <DesignThirteenBlueprint projects={projects} posts={posts} />;
    case "14":
      return <DesignFourteenSplit projects={projects} posts={posts} />;
    case "15":
      return <DesignFifteenBauhaus projects={projects} posts={posts} />;
    case "16":
      return <DesignSixteenInk projects={projects} posts={posts} />;
    case "17":
      return <DesignSeventeenMidnight projects={projects} posts={posts} />;
    case "18":
      return <DesignEighteenLetter projects={projects} posts={posts} />;
    case "19":
      return <DesignNineteenKlein projects={projects} posts={posts} />;
    case "20":
      return <DesignTwentyIndex projects={projects} posts={posts} />;
    default:
      notFound();
  }
}
