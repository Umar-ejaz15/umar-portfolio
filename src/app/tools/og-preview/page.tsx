import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { JsonLd, pageMeta, toolJsonLd } from "@/lib/seo";
import ToolShell from "@/components/tools/ToolShell";
import OgPreviewClient from "@/components/tools/OgPreviewClient";

const tool = getToolBySlug("og-preview")!;

export const metadata: Metadata = pageMeta({
  title: tool.seoTitle,
  description: tool.seoDescription,
  path: `/tools/${tool.slug}`,
});

export default function OgPreviewPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(tool.slug)} />
      <ToolShell
        tool={tool}
        guideTitle="How to ship share cards that actually earn clicks"
        guidePoints={[
          {
            heading: "1200 × 630 Safe Aspect Ratio",
            body: "A 1.91:1 image at 1200×630 pixels looks sharp across LinkedIn, X/Twitter, Slack, and WhatsApp without awkward cropping or blurry upscaling.",
          },
          {
            heading: "Write for Humans First",
            body: "Put your core value or page topic in the first 45 characters of your title. If someone scrolls past your link on LinkedIn, the headline + OG image must explain it in two seconds.",
          },
          {
            heading: "Always Set twitter:card",
            body: "Include twitter:card=\"summary_large_image\" alongside og:title, og:description, and og:image so X renders a full-width visual card instead of a tiny square thumbnail.",
          },
          {
            heading: "Dynamic OG Images in Next.js",
            body: "In Next.js App Router, adding an opengraph-image.tsx file automatically generates per-route 1200×630 cards at build or request time with zero manual Photoshop exports.",
          },
        ]}
      >
        <OgPreviewClient />
      </ToolShell>
    </>
  );
}
