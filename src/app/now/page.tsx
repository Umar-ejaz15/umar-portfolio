import type { Metadata } from "next";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { Toy } from "@/components/Toys2";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({ title: "What I’m Doing Now", description: "What Umer Ejaz is working on right now: VieroMind, TechEon Partners, the Data Science Society and freelance Next.js projects.", path: "/now" });

const now = [
  { where: "VieroMind", what: "Founding Engineer on the backend: APIs, auth and the database behind a mental-wellbeing platform and mobile app.", link: "/work/vieromind" },
  { where: "TechEon Partners", what: "CTO. Running the company platform and the technical architecture behind client growth and web systems.", link: "/work/techeon" },
  { where: "Data Science Society MNSUAM", what: "Technical Head. Leading AI and ML projects, model deployments and mentoring students in practical data science.", link: "/wins" },
  { where: "MNS University of Agriculture", what: "Final stretch of a BS in Data Science, graduating in 2027, with focus on applied ML and data systems.", link: "/about" },
  { where: "Freelance & Audits", what: "Taking on focused Next.js websites, SaaS MVPs, RAG/AI automations, and technical speed and SEO audits.", link: "/services" },
  { where: "Free Developer Tools", what: "Maintaining open browser tools for founders and developers, including the live SEO & AI Search (GEO) Checker.", link: "/tools/seo-geo-checker" },
  { where: "LinkedIn", what: "Sharing practical teardowns for founders about Core Web Vitals, technical SEO, and shipping fast web apps.", link: "https://www.linkedin.com/in/umerejazdev/", external: true },
];

export default function NowPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Now", "/now")} />
      <section className="dots border-b border-line">
        <div className="wrap grid min-h-[64svh] items-center gap-8 py-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-[0.85rem] text-body">Updated December 2026 · Multan, Pakistan</p>
            <h1 className="mt-4 text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]"><SplitWords text="What I'm doing now" inView={false} /></h1>
            <Reveal immediate>
              <p className="copy mt-6">
                A /now page answers &ldquo;what are you up to these days?&rdquo; for founders, teammates, and friends. Here is what has my
                attention this month across engineering roles, university, and freelance client builds.
              </p>
            </Reveal>
          </div>
          <Toy name="coffee" className="mx-auto h-64 w-64 md:h-80 md:w-80" lines={["Fuel level: 74%.", "Brewing the next deploy.", "Chai also accepted."]} />
        </div>
      </section>
      <section className="py-20 md:py-28">
        <Stagger as="ul" className="wrap divide-y divide-line border-y border-line">
          {now.map((n) => (
            <StaggerItem key={n.where} className="group">
              {n.external ? (
                <a href={n.link} target="_blank" rel="noopener noreferrer" className="grid gap-2 py-8 md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-10">
                  <h2 className="text-2xl transition-colors group-hover:text-blue">{n.where}</h2>
                  <p className="font-mono text-[0.9rem] leading-relaxed text-body">{n.what}</p>
                  <svg className="hidden text-faint transition-transform group-hover:translate-x-1 group-hover:text-blue md:block" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              ) : (
                <Link href={n.link} prefetch={false} className="grid gap-2 py-8 md:grid-cols-[18rem_1fr_auto] md:items-center md:gap-10">
                  <h2 className="text-2xl transition-colors group-hover:text-blue">{n.where}</h2>
                  <p className="font-mono text-[0.9rem] leading-relaxed text-body">{n.what}</p>
                  <svg className="hidden text-faint transition-transform group-hover:translate-x-1 group-hover:text-blue md:block" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
              )}
            </StaggerItem>
          ))}
        </Stagger>

        <div className="wrap mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-wash p-8">
            <h2 className="text-2xl font-semibold">Current availability</h2>
            <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-body">
              I keep two focused client slots open each month for Next.js business sites, SaaS MVPs, and AI workflow automations.
              Working from Multan (UTC+5) gives daily overlap with UK, EU, UAE, and US morning hours. Check{" "}
              <Link href="/pricing" prefetch={false} className="mlink">fixed packages</Link> or{" "}
              <Link href="/contact" prefetch={false} className="mlink">start a conversation</Link>.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-wash p-8">
            <h2 className="text-2xl font-semibold">Recent launches worth browsing</h2>
            <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-body">
              Explore the full <Link href="/work" prefetch={false} className="mlink">26 shipped case studies</Link> including{" "}
              <Link href="/work/zp-battle-zone" prefetch={false} className="mlink">ZP Battle Zone</Link> and{" "}
              <Link href="/work/datok" prefetch={false} className="mlink">Datok RAG Chat</Link>, or test your own domain with the{" "}
              <Link href="/tools" prefetch={false} className="mlink">free SEO and developer tools</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
