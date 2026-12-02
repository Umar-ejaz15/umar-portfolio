import { ogCard, ogSize } from "@/lib/og";

export const alt = "Free SEO, AI Search & Dev Tools Playground by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({
    kicker: "Free Tools Playground",
    title: "SEO, AI Search & MVP Tools",
    line: "Live SEO & GEO website grader, Open Graph previewer, llms.txt & JSON-LD generator, and SaaS cost calculator.",
  });
}
