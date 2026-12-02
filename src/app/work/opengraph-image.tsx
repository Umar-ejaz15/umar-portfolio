import { ogCard, ogSize } from "@/lib/og";

export const alt = "Live projects you can open right now, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Projects", title: "Live projects you can open right now", line: "Esports platforms, SaaS products, AI tools and online stores, each with HD screenshots." });
}
