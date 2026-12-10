import type { Metadata } from "next";
import { JsonLd, pageMeta, projectJsonLd, projectTitle, metaDescription } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { Laptop3D } from "@/components/Scenes";
import Shot from "@/components/Shot";
import { Keycaps } from "@/components/Toys";
import { HoverToy, Toy } from "@/components/Toys2";
import { Parallax } from "@/components/motion/Fx";
import { Magnetic, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { type StoryItem } from "@/components/sections/Story";
import { WalkStory } from "@/components/sections/StoryBlocks";
import { gallery } from "@/data/gallery";
import { projects } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: projectTitle(p), description: metaDescription(`${p.summary} Built by Umer Ejaz with ${p.stack.join(", ")}.`), path: `/work/${p.slug}` });
}

// What each piece of the stack is for, in one plain line.
const roles: Record<string, string> = {
  "Next.js": "Pages, routing and server rendering for speed and SEO",
  React: "Interactive UI components",
  TypeScript: "Typed code that catches mistakes before users do",
  "Tailwind CSS": "Consistent, responsive styling",
  "Node.js": "Server logic and APIs",
  Express: "REST API routes",
  Prisma: "Type-safe database access",
  PostgreSQL: "Relational data storage",
  Zustand: "Lightweight app state (cart, wishlist, theme)",
  "Three.js": "3D product rendering",
  "AI APIs": "Text and content generation",
  Auth: "Sign-up, sign-in and roles",
  Payments: "Checkout and payment flows",
  "React Native": "A native mobile app from one React codebase",
  "Chrome Extension": "Runs right inside LinkedIn",
  Hono: "Fast API on Cloudflare Workers",
  Cloudflare: "Edge hosting and automatic deploys",
  Sanity: "Blog content the team can edit",
  RAG: "Finds the right records before the model answers",
  "LLM APIs": "Turns retrieved data into plain-language answers",
  Embeddings: "Matches a question to the data that answers it",
  "Search Console": "Indexing and search performance",
  SEO: "Meta tags, structured data and indexing",
  Vercel: "Hosting and deployments",
  GSAP: "Scroll and entrance animation",
};

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const sameCategory = projects.filter((x) => x.slug !== p.slug && x.category === p.category);
  const start = sameCategory.length > 0 ? i % sameCategory.length : 0;
  const related = [
    ...sameCategory.slice(start),
    ...sameCategory.slice(0, start),
  ].slice(0, 3);
  const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const g = gallery[p.slug] ?? { desktop: [], mobile: [] };
  const items = [
    { src: p.image, kind: "desktop" as const, alt: `${p.name}, first screen` },
    ...g.desktop.map((src, k) => ({ src, kind: "desktop" as const, alt: `${p.name}, section ${k + 2}` })),
    ...g.mobile.map((src, k) => ({ src, kind: "mobile" as const, alt: `${p.name} on a phone, screen ${k + 1}` })),
  ];

  // Walk-through: the features, paired with real screenshots of the live site.
  const shots = [p.image, ...g.desktop];
  const groups = Math.max(1, Math.min(shots.length, Math.ceil(p.features.length / 2)));
  const per = Math.ceil(p.features.length / groups);
  const walk: StoryItem[] = [
    { year: "The idea", title: p.tagline, body: p.summary, image: p.image },
    ...Array.from({ length: groups }, (_, k) => {
      const f = p.features.slice(k * per, k * per + per);
      return {
        year: `Feature ${k + 1}`,
        title: f[0] ?? p.name,
        body: f.length > 1 ? f.slice(1).join(". ") + "." : `Captured from the live site at ${host}.`,
        image: shots[(k + 1) % shots.length],
      };
    }),
    ...(g.mobile[0] ? [{ year: "On a phone", title: "Works on a phone, too", body: `Every page is checked at phone size before launch. This is ${p.name} at 390 pixels wide.`, image: g.mobile[0], fit: "contain" as const }] : []),
  ];

  return (
    <article>
      <JsonLd data={projectJsonLd(p.slug)} />
      {/* Hero */}
      <header className="dots border-b border-line">
        <div className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-8 py-12 lg:grid-cols-[1fr_1.15fr] lg:py-8">
          <div>
            <Reveal immediate>
              <nav aria-label="Breadcrumb" className="font-mono text-[0.8rem] text-body">
                <Link href="/work" prefetch={false} className="hover:text-blue">Projects</Link>
                <span className="px-2 text-faint">/</span>
                <span className="text-ink">{p.name}</span>
              </nav>
            </Reveal>
            <h1 className="mt-5 text-[clamp(2.6rem,10vw,4.75rem)] lg:text-[clamp(2.75rem,min(6.5vw,11svh),5.5rem)] leading-[0.95]">
              <SplitWords text={p.name} inView={false} delay={0.05} />
            </h1>
            <Reveal immediate>
              <p className="copy mt-5">{p.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                <li className="rounded-full bg-yellow px-3 py-1 font-mono text-[0.75rem] font-semibold">{p.category}</li>
                <li className="rounded-full bg-wash px-3 py-1 font-mono text-[0.75rem]">{p.year}</li>
                <li className="flex items-center gap-1.5 rounded-full bg-wash px-3 py-1 font-mono text-[0.75rem]">
                  <span className="size-1.5 rounded-full bg-[#28c26a]" aria-hidden="true" />
                  Live
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <HoverToy name="rocket"><Magnetic><a href={p.url} target="_blank" rel="noreferrer" className="btn btn-blue">VISIT LIVE SITE</a></Magnetic></HoverToy>
                {p.repo && <Magnetic><a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-line">VIEW CODE</a></Magnetic>}
              </div>
            </Reveal>
          </div>
          <div className="h-[38vh] min-h-[260px] sm:h-[46vh] lg:h-[min(64svh,40rem)]" aria-hidden="true">
            <Laptop3D src={p.image} />
          </div>
        </div>
      </header>

      {/* Facts */}
      <section className="border-b border-line" aria-label="Project facts">
        <Stagger as="div" className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 font-mono text-[0.85rem] md:grid-cols-4">
          <StaggerItem as="div"><p className="text-faint">Type</p><p className="mt-1 text-ink">{p.category}</p></StaggerItem>
          <StaggerItem as="div"><p className="text-faint">Year</p><p className="mt-1 text-ink">{p.year}</p></StaggerItem>
          <StaggerItem as="div"><p className="text-faint">Client</p><p className="mt-1 text-ink">{p.client ?? "Own product"}</p></StaggerItem>
          <StaggerItem as="div" className="min-w-0"><p className="text-faint">Live at</p><a href={p.url} target="_blank" rel="noreferrer" className="mt-1 block truncate text-blue hover:underline">{host}</a></StaggerItem>
        </Stagger>
      </section>

      {/* Walk-through story */}
      <section className="py-20 md:py-32" aria-labelledby="walk">
        <div className="wrap">
          <div className="mb-14 max-w-3xl md:mb-20">
            <h2 id="walk" className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
              <SplitWords text="A walk through" />
              <br />
              <span className="text-faint"><SplitWords text={p.name} delay={0.15} /></span>
            </h2>
          </div>
          <WalkStory items={walk} />
        </div>
      </section>

      {/* Mockup */}
      <section className="overflow-hidden bg-wash py-14 md:py-24" aria-label="Device mockup">
        <div className="wrap">
          <Parallax speed={0.08}>
            <Image quality={90} src={`/tex/projects/${p.slug}/card.webp`} alt={`${p.name} on a laptop and a phone`} width={1600} height={928} sizes="(min-width: 1024px) 66rem, 100vw" className="mx-auto h-auto w-full max-w-[66rem]" />
          </Parallax>
        </div>
      </section>

      {/* Stack: physics keycaps + what each is for */}
      <section className="py-20 md:py-32" aria-labelledby="stack">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <h2 id="stack" className="h2"><SplitWords text="Built with" /></h2>
            <Reveal>
              <p className="copy mt-4">
                {p.name} is a {p.category.toLowerCase()} build shipped in {p.year}{p.client ? ` for ${p.client}` : " as an independent product"}, deployed live at {host} using {p.stack.join(", ")}.
                The architecture prioritizes fast mobile rendering, clean semantic markup, structured metadata, and straightforward handoff so every core user flow stays reliable in production and discoverable in search.
              </p>
              <p className="mt-3 font-mono text-[0.82rem] text-body">Click any keycap to throw it, or review what each layer handles in {p.name}:</p>
            </Reveal>
            <Stagger as="div" className="mt-8 divide-y divide-line border-y border-line">
              {p.stack.map((s) => (
                <StaggerItem as="div" key={s} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5 font-mono text-[0.84rem]">
                  <p className="font-semibold text-ink">{s}</p>
                  <p className="text-body">{roles[s] ?? "Part of the build"}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="h-[300px] overflow-hidden rounded-3xl border border-line bg-wash sm:h-[420px] lg:h-[480px]">
            <Keycaps labels={p.stack.slice(0, 10)} />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-line py-20 md:py-28" aria-labelledby="shots">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="shots" className="h2"><SplitWords text="Every screen" /></h2>
            <p className="font-mono text-[0.82rem] text-body">Captured in HD from the live site. Click to enlarge, arrow keys to browse.</p>
          </div>
          <div className="mt-12">
            <Gallery items={items} host={host} />
          </div>
        </div>
      </section>

      {/* Ship it */}
      <section className="border-t border-line bg-wash py-16 md:py-24" aria-labelledby="ship">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <Toy name="rocket" className="mx-auto h-64 w-64 md:h-72 md:w-72" lines={["3, 2, 1… deployed.", "Shipped to production.", "Zero downtime. Probably.", "git push --force (kidding)"]} />
          <div>
            <h2 id="ship" className="h2"><SplitWords text="It's live. Go try it." /></h2>
            <Reveal>
              <p className="copy mt-4">Screenshots only tell half of it. Click the rocket to launch it, then open the real thing at {host}.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <HoverToy name="rocket"><a href={p.url} target="_blank" rel="noreferrer" className="btn btn-blue">OPEN THE LIVE SITE</a></HoverToy>
                <HoverToy name="plane"><Link href="/contact" className="btn btn-line">BUILD ONE LIKE THIS</Link></HoverToy>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20" aria-labelledby="rel">
          <div className="wrap">
            <h2 id="rel" className="text-3xl">More {p.category.toLowerCase()}</h2>
            <Stagger as="ul" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <StaggerItem key={r.slug}>
                  <Link href={`/work/${r.slug}`} prefetch={false} className="group block">
                    <div className="transition-transform duration-500 group-hover:-translate-y-1"><Shot src={r.image} alt={`${r.name} home page`} url={r.url} sizes="(min-width: 768px) 24rem, 100vw" /></div>
                    <h3 className="mt-4 text-xl group-hover:text-blue">{r.name}</h3>
                    <p className="font-mono text-[0.8rem] text-body">{r.tagline}</p>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Prev / next */}
      <nav aria-label="More projects" className="grid bg-ink text-white md:grid-cols-2">
        <Link href={`/work/${prev.slug}`} prefetch={false} className="group border-b border-white/10 p-8 md:border-b-0 md:border-r md:p-14">
          <p className="font-mono text-[0.8rem] text-white/50">Previous project</p>
          <p className="mt-3 text-[clamp(1.8rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-yellow">{prev.name}</p>
          <p className="mt-2 font-mono text-[0.8rem] text-white/55">{prev.tagline}</p>
        </Link>
        <Link href={`/work/${next.slug}`} prefetch={false} className="group p-8 md:p-14 md:text-right">
          <p className="font-mono text-[0.8rem] text-white/50">Next project</p>
          <p className="mt-3 text-[clamp(1.8rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-yellow">{next.name}</p>
          <p className="mt-2 font-mono text-[0.8rem] text-white/55">{next.tagline}</p>
        </Link>
      </nav>
    </article>
  );
}
