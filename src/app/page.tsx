import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/Bits";
import { ArrowDown, Scribble } from "@/components/Icons";
import { Hero3D } from "@/components/Scenes";
import { Duck } from "@/components/Toys";
import { HoverToy } from "@/components/Toys2";
import { Marquee, Scramble, Terminal, Parallax } from "@/components/motion/Fx";
import { CountUp, Magnetic, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import HorizontalWork from "@/components/sections/HorizontalWork";
import Story from "@/components/sections/Story";
import { numbers, process, profile, projects, resumeUrl, stackFlat, wins } from "@/data/site";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const bySlug = (s: string) => featured.find((p) => p.slug === s)!;
  const screens = ["zp-battle-zone", "noor-ul-quran", "slidy", "mnsuam-research-portal", "commenty"].map((s) => bySlug(s).image);
  const picks = ["zp-battle-zone", "mnsuam-research-portal", "slidy", "noor-ul-quran", "nearcast", "redline", "census-dashboard"].map(bySlug);
  const firsts = wins.filter((w) => w.highlight);

  return (
    <>
      {/* 1. Hero: full screen */}
      <section className="dots relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
        <div className="wrap relative grid min-h-[calc(100svh-4rem)] items-center gap-6 pb-24 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-20 lg:pt-6">
          <div className="relative z-10">
            <Reveal className="flex items-center gap-3" y={12}>
              <Image src="/events/profile-photo.png" alt="Umer Ejaz" width={160} height={160} quality={90} className="size-14 rounded-full border-[3px] border-white object-cover shadow-lg" priority />
              <div className="font-mono text-[0.85rem] leading-tight">
                <p className="font-semibold">Umer Ejaz</p>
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
                <SplitWords text="visitors" inView={false} delay={0.35} className="relative z-10" />
                <Scribble className="absolute -bottom-1 left-[-3%] z-0 h-[0.28em] w-[106%]" />
              </span>{" "}
              <SplitWords text="into customers." inView={false} delay={0.45} />
            </h1>
            <Reveal delay={0.55}>
              <p className="copy mt-6 !max-w-[36rem]">
                Next.js &amp; MERN developer from Multan, Pakistan. Fast on a phone, found on Google.
              </p>
              <p className="mt-3 font-mono text-[0.9rem] text-body">
                <span className="text-faint">currently shipping:</span>{" "}
                <Scramble words={["SaaS products", "online stores", "dashboards", "landing pages", "esports platforms"]} className="font-semibold text-blue" />
              </p>
            </Reveal>
            <Reveal delay={0.65} className="mt-8 flex flex-wrap items-center gap-3">
              <HoverToy name="rocket"><Magnetic><Link href="/work" className="btn btn-blue">VIEW MY WORK</Link></Magnetic></HoverToy>
              <HoverToy name="floppy"><Magnetic><a href={resumeUrl} download className="btn btn-line">DOWNLOAD RÉSUMÉ</a></Magnetic></HoverToy>
            </Reveal>
          </div>
          <div className="relative h-[42vh] min-h-[320px] lg:h-[min(70svh,44rem)]" aria-hidden="true">
            <Hero3D images={screens} />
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

      {/* 3. whoami */}
      <section className="py-24 md:py-32" aria-labelledby="who-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 id="who-title" className="h2">
              <SplitWords text="A developer who started with data." />
            </h2>
            <Reveal>
              <p className="copy mt-6">
                I study Data Science at MNS University of Agriculture, Multan. Somewhere between Pandas notebooks and Power BI dashboards I
                fell for the web, and I&apos;ve been shipping for real clients since 2024.
              </p>
              <p className="copy mt-4">
                That mix still shapes how I build: I measure first, then design. Speed, search and clean data are not extras, they are the
                product.
              </p>
            </Reveal>
          </div>
          <Reveal y={40}>
            <Terminal
              lines={[
                { cmd: "whoami", out: "umer-ejaz · next.js & mern developer · multan, pk" },
                { cmd: "cat now.txt", out: "founding engineer @ vieromind\ncto @ techeon partners\npresident @ data science society mnsuam" },
                { cmd: "git log --oneline | wc -l", out: "125 repos · 58 live deployments", tone: "ok" },
                { cmd: "npm run hire-me", out: "✓ ready in 0.4s, linkedin.com/in/umerejazdev", tone: "ok" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* 4. Numbers */}
      <section className="border-y border-line" aria-label="In numbers">
        <Stagger as="ul" className="wrap grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {numbers.map((n) => (
            <StaggerItem key={n.label} className="px-2 py-10 lg:px-8">
              <CountUp to={n.value} suffix={n.suffix} className="block text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]" />
              <p className="mt-3 font-mono text-[0.82rem] text-body">{n.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* 5. Story chapters */}
      <section id="story" className="scroll-mt-16 py-24 md:py-36" aria-labelledby="story-title">
        <div className="wrap">
          <div className="mb-16 max-w-3xl md:mb-24">
            <h2 id="story-title" className="text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.95]">
              <SplitWords text="How I got here," />
              <br />
              <span className="text-faint"><SplitWords text="one year at a time." delay={0.2} /></span>
            </h2>
          </div>
          <Story />
        </div>
      </section>

      {/* 6. Work, horizontal */}
      <HorizontalWork
        projects={picks}
        heading={
          <div>
            <h2 className="h2"><SplitWords text="Things I've shipped" /></h2>
            <p className="mt-4 max-w-md font-mono text-[0.9rem] leading-relaxed text-white/60">Seven live products, each with a full case study.</p>
          </div>
        }
      />

      {/* 7. Process */}
      <section className="py-24 md:py-36" aria-labelledby="proc-title">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 id="proc-title" className="h2"><SplitWords text="How a project runs" /></h2>
            <Reveal><p className="copy md:justify-self-end">Four steps, the same every time, whether it&apos;s a landing page or a SaaS product.</p></Reveal>
          </div>
          <Stagger as="ol" className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <StaggerItem key={p.step} className="group bg-white p-8 transition-colors duration-300 hover:bg-wash">
                <span className="grid size-11 place-items-center rounded-full border-[1.5px] border-ink font-mono text-sm font-semibold transition-colors duration-300 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                  {i + 1}
                </span>
                <h3 className="mt-8 text-2xl">{p.step}</h3>
                <p className="mt-3 font-mono text-[0.85rem] leading-relaxed text-body">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 8. Wins */}
      <section className="overflow-hidden border-t border-line bg-wash py-24 md:py-36" aria-labelledby="wins-title">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 id="wins-title" className="h2">
              One device,{" "}
              <span className="relative inline-block">
                <span className="relative z-10">three</span>
                <Scribble className="absolute -bottom-1 left-[-4%] z-0 h-[0.3em] w-[108%]" />
              </span>{" "}
              first places.
            </h2>
            <Reveal>
              <p className="copy mt-6">
                GLUCO-AGRI is a needle-free diabetes monitor our team built at MNSUAM. It won AgriThon 2025 at UAF Faisalabad, Venture Spark
                at MNSUAM and Entrevista 2026 at NCBA Multan.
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

      {/* 9. Duck + resume */}
      <section className="pb-4 pt-24 md:pt-32" aria-labelledby="duck-title">
        <div className="wrap grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <Duck className="mx-auto h-72 w-72" />
          <div>
            <h2 id="duck-title" className="h2"><SplitWords text="Every developer needs a duck." /></h2>
            <Reveal>
              <p className="copy mt-5">
                Rubber duck debugging: explain your code to a duck and the bug usually shows itself. Mine wears glasses. Click him for advice,
                or grab my one-page résumé if you&apos;re hiring.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <HoverToy name="floppy"><a href={resumeUrl} download className="btn btn-line">DOWNLOAD RÉSUMÉ (PDF)</a></HoverToy>
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="mlink self-center">See the code on GitHub</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
