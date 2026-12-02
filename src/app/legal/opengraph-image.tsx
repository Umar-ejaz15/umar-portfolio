import { ogCard, ogSize } from "@/lib/og";

export const alt = "Privacy and terms, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Legal", title: "Privacy, terms and refunds", line: "How this site handles data, and the terms for freelance work." });
}
