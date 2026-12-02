import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { JsonLd, pageMeta, toolJsonLd } from "@/lib/seo";
import ToolShell from "@/components/tools/ToolShell";
import MvpEstimatorClient from "@/components/tools/MvpEstimatorClient";

const tool = getToolBySlug("mvp-estimator")!;

export const metadata: Metadata = pageMeta({
  title: tool.seoTitle,
  description: tool.seoDescription,
  path: `/tools/${tool.slug}`,
});

export default function MvpEstimatorPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(tool.slug)} />
      <ToolShell
        tool={tool}
        guideTitle="How founders scope a v1 without burning budget"
        guidePoints={[
          {
            heading: "Ship One Core Loop First",
            body: "A great SaaS MVP nails one painful workflow end to end (auth, core action, billing) in 2 to 4 weeks instead of stalling for 4 months on secondary settings screens.",
          },
          {
            heading: "Fixed Milestones Over Open Hours",
            body: "Hourly billing punishes speed. Scoping clear deliverables upfront gives you predictable cost, weekly live staging links, and full source ownership.",
          },
          {
            heading: "Automate High-Frequency Bottlenecks",
            body: "The fastest ROI comes from workflows your team runs every single day: lead qualification, CRM/sheet sync, support Q&A, and recurring reports.",
          },
          {
            heading: "Measure Speed & SEO From Day One",
            body: "Wiring technical SEO, Open Graph cards, analytics, and mobile performance into the initial build costs a fraction of retrofitting them after launch.",
          },
        ]}
      >
        <MvpEstimatorClient />
      </ToolShell>
    </>
  );
}
