import type { Metadata } from "next";
import { JsonLd, pageMeta, workJsonLd } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { Devices3D } from "@/components/Scenes";
import WorkGrid from "@/components/WorkGrid";
import { gallery } from "@/data/gallery";
import { HoverToy, Toy } from "@/components/Toys2";
import { Marquee } from "@/components/motion/Fx";
import { CountUp, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { process, projects, stackFlat } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Projects & Case Studies",
  description:
    "26 live projects by Umer Ejaz: SaaS products, AI & RAG apps, esports platforms, dashboards and online stores built with Next.js, MERN and React Native.",
  path: "/work",
});

export default function WorkPage() {
  const featured = projects.filter((p) => p.featured);
  const archived = projects.filter((p) => !p.featured);
  const count = (c: string) => featured.filter((p) => p.category === c).length;
  const kinds = [
    { label: "Client sites", n: count("Client work"), note: "Agencies, a university, a YouTube creator" },
    { label: "SaaS products", n: count("SaaS"), note: "From idea to pricing page" },
    { label: "Data & AI", n: count("Data & AI"), note: "Dashboards, forecasts, AI assistants" },
    { label: "Online stores", n: count("Commerce"), note: "Carts, wishlists, local payments" },
  ];

  return (
    <>
      <JsonLd data={workJsonLd()} />
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 grid min-h-[76svh] items-center gap-8 py-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.8rem] uppercase tracking-[0.08em] text-blue">Selected work</p>
            <h1 className="mt-3 text-[clamp(3.5rem,9vw,7rem)] leading-[0.92]">
              <SplitWords text="Shipped" inView={false} />{" "}
              <span className="serif-accent text-[1.06em] text-blue">projects</span>
            </h1>
            <Reveal immediate>
              <p className="copy mt-6">
                Platforms, SaaS products, dashboards and online stores. Every one is live, and every one has its own page with HD
                screenshots, a phone view and how it was built.
              </p>
              <p className="mt-6 font-mono text-[0.85rem] text-body">
                Older work lives in the <Link href="/archive" prefetch={false} className="mlink">archive</Link>.
              </p>
            </Reveal>
          </div>
          <div className="h-[42vh] min-h-[320px] lg:h-[62vh]" aria-hidden="true">
            <Devices3D pairs={featured.filter((p) => gallery[p.slug]?.mobile[0]).map((p) => ({ desktop: p.image, mobile: gallery[p.slug].mobile[0] }))} />
          </div>
        </div>
      </section>

      <section className="border-b border-line" aria-label="Projects by type">
        <Stagger as="ul" className="wrap grid grid-cols-2 lg:grid-cols-4">
          {kinds.map((k) => (
            <StaggerItem key={k.label} className="border-line px-2 py-9 lg:border-r lg:px-8 lg:last:border-r-0">
              <CountUp to={k.n} className="block text-5xl font-semibold tracking-[-0.04em]" />
              <p className="mt-2 font-semibold">{k.label}</p>
              <p className="font-mono text-[0.78rem] text-body">{k.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <WorkGrid projects={featured} />
        </div>
      </section>

      <section className="border-t border-line py-14 md:py-20" aria-labelledby="more-projects">
        <div className="wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 id="more-projects" className="text-2xl font-semibold md:text-3xl">More shipped builds &amp; earlier case studies</h2>
              <p className="mt-2 font-mono text-[0.84rem] text-body">
                Client websites, AI experiments, dashboards and stores also documented in the <Link href="/archive" prefetch={false} className="mlink">full archive</Link>.
              </p>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {archived.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  prefetch={false}
                  className="group flex items-baseline justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-blue/40 hover:bg-wash"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink group-hover:text-blue">{p.name}</span>
                    <span className="mt-0.5 block truncate font-mono text-[0.76rem] text-body">{p.tagline}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[0.72rem] text-faint">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-wash py-20 md:py-28" aria-labelledby="how">
        <div className="wrap">
          <h2 id="how" className="h2"><SplitWords text="Same process, every project" /></h2>
          <Stagger as="ol" className="mt-12 grid gap-8 md:grid-cols-4">
            {process.map((p, i) => (
              <StaggerItem key={p.step}>
                <p className="font-mono text-[0.85rem] font-semibold text-blue">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl">{p.step}</h3>
                <p className="mt-2 font-mono text-[0.84rem] leading-relaxed text-body">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="chai">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <Toy name="coffee" className="mx-auto h-64 w-64 md:h-72 md:w-72" lines={["Fuel for project #59.", "Chai > coffee. Fight me.", "Refilling…"]} />
          <div>
            <h2 id="chai" className="h2"><SplitWords text="Every one started with a blank folder." /></h2>
            <Reveal>
              <p className="copy mt-5">
                And usually a cup of chai. 58 deployments later the routine is the same: understand the problem, build the smallest real
                version, put it online, then make it better. Click the cup if you need a refill.
              </p>
              <div className="mt-8"><HoverToy name="plane"><Link href="/contact" className="btn btn-blue">START YOURS</Link></HoverToy></div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-8" aria-label="Tech stack">
        <Marquee items={stackFlat} reverse />
      </section>
      <CtaBand />
    </>
  );
}
