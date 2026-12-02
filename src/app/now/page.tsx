import type { Metadata } from "next";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { Toy } from "@/components/Toys2";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({ title: "What I’m Doing Now", description: "What Umer Ejaz is working on right now: VieroMind, TechEon Partners, the Data Science Society and freelance Next.js projects.", path: "/now" });

const now = [
  { where: "VieroMind", what: "Founding Engineer on the backend: APIs, auth and the database behind a mental-wellbeing product.", link: "/work/moodflow" },
  { where: "TechEon Partners", what: "CTO. Running the company platform and the tech side of client growth systems.", link: "/work/techeon" },
  { where: "Data Science Society MNSUAM", what: "Technical Head. Leading AI and ML projects, model deployments and mentoring students in data science.", link: "/wins" },
  { where: "MNS University of Agriculture", what: "Final stretch of a BS in Data Science, graduating in 2027.", link: "/about" },
  { where: "Freelance", what: "Taking on a small number of Next.js websites, SaaS builds and speed and SEO audits.", link: "/services" },
  { where: "LinkedIn", what: "Writing short posts for founders about site speed, SEO and the small things that lose customers.", link: "https://www.linkedin.com/in/umerejazdev/" },
];

export default function NowPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Now", "/now")} />
      <section className="dots border-b border-line">
        <div className="wrap grid min-h-[64svh] items-center gap-8 py-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-[0.85rem] text-body">Updated November 2026 · Multan, Pakistan</p>
            <h1 className="mt-4 text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]"><SplitWords text="What I'm doing now" inView={false} /></h1>
            <Reveal delay={0.2}><p className="copy mt-6">A /now page answers &ldquo;what are you up to these days?&rdquo; for anyone who asks. Here is mine.</p></Reveal>
          </div>
          <Toy name="coffee" className="mx-auto h-64 w-64 md:h-80 md:w-80" lines={["Fuel level: 74%.", "Brewing the next deploy.", "Chai also accepted."]} />
        </div>
      </section>
      <section className="py-20 md:py-28">
        <Stagger as="ul" className="wrap divide-y divide-line border-y border-line">
          {now.map((n) => (
            <StaggerItem key={n.where} className="group">
              <Link href={n.link} className="grid gap-2 py-8 md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-10">
                <h2 className="text-2xl transition-colors group-hover:text-blue">{n.where}</h2>
                <p className="font-mono text-[0.9rem] leading-relaxed text-body">{n.what}</p>
                <svg className="hidden text-faint transition-transform group-hover:translate-x-1 group-hover:text-blue md:block" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <CtaBand />
    </>
  );
}
