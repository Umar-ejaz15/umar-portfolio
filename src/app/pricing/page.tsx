import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, pageMeta, pricingJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/Bits";
import { Check, Scribble } from "@/components/Icons";
import { HoverToy, Toy } from "@/components/Toys2";
import { Magnetic, Reveal, SplitWords, Stagger, StaggerItem, Tilt } from "@/components/motion/Reveal";
import PricingSection from "@/components/sections/PricingSection";
import PricingFaq from "@/components/sections/PricingFaq";
import { pricingAddons, pricingRetainer, profile } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Pricing & Packages",
  description:
    "Transparent fixed-scope pricing for Next.js websites, SaaS MVPs, AI automations, mobile apps, and monthly engineering retainers by Umer Ejaz.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingJsonLd()} />
      {/* Hero */}
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 grid min-h-[68svh] items-center gap-8 py-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-[0.8rem] uppercase tracking-[0.08em] text-blue">Simple, upfront pricing</p>
            <h1 className="mt-3 text-[clamp(3rem,8vw,6.25rem)] leading-[0.94]">
              <SplitWords text="Honest" inView={false} />{" "}
              <span className="relative inline-block">
                <span className="serif-accent relative z-10 text-[1.08em]">pricing,</span>
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.26em] w-[106%]" />
              </span>{" "}
              <SplitWords text="real code." inView={false} delay={0.28} />
            </h1>
            <Reveal delay={0.2}>
              <p className="copy mt-6">
                Fixed quotes agreed before we start, direct access to the engineer building your product, and 100% code ownership on handover.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <HoverToy name="coin">
                  <Magnetic>
                    <a href="#packages" className="btn btn-blue">
                      SEE PACKAGES
                    </a>
                  </Magnetic>
                </HoverToy>
                <HoverToy name="plane">
                  <Magnetic>
                    <a
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-line bg-white/80"
                    >
                      REQUEST CUSTOM QUOTE
                    </a>
                  </Magnetic>
                </HoverToy>
              </div>
            </Reveal>
          </div>
          <Toy
            name="coin"
            className="mx-auto h-64 w-64 md:h-80 md:w-80"
            lines={[
              "Fixed scope. Zero surprises.",
              "Click again for a speed audit!",
              "100% code ownership.",
              "Shipped fast on Next.js.",
            ]}
          />
        </div>
      </section>

      {/* Main 3 Fixed-Scope Packages */}
      <PricingSection id="packages" />

      {/* Monthly Engineering Partner */}
      <section className="border-t border-line py-16 md:py-24" aria-labelledby="retainer-title">
        <div className="wrap">
          <Reveal y={30}>
            <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-10 text-white md:px-12 md:py-14">
              <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
                <div>
                  <span className="inline-flex items-center rounded-full bg-yellow px-3 py-1 font-mono text-[0.74rem] font-semibold text-ink">
                    {pricingRetainer.badge}
                  </span>
                  <h2 id="retainer-title" className="mt-4 text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.02]">
                    {pricingRetainer.name}
                  </h2>
                  <p className="mt-4 max-w-xl font-mono text-[0.9rem] leading-relaxed text-white/75">
                    {pricingRetainer.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-baseline gap-3">
                    <span className="text-[clamp(2.5rem,5vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                      {pricingRetainer.price}
                    </span>
                    <span className="font-mono text-[0.85rem] text-white/60">
                      {pricingRetainer.unit} · {pricingRetainer.timeline}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-7">
                  <ul className="space-y-3 font-mono text-[0.84rem] text-white/85">
                    {pricingRetainer.features.map((feat) => (
                      <li key={feat} className="flex gap-3">
                        <Check />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <HoverToy name="rocket">
                      <Magnetic>
                        <a
                          href={profile.links.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-blue"
                        >
                          BOOK A RETAINER SLOT
                        </a>
                      </Magnetic>
                    </HoverToy>
                    <Link
                      href={`/work/${pricingRetainer.proof.slug}`}
                      className="font-mono text-[0.8rem] text-white/70 underline underline-offset-4 hover:text-yellow"
                    >
                      Proof: {pricingRetainer.proof.name}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Add-ons & Quick Starts */}
      <section className="border-t border-line bg-wash py-20 md:py-28" aria-labelledby="addons-title">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[0.85rem] text-body">Smaller wins &amp; platform extensions</p>
            <h2 id="addons-title" className="h2 mt-3">
              <SplitWords text="Add-ons and quick starts" />
            </h2>
          </div>

          <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
            {pricingAddons.map((addon, idx) => (
              <StaggerItem key={addon.name} className="flex">
                <Tilt
                  max={5}
                  className="glass-card flex w-full flex-col justify-between rounded-3xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[0.76rem] text-faint">
                      <span className="flex items-center gap-2">
                        <span className="serif-accent text-xl text-blue">0{idx + 1}</span>
                        {addon.timeline}
                      </span>
                      <span className="rounded-full bg-blue/10 px-2.5 py-0.5 font-semibold text-blue">
                        {addon.price}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl">{addon.name}</h3>
                    <p className="mt-3 font-sans text-[0.92rem] leading-relaxed text-body">
                      {addon.note}
                    </p>
                  </div>
                  <div className="mt-6 pt-4">
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(`Inquiry: ${addon.name}`)}`}
                      className="mlink"
                    >
                      Ask about this →
                    </a>
                  </div>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="border-t border-line py-20 md:py-28" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
          <div>
            <p className="font-mono text-[0.85rem] text-body">Common questions</p>
            <h2 id="faq-title" className="h2 mt-3">
              <SplitWords text="Before we start." />
            </h2>
            <Reveal delay={0.15}>
              <p className="copy mt-4">
                Have a custom app, mobile build, or tight deadline? Send a short brief and I&apos;ll reply within 24 hours with a clear timeline and price.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/work" className="mlink">
                  Browse 26 live projects
                </Link>
                <span className="text-line" aria-hidden="true">·</span>
                <Link href="/services" className="mlink">
                  See services
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal y={24}>
            <PricingFaq />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
