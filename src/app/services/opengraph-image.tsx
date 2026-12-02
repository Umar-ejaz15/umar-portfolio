import { ogCard, ogSize } from "@/lib/og";

export const alt = "What I can build for you, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Services", title: "What I can build for you", line: "Websites, SaaS MVPs, online stores, AI automations, RAG chat and SEO audits." });
}
