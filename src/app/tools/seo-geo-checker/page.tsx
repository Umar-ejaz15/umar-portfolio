import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { JsonLd, pageMeta, toolJsonLd } from "@/lib/seo";
import ToolShell from "@/components/tools/ToolShell";
import SeoGeoCheckerClient from "@/components/tools/SeoGeoCheckerClient";

const tool = getToolBySlug("seo-geo-checker")!;

export const metadata: Metadata = pageMeta({
  title: tool.seoTitle,
  description: tool.seoDescription,
  path: `/tools/${tool.slug}`,
});

export default function SeoGeoCheckerPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(tool.slug)} />
      <ToolShell
        tool={tool}
        guideTitle="What makes a site rank on Google and get cited by AI"
        guidePoints={[
          {
            heading: "Fast HTML & Clean Indexing",
            body: "Search engines and visitors both punish slow first responses. Aim for sub-800ms HTML delivery over HTTPS, one clear canonical URL, and an XML sitemap linked from robots.txt.",
          },
          {
            heading: "Tight Title, Description & H1",
            body: "Keep titles between 30 and 60 characters with the main keyword upfront, descriptions between 120 and 155 characters, and exactly one H1 summarizing the page topic.",
          },
          {
            heading: "Structured Data (JSON-LD)",
            body: "Valid Schema.org JSON-LD (Person, Organization, WebApplication, Service, FAQPage) removes guesswork for Google Rich Results and AI entity graphs.",
          },
          {
            heading: "AI Search Readiness (GEO)",
            body: "Publishing a plain-text /llms.txt file and explicitly allowing GPTBot, ClaudeBot, PerplexityBot, and OAI-SearchBot makes it easy for AI assistants to cite accurate facts.",
          },
        ]}
      >
        <SeoGeoCheckerClient />
      </ToolShell>
    </>
  );
}
