// The long companion to /llms.txt: every project, role and win in plain text,
// for AI assistants that want the detail. Built from the same data as the site.
import { experience, profile, projects, skills, wins } from "@/data/site";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const out = [
    `# ${profile.name}: full profile`,
    "",
    `> The complete text behind ${SITE_URL}. A shorter guide is at ${SITE_URL}/llms.txt.`,
    "",
    `Contact: ${profile.email}, ${profile.links.linkedin}, ${profile.links.github}, ${profile.links.contra}, ${profile.links.wellfound}, ${profile.links.peerlist}, ${profile.links.guru}, ${profile.links.arc}, ${profile.links.upwork}`,
    "",
    "# Experience",
    "",
  ];
  for (const e of experience) out.push(`## ${e.role}, ${e.org} (${e.when}${e.where ? `, ${e.where}` : ""})`, ...e.points.map((x) => `- ${x}`), "");
  out.push("# Skills", "", ...skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`), "", "# Projects", "");
  for (const p of projects) {
    out.push(
      `## ${p.name}`,
      `${p.tagline}. ${p.category}, ${p.year}. Live: ${p.url}. Case study: ${SITE_URL}/work/${p.slug}`,
      ...(p.client ? [`Client: ${p.client}`] : []),
      "",
      p.summary,
      "",
      ...p.features.map((f) => `- ${f}`),
      `- Stack: ${p.stack.join(", ")}`,
      "",
    );
  }
  out.push("# Wins", "");
  for (const w of wins) out.push(`## ${w.result}: ${w.title}`, `${w.place}, ${w.date}`, "", w.detail, "");
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
