import { profile } from "@/data/site";
import { Magnetic, Reveal, SplitWords } from "./motion/Reveal";
import { HoverToy } from "./Toys2";

/** Page header on the dotted grid, with an optional visual on the right. */
export function PageHead({
  title,
  lede,
  children,
  visual,
}: {
  title: React.ReactNode;
  lede: string;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="dots border-b border-line">
      <div className={`wrap grid items-center gap-8 py-16 md:py-20 ${visual ? "lg:grid-cols-[1fr_1.1fr] lg:py-12" : ""}`}>
        <div>
          <h1 className="display">{typeof title === "string" ? <SplitWords text={title} inView={false} /> : title}</h1>
          <Reveal delay={0.2}>
            <p className="copy mt-6">{lede}</p>
            {children}
          </Reveal>
        </div>
        {visual && (
          <div className="h-[40vh] min-h-[300px] lg:h-[56vh]" aria-hidden="true">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl bg-blue px-8 py-14 text-white shadow-[0_32px_68px_-30px_rgb(20_99_255/0.55)] ring-1 ring-white/20 md:px-14 md:py-16">
          <svg className="pointer-events-none absolute right-4 top-4 opacity-[0.14]" width="200" height="200" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.3" fill="#fff" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#d)" />
          </svg>
          <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
            <div>
              <h2 className="h2"><SplitWords text="Is your site slow or hard to find?" /></h2>
              <p className="mt-4 max-w-xl font-sans text-[1.02rem] leading-relaxed text-white/85">
                Send me your URL with the word &ldquo;audit&rdquo; and I&apos;ll tell you what&apos;s costing you customers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <HoverToy name="plane"><Magnetic><a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn bg-white text-blue hover:bg-yellow hover:text-ink">
                MESSAGE ON LINKEDIN
              </a></Magnetic></HoverToy>
              <HoverToy name="coffee"><Magnetic><a href={`mailto:${profile.email}`} className="btn border-[1.5px] border-white/60 text-white hover:bg-white/10">
                EMAIL ME
              </a></Magnetic></HoverToy>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="h2">
      {children}
    </h2>
  );
}
