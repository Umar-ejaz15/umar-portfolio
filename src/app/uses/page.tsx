import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/Bits";
import { Keycaps } from "@/components/Toys";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMeta({ title: "Tools & Stack I Use", description: "The languages, frameworks and tools Umer Ejaz uses: Next.js, React, TypeScript, Node.js, PostgreSQL, MongoDB, Prisma and Vercel.", path: "/uses" });

const groups = [
  { title: "Building the front end", items: [["Next.js", "My default for every site and app: fast pages, good SEO"], ["React", "Components and interactivity"], ["TypeScript", "On every new project"], ["Tailwind CSS", "Styling that stays consistent"], ["GSAP & Motion", "Scroll and interface animation"], ["Three.js / R3F", "The 3D on this site"]] },
  { title: "Building the back end", items: [["Node.js & Express", "REST APIs"], ["PostgreSQL", "When data has relationships"], ["MongoDB", "When it doesn't"], ["Prisma", "Type-safe database access"], ["JWT & OAuth", "Sign-in and roles"], ["Stripe, PayPal, JazzCash", "Taking payments"]] },
  { title: "Working with data", items: [["Python & Pandas", "Cleaning and analysis"], ["scikit-learn & TensorFlow", "Models for society projects"], ["Power BI", "Dashboards for coursework"], ["Recharts", "Charts inside web apps"]] },
  { title: "Shipping", items: [["Git & GitHub", "125 public repos"], ["Vercel", "58 deployments and counting"], ["Google Search Console", "Indexing and search health"], ["VS Code", "Editor"]] },
];

export default function UsesPage() {
  const keys = ["Next.js", "React", "TS", "Tailwind", "Node", "Postgres", "Mongo", "Prisma", "GSAP", "Three", "Python", "Vercel", "Git", "VS Code"];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Uses", "/uses")} />
      <section className="dots border-b border-line">
        <div className="wrap grid min-h-[70svh] items-center gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h1 className="text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]"><SplitWords text="What I use" inView={false} /></h1>
            <Reveal immediate><p className="copy mt-6">The tools behind every project on this site. Throw the keys around while you read.</p></Reveal>
          </div>
          <div className="h-[320px] overflow-hidden rounded-3xl border border-line bg-white sm:h-[420px]">
            <Keycaps labels={keys} />
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-16 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="text-3xl"><SplitWords text={g.title} /></h2>
              <Stagger as="ul" className="mt-6 divide-y divide-line border-y border-line">
                {g.items.map(([t, d]) => (
                  <StaggerItem key={t} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                    <span className="font-semibold">{t}</span>
                    <span className="font-mono text-[0.82rem] text-body">{d}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          ))}
        </div>
        <div className="wrap mt-16 border-t border-line pt-12">
          <h2 className="text-2xl font-semibold">How I pick a stack for client builds</h2>
          <p className="copy mt-4">
            Every choice above is optimized for shipping reliable products without maintenance drag. For marketing sites, SaaS products,
            and e-commerce stores, Next.js with TypeScript and PostgreSQL or MongoDB gives fast initial HTML, predictable Core Web Vitals,
            and straightforward handoff to in-house teams. See how these tools come together in{" "}
            <Link href="/work" prefetch={false} className="mlink">shipped case studies</Link> or explore{" "}
            <Link href="/services" prefetch={false} className="mlink">development and SEO services</Link>.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
