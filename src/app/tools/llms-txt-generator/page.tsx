import type { Metadata } from "next";
import { getToolBySlug } from "@/data/tools";
import { JsonLd, pageMeta, toolJsonLd } from "@/lib/seo";
import ToolShell from "@/components/tools/ToolShell";
import LlmsSchemaClient from "@/components/tools/LlmsSchemaClient";

const tool = getToolBySlug("llms-txt-generator")!;

export const metadata: Metadata = pageMeta({
  title: tool.seoTitle,
  description: tool.seoDescription,
  path: `/tools/${tool.slug}`,
});

export default function LlmsTxtGeneratorPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(tool.slug)} />
      <ToolShell
        tool={tool}
        guideTitle="How to make your website readable by Google and AI assistants"
        guidePoints={[
          {
            heading: "Keep llms.txt Factual & Plain",
            body: "Skip hype adjectives. State who you are, what you build, starting prices or products, key URLs, and how to contact you in clean Markdown so models quote exact facts.",
          },
          {
            heading: "Link Entity IDs in JSON-LD",
            body: "Connecting your WebSite publisher to your Organization or Person @id creates a clean knowledge graph instead of disconnected schema fragments.",
          },
          {
            heading: "Name AI Crawlers Explicitly",
            body: "Adding Allow rules for GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, and Google-Extended removes ambiguity and keeps your sitemap discoverable.",
          },
          {
            heading: "Keep It Synced With Your Site",
            body: "In Next.js, serve /llms.txt from a Route Handler backed by your site data file so new case studies, pricing, and pages stay updated automatically.",
          },
        ]}
      >
        <LlmsSchemaClient />
      </ToolShell>
    </>
  );
}
