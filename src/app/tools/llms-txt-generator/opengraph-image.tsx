import { getToolBySlug } from "@/data/tools";
import { ogCard, ogSize } from "@/lib/og";

const tool = getToolBySlug("llms-txt-generator")!;
export const alt = tool.name;
export const size = ogSize;
export const contentType = "image/png";

export default function OG() {
  return ogCard({ kicker: tool.ogKicker, title: tool.shortName, line: tool.ogLine });
}
