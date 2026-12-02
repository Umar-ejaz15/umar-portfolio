import { ogCard, ogSize } from "@/lib/og";

export const alt = "From data science to founding engineer, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "About", title: "From data science to founding engineer", line: "Data Science student at MNSUAM, founding engineer at VieroMind, CTO at TechEon." });
}
