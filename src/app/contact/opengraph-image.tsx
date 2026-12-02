import { ogCard, ogSize } from "@/lib/og";

export const alt = "Have a project? Let us talk., by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Contact", title: "Have a project? Let us talk.", line: "Websites, web apps, mobile apps and automations. Message me on LinkedIn or email." });
}
