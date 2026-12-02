import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon, Scribble } from "@/components/Icons";
import { profile, resumeUrl } from "@/data/site";
import { Toy, HoverToy } from "@/components/Toys2";
import { Magnetic, Reveal, Stagger, StaggerItem, Tilt } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({ title: "Contact & Hire", description: "Hire Umer Ejaz for a Next.js website, SaaS product, online store, or a free speed and SEO audit. Reply via LinkedIn or email.", path: "/contact" });

const services = [
  ["Business websites and landing pages", "Fast on mobile, set up for search from day one."],
  ["SaaS products and web apps", "Next.js, Node.js, PostgreSQL or MongoDB, with auth and payments."],
  ["Online stores", "Checkout with Stripe, PayPal, JazzCash or bank transfer."],
  ["Speed and SEO fixes", "An audit of what slows your site down or hides it from Google, then the fixes."],
];

export default function ContactPage() {
  return (
    <section className="dots relative min-h-[calc(100svh-4rem)] overflow-hidden py-16 md:py-24">
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact")} />
      <div className="wrap relative z-10 grid gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="display">
            Let&apos;s build{" "}
            <span className="relative inline-block">
              <span className="relative z-10">something</span>
              <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.3em] w-[106%]" />
            </span>
          </h1>
          <p className="copy mt-7">
            Tell me what you&apos;re building, or send your URL with the word &ldquo;audit&rdquo;. The fastest way to reach me is a
            LinkedIn message.
          </p>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <HoverToy name="plane"><Magnetic><a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-blue">
              <LinkedInIcon /> MESSAGE ON LINKEDIN
            </a></Magnetic></HoverToy>
            <Magnetic><a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-line">
              <GitHubIcon /> GITHUB
            </a></Magnetic>
            <HoverToy name="floppy"><Magnetic><a href={resumeUrl} download className="btn btn-line">RÉSUMÉ PDF</a></Magnetic></HoverToy>
          </Reveal>
          <Toy name="plane" className="mt-8 h-60 w-full max-w-sm" lines={["Message sent. (Not really. Use the buttons.)", "Wheee!", "Delivered over HTTP/2.", "Loop-de-loop."]} />
          <p className="mt-8 font-mono text-[0.85rem] text-body">
            Email: <a href={`mailto:${profile.email}`} className="mlink">{profile.email}</a>
            <br />
            Want to see the work first? Start with <Link href="/work/zp-battle-zone" className="mlink">ZP Battle Zone</Link>.
          </p>
        </div>
        <Reveal y={40} className="self-start">
          <Tilt max={4} className="glass-card rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl">What I can build for you</h2>
            <Stagger as="ul" className="mt-6 divide-y divide-line/80">
              {services.map(([t, d], i) => (
                <StaggerItem key={t} className="py-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="serif-accent text-xl text-blue">0{i + 1}</span>
                    <p className="font-semibold">{t}</p>
                  </div>
                  <p className="mt-1 font-sans text-[0.92rem] leading-relaxed text-body">{d}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </Tilt>
        </Reveal>
      </div>
      <div className="wrap mt-20 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl">Good to include</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
            <li>What you are building and who it is for</li>
            <li>Your current site or app, if there is one</li>
            <li>The one result that would make it worth it</li>
            <li>A rough deadline</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Where I am</h2>
          <p className="mt-4 leading-relaxed text-body">
            Multan, Pakistan (PKT, UTC+5), working remotely with teams in Pakistan, the US and the Middle East. Calls in English or Urdu.
          </p>
        </div>
      </div>
    </section>
  );
}
