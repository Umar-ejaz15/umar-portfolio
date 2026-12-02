import { ogCard, ogSize } from "@/lib/og";

export const alt = "Fixed-scope packages, clear starting prices, by Umer Ejaz";
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: "Pricing", title: "Fixed-scope packages, clear starting prices", line: "Websites, SaaS MVPs, automations and monthly retainers." });
}
