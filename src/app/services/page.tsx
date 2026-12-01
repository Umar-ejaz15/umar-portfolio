import type { Metadata } from "next";
import { JsonLd, pageMeta, servicesJsonLd } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { Check } from "@/components/Icons";
import { HoverToy, Toy } from "@/components/Toys2";
import { Reveal, SplitWords, Stagger, StaggerItem, Tilt } from "@/components/motion/Reveal";
import { process, profile } from "@/data/site";
import { ServicesStory } from "@/components/sections/StoryBlocks";

export const metadata: Metadata = pageMeta({
  title: "Web, SaaS & AI Automation Services",
  description:
    "Next.js websites, SaaS MVPs, online stores, AI & workflow automations, RAG chat, dashboards, and speed & SEO audits by Umer Ejaz, each backed by a live project.",
  path: "/services",
});

const services = [
  {
    title: "Business websites and landing pages",
    body: "A site that loads fast on a phone, explains what you do in one screen, and is set up for Google from the first deploy.",
    points: ["Next.js with static pages where possible", "On-page SEO, structured data, Search Console", "Analytics and a contact flow that actually reaches you"],
    proof: { name: "Techeon", slug: "techeon" },
  },
  {
    title: "SaaS products and web apps",
    body: "From the first sign-up screen to the pricing page: auth, dashboards, database and the API behind it.",
    points: ["Next.js, Node.js, PostgreSQL or MongoDB", "Auth with roles, JWT or OAuth", "AI features where they help the user"],
    proof: { name: "Slidy", slug: "slidy" },
  },
  {
    title: "Online stores",
    body: "A shop people trust enough to pay in: clear product pages, a cart that remembers, and the payment methods your buyers use.",
    points: ["Cart, wishlist and accounts", "Stripe, PayPal, JazzCash or bank transfer", "Fast product images and search"],
    proof: { name: "Mala by Kashmala", slug: "mala-by-kashmala" },
  },
  {
    title: "Dashboards, data and automations",
    body: "My degree is in Data Science, and I build custom workflow automations, RAG chat over company data, and clear reporting dashboards.",
    points: ["Lead, email, CRM, Slack and webhook automations", "RAG chat and LLM workflows grounded in your own data", "Interactive charts, maps and clean data pipelines"],
    proof: { name: "Ask Datok", slug: "datok" },
  },
  {
    title: "Speed and SEO audit",
    body: "Send your URL with the word “audit”. I check what slows the site down or hides it from Google and tell you what to fix first.",
    points: ["Core Web Vitals on a mid-range phone", "Indexing, meta tags and structured data", "A short, ordered list of fixes"],
    proof: { name: "Zain Ul Abdin", slug: "zain-ameen" },
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd(services)} />
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 grid min-h-[70svh] items-center gap-8 py-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-[0.8rem] uppercase tracking-[0.08em] text-blue">Capabilities</p>
            <h1 className="mt-3 text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]">
              <SplitWords text="What I can" inView={false} />{" "}
              <span className="serif-accent text-[1.06em] text-blue">build</span>{" "}
              <SplitWords text="for you" inView={false} delay={0.16} />
            </h1>
            <Reveal delay={0.2}>
              <p className="copy mt-6">Five things I do well, each with a live project you can open right now. No templates, no page builders: real code you own.</p>
            </Reveal>
          </div>
          <Toy name="rocket" className="mx-auto h-64 w-64 md:h-80 md:w-80" lines={["Ready for launch.", "Your project, shipped.", "Fast. Found. Live."]} />
        </div>
      </section>

      <section className="py-20 md:py-32" aria-labelledby="tour">
        <div className="wrap">
          <div className="mb-14 max-w-3xl md:mb-20">
            <p className="font-mono text-[0.85rem] text-body">Scroll through them</p>
            <h2 id="tour" className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]"><SplitWords text="Five ways I can help" /></h2>
          </div>
          <ServicesStory items={services.map((sv, i) => ({ year: `Service ${i + 1} of ${services.length}`, title: sv.title, body: `${sv.body} ${sv.points.join(". ")}.`, image: `/projects/${sv.proof.slug}/cover.jpg` }))} />
        </div>
      </section>

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="detail">
        <div className="wrap mb-10"><h2 id="detail" className="h2"><SplitWords text="Each one, with proof" /></h2></div>
        <Stagger as="ol" className="wrap space-y-6">
          {services.map((s, i) => (
            <StaggerItem key={s.title}>
              <Tilt max={3} className="glass-card group grid gap-6 rounded-3xl p-7 md:grid-cols-[1.2fr_1fr_auto] md:items-center md:p-10">
                <div>
                  <span className="serif-accent text-2xl text-blue">0{i + 1}</span>
                  <h2 className="mt-1 text-[clamp(1.6rem,3vw,2.25rem)] transition-colors group-hover:text-blue">{s.title}</h2>
                  <p className="copy mt-3">{s.body}</p>
                </div>
                <ul className="space-y-2 font-sans text-[0.9rem] text-body">
                  {s.points.map((pt) => <li key={pt} className="flex items-start gap-2.5"><span className="mt-0.5 shrink-0"><Check /></span><span>{pt}</span></li>)}
                </ul>
                <Link href={`/work/${s.proof.slug}`} className="mlink shrink-0">See {s.proof.name} →</Link>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="border-t border-line bg-wash py-20 md:py-28" aria-labelledby="how">
        <div className="wrap">
          <h2 id="how" className="h2"><SplitWords text="How we'd work together" /></h2>
          <Stagger as="ol" className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <StaggerItem key={p.step}>
                <span className="grid size-11 place-items-center rounded-full bg-ink font-mono text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="mt-5 text-2xl">{p.step}</h3>
                <p className="mt-2 font-mono text-[0.84rem] leading-relaxed text-body">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-14 flex flex-wrap gap-3">
            <HoverToy name="plane"><a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-blue">START ON LINKEDIN</a></HoverToy>
            <HoverToy name="coin"><Link href="/pricing" className="btn btn-line">SEE PRICING</Link></HoverToy>
            <HoverToy name="plane"><a href={`mailto:${profile.email}`} className="btn btn-line">EMAIL ME</a></HoverToy>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
