import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { ArrowDown, Scribble } from "@/components/Icons";
import BootGate from "@/components/BootGate";
import HeroPortrait from "@/components/HeroPortrait";
import { HoverToy } from "@/components/Toys2";
import { Marquee, Parallax, Scramble, Terminal } from "@/components/motion/Fx";
import { CountUp, Magnetic, Reveal, ScrollTilt3D, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import DebugCorner from "@/components/sections/DebugCorner";
import { ScrollPipeline, StackGlobe } from "@/components/sections/FunSections";
import HorizontalWork from "@/components/sections/HorizontalWork";
import PricingSection from "@/components/sections/PricingSection";
import { JourneyStory } from "@/components/sections/StoryBlocks";
import { numbers, projects, stackFlat, wins } from "@/data/site";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const bySlug = (s: string) => featured.find((p) => p.slug === s)!;
  const picks = ["vieromind", "datok", "eplie", "zp-battle-zone", "leagun", "slidy"].map(bySlug);
  const firsts = wins.filter((w) => w.highlight);

  return (
    <>
      {/* 1. Hero: full screen */}
      <section className="dots relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
        <div className="wrap relative z-10 grid min-h-[calc(100svh-4.5rem)] items-center gap-6 pb-24 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-20 lg:pt-6">
          <BootGate className="relative z-10">
            <Reveal className="glass-pill inline-flex items-center gap-3 rounded-2xl py-2 pl-2.5 pr-4" y={12}>
              <span className="grid size-10 place-items-center rounded-xl bg-ink text-white shadow-md" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg>
              </span>
              <div className="font-mono text-[0.8rem] leading-tight">
                <p className="font-semibold text-ink">Umer Ejaz</p>
                <p className="flex items-center gap-1.5 text-body">
                  <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c26a] opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-[#28c26a]" /></span>
                  Open to new projects
                </p>
              </div>
            </Reveal>
            <h1 id="hero-title" className="mt-6 text-[clamp(2.6rem,10vw,4.75rem)] lg:text-[clamp(2.75rem,min(5.4vw,9.5svh),5.75rem)] leading-[0.95] tracking-[-0.045em]">
              <SplitWords text="I build websites" inView={false} delay={0.1} />{" "}
              <SplitWords text="that turn" inView={false} delay={0.25} />{" "}
              <span className="relative inline-block">
                <span className="serif-accent relative z-10 text-[1.1em] tracking-normal">visitors</span>
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.26em] w-[106%]" />
              </span>{" "}
              <SplitWords text="into customers." inView={false} delay={0.45} />
            </h1>
            <Reveal delay={0.55}>
              <p className="copy mt-6 !max-w-[36rem]">
                Next.js, MERN &amp; AI developer from Multan, Pakistan. Fast on a phone, found on Google, and engineered to convert.
              </p>
              <p className="mt-3 font-mono text-[0.86rem] text-body">
                <span className="text-faint">currently shipping:</span>{" "}
                <Scramble words={["SaaS products", "AI automations", "online stores", "3D web experiences", "mobile apps"]} className="font-semibold text-blue" />
              </p>
            </Reveal>
            <Reveal delay={0.65} className="mt-8 flex flex-wrap items-center gap-3">
              <HoverToy name="rocket"><Magnetic><a href="#story" className="btn btn-blue">READ THE STORY</a></Magnetic></HoverToy>
              <HoverToy name="coffee"><Magnetic><Link href="/work" className="btn btn-line bg-white/75">SEE PROJECTS</Link></Magnetic></HoverToy>
              <HoverToy name="coin"><Magnetic><Link href="/pricing" className="btn btn-line bg-white/75">PRICING</Link></Magnetic></HoverToy>
            </Reveal>
          </BootGate>
          <div id="hero-portrait" className="relative h-[52vh] min-h-[360px] lg:h-[min(76svh,46rem)]">
            <HeroPortrait />
          </div>
        </div>
        <a href="#story" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[0.7rem] text-body hover:text-blue">
          <span className="animate-bounce"><ArrowDown /></span>
          Scroll for the story
        </a>
      </section>

      {/* 2. Stack marquee */}
      <section className="border-b border-line bg-wash py-6" aria-label="Tech stack">
        <Marquee items={stackFlat} />
      </section>

      {/* 3. The story: five chapters, each with its own 3D scene */}
      <section id="story" className="scroll-mt-16 py-24 md:py-36" aria-labelledby="story-title">
        <div className="wrap">
          <div className="mb-14 max-w-3xl md:mb-24">
            <p className="font-mono text-[0.85rem] text-body">Chapter by chapter</p>
            <h2 id="story-title" className="mt-3 text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.95]">
              <SplitWords text="How a Data Science student" />
              <br />
              <span className="text-faint"><SplitWords text="ended up building the web." delay={0.2} /></span>
            </h2>
          </div>
          <JourneyStory />
        </div>
      </section>

      {/* 4. Play: duck + bug hunt */}
      <section className="border-y border-line bg-wash/60 py-24 md:py-32" aria-labelledby="play-title">
        <div className="wrap">
          <div className="mb-12 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
            <h2 id="play-title" className="h2"><SplitWords text="Take a break. Fix a bug." /></h2>
            <Reveal><p className="copy md:justify-self-end">Half of this job is finding bugs, the other half is explaining them to a rubber duck. The cat is just here for the warm laptop. Try all three. The bugs get faster.</p></Reveal>
          </div>
          <ScrollTilt3D><DebugCorner /></ScrollTilt3D>
        </div>
      </section>

      {/* 5. Wins */}
      <section className="overflow-hidden py-24 md:py-36" aria-labelledby="wins-title">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.85rem] text-body">Plot twist</p>
            <h2 id="wins-title" className="h2 mt-3">
              One device,{" "}
              <span className="relative inline-block">
                <span className="relative z-10">three</span>
                <Scribble className="absolute -bottom-1 left-[-4%] z-0 h-[0.3em] w-[108%]" />
              </span>{" "}
              first places.
            </h2>
            <Reveal>
              <p className="copy mt-6">
                Between client projects, our team built GLUCO-AGRI, a needle-free diabetes monitor. We took it to AgriThon 2025 at UAF Faisalabad,
                Venture Spark at MNSUAM and Entrevista 2026 at NCBA Multan, and came first every time.
              </p>
              <div className="mt-9"><HoverToy name="rocket"><Link href="/wins" className="btn btn-blue">READ THE WHOLE STORY</Link></HoverToy></div>
            </Reveal>
          </div>
          <ul className="grid grid-cols-3 gap-3 md:gap-5">
            {firsts.map((w, i) => (
              <li key={w.title} className={i === 1 ? "mt-14" : ""}>
                <Parallax speed={i === 1 ? 0.12 : 0.05}>
                  <Image src={w.image} alt={w.imageAlt} width={800} height={1000} quality={90} sizes="(min-width: 1024px) 14rem, 33vw" className="aspect-[4/5] w-full rounded-2xl border-[6px] border-white object-cover shadow-[0_24px_48px_-24px_rgb(14_15_20/0.45)]" />
                  <p className="mt-3 text-sm font-semibold">{w.title}</p>
                  <p className="font-mono text-[0.78rem] text-blue">{w.result}</p>
                </Parallax>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Today, in a terminal + numbers */}
      <section className="border-t border-line py-24 md:py-32" aria-labelledby="who-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[0.85rem] text-body">Where the story is now</p>
            <h2 id="who-title" className="h2 mt-3"><SplitWords text="Today, in one terminal." /></h2>
            <Reveal>
              <p className="copy mt-6">
                Backend at VieroMind, tech at TechEon, Technical Head at the Data Science Society, and still studying. The data habit stuck: I measure
                first, then design.
              </p>
            </Reveal>
            <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {numbers.map((n) => (
                <StaggerItem key={n.label}>
                  <CountUp to={n.value} suffix={n.suffix} className="block text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]" />
                  <p className="mt-2 font-mono text-[0.8rem] text-body">{n.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <ScrollTilt3D>
            <Terminal
              lines={[
                { cmd: "whoami", out: "umer-ejaz · next.js & mern developer · multan, pk" },
                { cmd: "cat now.txt", out: "founding engineer @ vieromind\ncto @ techeon partners\ntechnical head @ data science society mnsuam" },
                { cmd: "git log --oneline | wc -l", out: "125 repos · 58 live deployments", tone: "ok" },
                { cmd: "npm run hire-me", out: "✓ ready in 0.4s, linkedin.com/in/umerejazdev", tone: "ok" },
              ]}
            />
          </ScrollTilt3D>
        </div>
      </section>

      {/* 7. The stack, in 3D */}
      <section className="overflow-hidden border-t border-line py-24 md:py-32" aria-labelledby="stack-title">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-mono text-[0.85rem] text-body">The toolbox</p>
            <h2 id="stack-title" className="h2 mt-3"><SplitWords text="18 tools, one globe." /></h2>
            <Reveal>
              <p className="copy mt-6">
                Everything I build with, as real 3D logos. Drag the globe to spin it, hover a logo to see its name, click one to flip it. It also turns as
                you scroll.
              </p>
              <Link href="/uses" className="mlink mt-7 inline-block">What I use each one for</Link>
            </Reveal>
          </div>
          <StackGlobe />
        </div>
      </section>

      {/* 8. A taste of the work */}
      <HorizontalWork
        projects={picks}
        heading={
          <div>
            <h2 className="h2"><SplitWords text="Best things I've shipped" /></h2>
            <p className="mt-4 max-w-md font-sans text-[0.98rem] leading-relaxed text-white/70">Six flagship builds across SaaS, AI, mobile, and client work. All 26 live case studies live on the Projects page.</p>
          </div>
        }
      />

      {/* 9. Process, as a scroll-driven 3D flight */}
      <ScrollPipeline />

      {/* 10. Pricing preview */}
      <PricingSection compact />

      <CtaBand />
    </>
  );
}
