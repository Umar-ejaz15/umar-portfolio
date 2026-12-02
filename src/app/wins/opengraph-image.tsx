import { ogCard, ogSize } from "@/lib/og";

export const alt = "Three first places for GLUCO-AGRI, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Wins", title: "Three first places for GLUCO-AGRI", line: "AgriThon 2025, Venture Spark 2026 and Entrevista 2026." });
}
