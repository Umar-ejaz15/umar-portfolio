import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { profile } from "@/data/site";
import { Reveal, SplitWords } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Legal, Privacy & Terms",
  description:
    "Privacy notice, freelance engagement terms, refund and scope policy, cookie disclosure, and accessibility statement for Umer Ejaz.",
  path: "/legal",
});

const sections = [
  {
    num: "01",
    title: "Privacy & data collection",
    body: [
      "This portfolio does not run invasive ad trackers or sell visitor data. The only personal information collected is what you voluntarily share when you email me or message me on LinkedIn.",
      "Information you share for a project inquiry (your name, email, website URL, or brief) is used solely to reply to your request and deliver agreed work.",
    ],
  },
  {
    num: "02",
    title: "Freelance terms & refund policy",
    body: [
      "Every client project starts with a written scope, fixed price or monthly retainer rate, and delivery timeline agreed by both sides before any deposit is paid.",
      "Fixed-scope projects are billed 50% upfront to reserve development time and 50% upon completion prior to final production transfer. If you cancel before work begins, your deposit is refunded in full. Once milestone work is delivered, payments cover completed engineering time.",
      "Upon full payment, 100% of custom source code and project assets created for your engagement transfer directly to your GitHub and hosting accounts.",
    ],
  },
  {
    num: "03",
    title: "Cookies & third-party links",
    body: [
      "This site does not set advertising cookies. External links (such as GitHub, LinkedIn, and live client demos hosted on Vercel or client domains) are governed by those platforms' own privacy policies.",
    ],
  },
  {
    num: "04",
    title: "Accessibility & real work guarantee",
    body: [
      "All 3D scenes automatically respect your operating system's prefers-reduced-motion setting and degrade cleanly when WebGL is unavailable. Navigation supports keyboard focus and Escape-to-close.",
      "Every project, screenshot, and award shown on this portfolio represents real shipped work or competition entries I personally contributed to, with no fabricated reviews or unverified claims.",
    ],
  },
  {
    num: "05",
    title: "Business details & contact",
    body: [
      `Operated by ${profile.name}, independent software engineer based in ${profile.location}.`,
      `For privacy requests, takedowns, copyright questions, or freelance contracts, email ${profile.email}.`,
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Legal", "/legal")} />
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 py-16 md:py-24">
          <p className="font-mono text-[0.8rem] uppercase tracking-[0.08em] text-blue">
            Transparency &amp; compliance
          </p>
          <h1 className="display mt-3">
            <SplitWords text="Privacy," inView={false} />{" "}
            <span className="serif-accent text-[1.08em] text-blue">terms</span>{" "}
            <SplitWords text="& accessibility." inView={false} delay={0.18} />
          </h1>
          <Reveal delay={0.18}>
            <p className="copy mt-6">
              Plain-English policies covering how this site handles data, how freelance projects and refunds work, and how accessibility is built in.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap max-w-4xl space-y-6">
          {sections.map((sec) => (
            <Reveal key={sec.num} className="glass-card rounded-3xl p-7 md:p-9">
              <div className="flex items-baseline gap-3.5">
                <span className="serif-accent text-2xl text-blue">{sec.num}</span>
                <h2 className="text-2xl md:text-3xl">{sec.title}</h2>
              </div>
              <div className="mt-4 space-y-3 font-sans text-[0.96rem] leading-relaxed text-body">
                {sec.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}

          <div className="pt-4 font-mono text-[0.84rem] text-body">
            Questions before starting a build?{" "}
            <Link href="/pricing" className="mlink">
              View pricing
            </Link>{" "}
            or{" "}
            <a href={`mailto:${profile.email}`} className="mlink">
              email {profile.email}
            </a>
            .
          </div>
        </div>
      </section>
    </>
  );
}
