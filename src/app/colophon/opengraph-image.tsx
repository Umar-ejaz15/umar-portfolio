import { ogCard, ogSize } from "@/lib/og";

export const alt = "How this site was built, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Colophon", title: "How this site was built", line: "Next.js 16, React Three Fiber, GSAP and a dot-portrait shader." });
}
