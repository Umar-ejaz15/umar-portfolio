import { ogCard, ogSize } from "@/lib/og";

export const alt = "Earlier projects and experiments, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Archive", title: "Earlier projects and experiments", line: "Client portfolios, landing pages and first React apps since 2024." });
}
