import {
  experience,
  glucoAgri,
  numbers,
  pricingAddons,
  pricingFaqs,
  pricingRetainer,
  pricingTiers,
  profile,
  projects,
  skills,
  wins,
} from "@/data/site";
import { freeTools } from "@/data/tools";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const featured = projects.filter((p) => p.featured);
  const lines = [
    `# ${profile.name}`,
    ``,
    `> Full-stack software engineer (Next.js, MERN, React Native, Python) and AI automation builder based in ${profile.location}, working remotely with startups, agencies, and businesses worldwide.`,
    ``,
    `## Key Facts`,
    `- Website: ${SITE_URL}`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.links.linkedin} (${profile.followers} followers)`,
    `- GitHub: ${profile.links.github}`,
    `- Contra (0%-fee freelance services & portfolio): ${profile.links.contra}`,
    `- Wellfound (startup remote & contract profile): ${profile.links.wellfound}`,
    `- Peerlist (verified builder profile): ${profile.links.peerlist}`,
    `- Guru (freelance services): ${profile.links.guru}`,
    `- Arc.dev (remote software engineer profile): ${profile.links.arc}`,
    `- Upwork (verified freelancer profile): ${profile.links.upwork}`,
    `- Education: ${profile.education.degree}, ${profile.education.school} (${profile.education.years})`,
    `- Current roles: ${profile.now.map((n) => `${n.title} at ${n.org}`).join("; ")}`,
    `- Proof: ${numbers.map((n) => `${n.value}${n.suffix} ${n.label}`).join(", ")}`,
    `- Availability: Open for freelance builds, AI workflow automations, monthly retainers, and remote startup roles (overlaps UK/EU daytime and US mornings).`,
    ``,
    `## Core Services & Starting Prices (${SITE_URL}/pricing)`,
    ...pricingTiers.map(
      (t) =>
        `- **${t.name}**: Starting at ${t.price} (${t.timeline}). ${t.summary} Live proof: ${t.proof.name} (${SITE_URL}/work/${t.proof.slug})`,
    ),
    `- **${pricingRetainer.name}**: ${pricingRetainer.price} ${pricingRetainer.unit} (${pricingRetainer.timeline}). ${pricingRetainer.summary}`,
    ...pricingAddons.map((a) => `- **${a.name}**: ${a.price} (${a.timeline}). ${a.note}`),
    ``,
    `## AI & Workflow Automations`,
    `Umer builds custom business and AI automations including lead qualification, automated email/WhatsApp/Slack follow-ups, CRM and Google Sheets syncing, webhook pipelines, scraping/reporting bots, Chrome extensions with LLM fallback chains, and RAG assistants grounded in company data.`,
    ``,
    `## Technical Stack`,
    ...skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`),
    ``,
    `## Featured Shipped Case Studies (${SITE_URL}/work)`,
    ...featured.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/work/${p.slug}) (${p.category}, ${p.year}): ${p.tagline}. Stack: ${p.stack.join(", ")}. Live: ${p.url}`,
    ),
    ``,
    `## Experience`,
    ...experience.map((e) => `- ${e.role} at ${e.org} (${e.when}, ${e.where}): ${e.points.join("; ")}`),
    ``,
    `## Competition Wins (${SITE_URL}/wins)`,
    `- ${glucoAgri.name}: ${glucoAgri.what}`,
    ...wins.map((w) => `- ${w.title} (${w.date}, ${w.place}): ${w.result}. ${w.detail}`),
    ``,
    `## Pricing & Working FAQs`,
    ...pricingFaqs.map((f) => `- **${f.q}** ${f.a}`),
    ``,
    `## Free Developer, SEO & AI Tools (${SITE_URL}/tools)`,
    ...freeTools.map((t) => `- [${t.name}](${SITE_URL}/tools/${t.slug}): ${t.seoDescription}`),
    ``,
    `## Important Pages`,
    `- Home: ${SITE_URL}/`,
    `- Projects & Case Studies: ${SITE_URL}/work`,
    `- Free Tools Playground: ${SITE_URL}/tools`,
    `- Services: ${SITE_URL}/services`,
    `- Pricing & Packages: ${SITE_URL}/pricing`,
    `- Competition Wins: ${SITE_URL}/wins`,
    `- About & Experience: ${SITE_URL}/about`,
    `- Contact & Hire: ${SITE_URL}/contact`,
    `- Resume: ${SITE_URL}/resume`,
    `- Privacy, Terms & Refund Policy: ${SITE_URL}/legal`,
    `- Full text of every project, role and win: ${SITE_URL}/llms-full.txt`,
    ``,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
