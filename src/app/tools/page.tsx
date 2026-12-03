import type { Metadata } from "next";
import Link from "next/link";
import { freeTools } from "@/data/tools";
import { JsonLd, pageMeta, toolsHubJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/Bits";
import { Check, Scribble } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Free SEO, AI Search & Dev Tools Playground",
  description:
    "Free browser tools by Umer Ejaz: live SEO & GEO website checker, Open Graph card previewer, llms.txt & JSON-LD generator, and SaaS MVP calculator.",
  path: "/tools",
});

export default function ToolsHubPage() {
  return (
    <>
      <JsonLd data={toolsHubJsonLd()} />

      {/* Hero */}
      <section className="dots border-b border-line py-16 md:py-24">
        <div className="wrap">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/90 px-3.5 py-1.5 font-mono text-[0.76rem] text-body shadow-sm">
              <Logo size={20} />
              <span>Interactive Playground</span>
              <span className="text-faint">·</span>
              <span className="font-semibold text-blue">No signup · 100% Free</span>
            </div>
            <h1 className="text-[clamp(2.75rem,7.2vw,5.5rem)] leading-[0.94] tracking-[-0.045em]">
              <SplitWords text="Free developer &" inView={false} />{" "}
              <span className="relative inline-block">
                <span className="serif-accent relative z-10 text-[1.08em] tracking-normal">SEO tools</span>
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.26em] w-[106%]" />
              </span>{" "}
              <SplitWords text="built to ship." inView={false} delay={0.18} />
            </h1>
            <Reveal delay={0.25}>
              <p className="copy mt-6 !max-w-2xl">
                Four real browser utilities I use when auditing and shipping client websites, SaaS MVPs, and AI workflows. Test any live URL, preview
                social share cards, generate clean <code className="rounded bg-wash px-1.5 py-0.5 font-mono text-[0.88em]">llms.txt</code> and JSON-LD
                schema, or scope your next build in seconds.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tool Cards Grid */}
      <section className="py-16 md:py-24" aria-labelledby="tools-list-heading">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="tools-list-heading" className="h2">Pick a tool and run it live</h2>
            <p className="font-mono text-[0.82rem] text-faint">4 live tools · Zero paywalls · Instant export</p>
          </div>

          <Stagger className="grid gap-6 md:grid-cols-2">
            {freeTools.map((tool, idx) => (
              <StaggerItem key={tool.slug}>
                <Link
                  href={`/tools/${tool.slug}`}
                  className="glass-card group flex h-full min-w-0 flex-col justify-between rounded-[1.75rem] p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-wash px-3 py-1 font-mono text-[0.72rem] font-semibold text-ink">
                        <span className="serif-accent text-base text-blue">0{idx + 1}</span>
                        {tool.category}
                      </span>
                      <span className="rounded-full border border-blue/25 bg-blue/5 px-3 py-1 font-mono text-[0.7rem] font-semibold text-blue">
                        {tool.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-blue sm:text-[1.75rem]">
                      {tool.name}
                    </h3>
                    <p className="mt-3 text-[0.96rem] leading-relaxed text-body">{tool.tagline}</p>

                    <ul className="mt-5 space-y-2 border-t border-line/80 pt-5 font-mono text-[0.78rem] text-body">
                      {tool.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5">
                          <Check />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-line/80 pt-5">
                    <span className="font-mono text-[0.78rem] text-faint">/tools/{tool.slug}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-[0.74rem] font-semibold text-white transition-colors group-hover:bg-blue">
                      LAUNCH TOOL →
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why these tools exist (real editorial substance for Google SEO) */}
      <section className="border-t border-line bg-white py-16 md:py-24" aria-labelledby="why-tools">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div className="min-w-0">
            <h2 id="why-tools" className="h2">Why I built this playground</h2>
            <p className="copy mt-4">
              Most portfolio sites only talk about speed, SEO, and AI engineering. These free tools let founders, marketers, and developers test my
              actual engineering checklist on their own websites before ever hopping on a call.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/pricing" className="btn btn-blue">VIEW PACKAGES</Link>
              <Link href="/work" className="btn btn-line">SEE CASE STUDIES</Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="text-lg font-semibold text-ink">Built for Google &amp; AI Search (GEO)</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-body">
                Search is no longer only blue links. Every diagnostic checks both classic technical SEO (canonicals, H1s, metadata, schema) and modern
                AI discovery (<code className="font-mono text-[0.86em]">llms.txt</code> and AI crawler rules).
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="text-lg font-semibold text-ink">Real Server-Side Inspection</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-body">
                Instead of dummy mock scores, the SEO &amp; OG tools fetch live HTML, HTTP headers, sitemaps, and robots rules directly from the target
                domain with SSRF protection and sub-second parsing.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="text-lg font-semibold text-ink">Copy-Paste Production Code</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-body">
                Every generator outputs clean Next.js App Router metadata, valid Schema.org JSON-LD, or downloadable files you can commit straight into
                your repository without cleanup.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="text-lg font-semibold text-ink">Zero Accounts, Zero Tracking Noise</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-body">
                No email gates, no forced signups, and no stored URLs. Run a check, copy your report or code snippet, and ship faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
