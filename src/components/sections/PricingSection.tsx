import Link from "next/link";
import { Check } from "@/components/Icons";
import { HoverToy } from "@/components/Toys2";
import { Magnetic, Reveal, SplitWords, Stagger, StaggerItem, Tilt } from "@/components/motion/Reveal";
import { pricingTiers, profile } from "@/data/site";

export default function PricingSection({
  compact = false,
  id = "pricing",
}: {
  compact?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${compact ? "border-t border-line bg-wash/60 py-24 md:py-32" : "py-20 md:py-28"}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap relative z-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.8rem] uppercase tracking-[0.08em] text-blue">
              {compact ? "Transparent starting prices" : "Fixed-scope packages"}
            </p>
            <h2 id={`${id}-title`} className="h2 mt-3">
              {compact ? (
                <>
                  <SplitWords text="Clear scope." />{" "}
                  <span className="serif-accent text-[1.12em] text-blue">Fixed</span>{" "}
                  <SplitWords text="pricing." delay={0.12} />
                </>
              ) : (
                <>
                  <SplitWords text="Pick the" />{" "}
                  <span className="serif-accent text-[1.12em] text-blue">build</span>{" "}
                  <SplitWords text="you need." delay={0.12} />
                </>
              )}
            </h2>
            <Reveal delay={0.15}>
              <p className="copy mt-4">
                Every project starts with a written scope and a single fixed quote before line one of code, with no surprise hourly bills.
              </p>
            </Reveal>
          </div>
          {compact && (
            <Reveal delay={0.2}>
              <HoverToy name="coin">
                <Magnetic>
                  <Link href="/pricing" className="btn btn-line bg-white/80">
                    FULL PRICING &amp; FAQS
                  </Link>
                </Magnetic>
              </HoverToy>
            </Reveal>
          )}
        </div>

        <Stagger as="ul" className="grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier, idx) => {
            const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry: ${tier.name}`)}`;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <StaggerItem key={tier.id} className="flex">
                <Tilt
                  max={6}
                  className={`group flex w-full flex-col justify-between rounded-3xl p-7 md:p-8 ${
                    tier.highlighted
                      ? "glass-card !border-blue shadow-[0_32px_68px_-32px_rgb(20_99_255/0.38)] ring-1 ring-blue/20"
                      : "glass-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="serif-accent text-2xl leading-none text-blue">{num}</span>
                        <span className="rounded-full bg-wash px-2.5 py-0.5 font-mono text-[0.72rem] text-body">
                          {tier.timeline}
                        </span>
                      </div>
                      {tier.badge && (
                        <span className="inline-flex items-center rounded-full bg-yellow px-3 py-1 font-mono text-[0.7rem] font-semibold text-ink shadow-sm">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-[clamp(1.6rem,2.3vw,1.95rem)] transition-colors group-hover:text-blue">
                      {tier.name}
                    </h3>

                    <div className="mt-5 flex items-baseline gap-2.5 border-b border-line/80 pb-5">
                      <span className="text-[clamp(2.4rem,3.8vw,3.1rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                        {tier.price}
                      </span>
                      <span className="font-mono text-[0.78rem] text-faint">{tier.unit}</span>
                    </div>

                    <p className="mt-5 font-sans text-[0.95rem] leading-relaxed text-body">
                      {tier.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 font-sans text-[0.88rem] text-body">
                      {tier.features.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-0.5 shrink-0">
                            <Check />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-line/80 pt-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-[0.76rem] text-faint">
                      <span>Live proof</span>
                      <Link href={`/work/${tier.proof.slug}`} className="mlink text-[0.78rem]">
                        {tier.proof.name} →
                      </Link>
                    </div>

                    <div className="mt-5 flex flex-col items-start gap-2.5">
                      <HoverToy name={tier.highlighted ? "rocket" : "coin"} side="right">
                        <Magnetic>
                          <a
                            href={profile.links.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className={`btn justify-center ${tier.highlighted ? "btn-blue" : "btn-line bg-white/80"}`}
                          >
                            {tier.ctaLabel}
                          </a>
                        </Magnetic>
                      </HoverToy>
                      <a
                        href={mailHref}
                        className="inline-flex items-center py-0.5 font-mono text-[0.76rem] text-body transition-colors hover:text-blue"
                      >
                        or email me about {tier.name.toLowerCase()} →
                      </a>
                    </div>
                  </div>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>

        {compact && (
          <Reveal delay={0.15} className="glass-pill mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4 font-sans text-[0.92rem] text-body">
            <p>
              Need an ongoing developer, a React Native mobile app, or a <span className="font-semibold text-ink">$150 Speed &amp; SEO Audit</span>?
            </p>
            <Link href="/pricing" className="mlink shrink-0">
              View retainers &amp; add-ons →
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
