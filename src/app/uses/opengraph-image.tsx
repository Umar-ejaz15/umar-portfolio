import { ogCard, ogSize } from "@/lib/og";

export const alt = "The tools I build with, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Uses", title: "The tools I build with", line: "Next.js, React, React Native, Node.js, PostgreSQL and more." });
}
