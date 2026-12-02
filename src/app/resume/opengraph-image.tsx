import { ogCard, ogSize } from "@/lib/og";

export const alt = "One page. Everything., by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Résumé", title: "One page. Everything.", line: "Full-stack developer: Next.js, MERN, React Native. ATS-friendly PDF." });
}
