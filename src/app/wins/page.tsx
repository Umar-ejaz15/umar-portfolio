import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import Image from "next/image";
import { CtaBand } from "@/components/Bits";
import { Scribble } from "@/components/Icons";
import { Trophy3D } from "@/components/Scenes";
import { Parallax } from "@/components/motion/Fx";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { glucoAgri, wins } from "@/data/site";

export const metadata: Metadata = pageMeta({ title: "Wins: AgriThon, Venture Spark & Entrevista", description: "Three first places for GLUCO-AGRI, a needle-free diabetes monitor: AgriThon 2025 (UAF), Venture Spark (MNSUAM) and Entrevista 2026 (NCBA Multan).", path: "/wins" });

export default function WinsPage() {
  const firsts = wins.filter((w) => w.highlight);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Wins", "/wins")} />
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 grid min-h-[80svh] items-center gap-8 py-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-[clamp(3.25rem,8.5vw,6.75rem)] leading-[0.92]">
              <SplitWords text="Three wins," inView={false} />
              <br />
              <span className="relative inline-block">
                <SplitWords text="one device." inView={false} delay={0.15} className="relative z-10" />
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.28em] w-[106%]" />
              </span>
            </h1>
            <Reveal delay={0.3}>
              <p className="copy mt-7">
                In 2025 and 2026 our team took a needle-free diabetes monitor to three competitions and came first at all three. Along the way I
                competed at Pakistan&apos;s national DataFest and got hired out of a hackathon.
              </p>
            </Reveal>
            <Stagger as="ul" className="mt-10 flex flex-wrap gap-2">
              {firsts.map((w) => (
                <StaggerItem key={w.title} className="rounded-full bg-yellow px-4 py-2 font-mono text-[0.8rem] font-semibold">
                  1st · {w.title}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <div className="h-[44vh] min-h-[320px] lg:h-[66vh]" aria-hidden="true">
            <Trophy3D />
          </div>
        </div>
      </section>

      {/* The device */}
      <section className="py-24 md:py-32" aria-labelledby="dev">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Parallax speed={0.06}>
            <Image quality={90} src="/events/agrithon-2025.jpg" alt="Umer and Muhammad Aswad with the GLUCO-AGRI prototype and poster at AgriThon 2025" width={1423} height={1067} sizes="(min-width: 1024px) 36rem, 100vw" className="w-full rounded-3xl border-8 border-white object-cover shadow-[0_40px_80px_-40px_rgb(14_15_20/0.5)]" />
          </Parallax>
          <div>
            <h2 id="dev" className="h2"><SplitWords text="Meet GLUCO-AGRI" /></h2>
            <Reveal>
              <p className="copy mt-6">{glucoAgri.what}</p>
              <dl className="mt-10 grid gap-6 font-mono text-[0.86rem]">
                <div>
                  <dt className="text-faint">Team</dt>
                  <dd className="mt-1 text-ink">{glucoAgri.team.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-faint">Core technical team</dt>
                  <dd className="mt-1 text-ink">{glucoAgri.core.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-faint">Supervisor</dt>
                  <dd className="mt-1 text-ink">{glucoAgri.supervisor}</dd>
                </div>
                <div>
                  <dt className="text-faint">Representing</dt>
                  <dd className="mt-1 text-ink">Data Science Society and Institute of Computing, MNSUAM</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-line bg-wash py-24 md:py-32" aria-labelledby="tl">
        <div className="wrap">
          <h2 id="tl" className="h2 text-center"><SplitWords text="The timeline" /></h2>
          <ol className="relative mt-20 space-y-24 md:space-y-32">
            <span className="absolute bottom-0 left-[0.45rem] top-2 w-0.5 rounded bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
            {wins.map((w, i) => (
              <li key={w.title} className="relative grid gap-8 pl-10 md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  className={`absolute left-0 top-2 size-4 rounded-full border-[3px] border-wash md:left-1/2 md:-translate-x-1/2 ${w.highlight ? "bg-yellow shadow-[0_0_0_2px_#0e0f14]" : "bg-white shadow-[0_0_0_2px_#c9ced8]"}`}
                  aria-hidden="true"
                />
                <Reveal className={i % 2 ? "md:order-2 md:pl-6" : "md:pr-6 md:text-right"}>
                  <p className="font-mono text-[0.85rem] text-faint">{w.date}</p>
                  <h3 className="mt-2 text-[clamp(2rem,4vw,3rem)]">{w.title}</h3>
                  <p className={`mt-3 inline-block rounded-md px-2.5 py-1 font-mono text-[0.85rem] font-semibold ${w.highlight ? "bg-yellow text-ink" : "bg-white text-body"}`}>{w.result}</p>
                  <p className="mt-3 font-mono text-[0.85rem] text-body">{w.place}</p>
                  <p className={`copy mt-5 ${i % 2 ? "" : "md:ml-auto"}`}>{w.detail}</p>
                </Reveal>
                <Reveal className={i % 2 ? "md:order-1" : ""} delay={0.1} y={50}>
                  <Parallax speed={0.05}>
                    <Image quality={90} src={w.image} alt={w.imageAlt} width={1000} height={1000} sizes="(min-width: 768px) 34rem, 100vw" className="aspect-[5/4] w-full rounded-2xl border-8 border-white object-cover shadow-[0_30px_60px_-30px_rgb(14_15_20/0.45)]" />
                  </Parallax>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="lesson">
        <div className="wrap max-w-4xl text-center">
          <h2 id="lesson" className="text-[clamp(2rem,4.5vw,3.25rem)] leading-tight">
            <SplitWords text="Same habit as client work: build the real thing, put it in front of people, and fix what they find." />
          </h2>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
