import { ogCard, ogSize } from "@/lib/og";

export const alt = "What I am working on right now, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Now", title: "What I am working on right now", line: "VieroMind, Eplie, TechEon and the Data Science Society." });
}
