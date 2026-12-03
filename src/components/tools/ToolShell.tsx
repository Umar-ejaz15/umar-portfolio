import Link from "next/link";
import { freeTools, type FreeTool } from "@/data/tools";
import { CtaBand } from "@/components/Bits";
import { Check, Scribble } from "@/components/Icons";
import { Logo } from "@/components/Logo";

type ToolShellProps = {
  tool: FreeTool;
  children: React.ReactNode;
  guideTitle: string;
  guidePoints: { heading: string; body: string }[];
};

/**
 * Shared high-craft editorial frame for every /tools/[slug] page.
 * Guarantees 1 <h1>, clean heading hierarchy (h1 -> h2 -> h3), internal linking,
 * rich non-thin guidance, and FAQ markup matching FAQPage JSON-LD.
 */
export default function ToolShell({ tool, children, guideTitle, guidePoints }: ToolShellProps) {
  const others = freeTools.filter((t) => t.slug !== tool.slug);

  return (
    <>
      {/* Hero header */}
      <section className="dots border-b border-line pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[0.78rem] text-body">
            <Link href="/" className="hover:text-blue">Home</Link>
            <span className="text-faint">/</span>
            <Link href="/tools" className="hover:text-blue">Free Tools</Link>
            <span className="text-faint">/</span>
            <span className="text-ink">{tool.shortName}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3 py-1 font-mono text-[0.74rem] text-body shadow-sm">
                <Logo size={18} />
                <span>{tool.category}</span>
                <span className="text-faint">·</span>
                <span className="font-semibold text-blue">100% Free</span>
              </div>
              <h1 className="text-[clamp(2.25rem,5.4vw,4rem)] leading-[0.98] tracking-[-0.04em] text-ink">
                {tool.name}
              </h1>
              <p className="copy mt-4">{tool.summary}</p>
            </div>

            {/* Quick sibling tool switcher */}
            <div className="flex flex-wrap gap-2 self-start">
              {freeTools.map((t) => (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[0.74rem] font-semibold transition-colors ${
                    t.slug === tool.slug
                      ? "bg-ink text-white"
                      : "border border-line bg-white/85 text-body hover:border-blue hover:text-blue"
                  }`}
                >
                  {t.shortName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Stage */}
      <section className="py-10 md:py-14" aria-label={tool.name}>
        <div className="wrap">{children}</div>
      </section>

      {/* Contextual service bridge */}
      <section className="border-y border-line bg-wash/70 py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[0.76rem] text-blue">Built by Umer Ejaz · Next.js, SaaS &amp; AI Engineer</p>
            <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-ink">{tool.ctaNote}</p>
          </div>
          <Link href={tool.ctaHref} className="btn btn-blue shrink-0">
            {tool.ctaLabel}
          </Link>
        </div>
      </section>

      {/* Practical engineering guide (real value for search visitors + SEO depth) */}
      <section className="py-16 md:py-24" aria-labelledby="guide-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)]">
          <div className="min-w-0">
            <h2 id="guide-heading" className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.04]">
              {guideTitle}
            </h2>
            <ul className="mt-6 space-y-3 font-mono text-[0.84rem] text-body">
              {tool.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <Check />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {guidePoints.map((pt) => (
              <div key={pt.heading} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-ink">{pt.heading}</h3>
                <p className="mt-2.5 text-[0.94rem] leading-relaxed text-body">{pt.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs (matches FAQPage JSON-LD 1:1) */}
      <section className="border-t border-line bg-white py-16 md:py-24" aria-labelledby="faq-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
          <div className="min-w-0">
            <h2 id="faq-heading" className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.04]">
              Common{" "}
              <span className="relative inline-block">
                <span className="relative z-10">questions</span>
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.28em] w-[106%]" />
              </span>
            </h2>
            <p className="copy mt-4">
              Straight answers on how this tool works and how to apply the results to your own site.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {tool.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-lg font-semibold text-ink">{f.q}</dt>
                <dd className="mt-2.5 text-[0.96rem] leading-relaxed text-body">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* More free tools internal links */}
      <section className="border-t border-line bg-wash/50 py-16" aria-labelledby="more-tools">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-tools" className="text-2xl font-semibold md:text-3xl">More free tools in the playground</h2>
            <Link href="/tools" className="mlink">View all tools →</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/tools/${o.slug}`}
                className="glass-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-wash px-2.5 py-0.5 font-mono text-[0.7rem] text-body">
                    {o.category}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink transition-colors group-hover:text-blue">
                    {o.shortName}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-body">{o.tagline}</p>
                </div>
                <span className="mt-5 font-mono text-[0.78rem] font-semibold text-blue">
                  Open tool →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
