import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd, pageMeta, profilePageJsonLd } from "@/lib/seo";
import Image from "next/image";
import { CtaBand } from "@/components/Bits";
import { Check, Scribble } from "@/components/Icons";
import { Keycaps } from "@/components/Toys";
import { OfficeCat } from "@/components/sections/FunSections";
import { Parallax } from "@/components/motion/Fx";
import { Magnetic, Reveal, ScrollTilt3D, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { JourneyStory } from "@/components/sections/StoryBlocks";
import { experience, profile, resumeUrl, skills } from "@/data/site";

export const metadata: Metadata = pageMeta({ title: "About Umer Ejaz", description: "The story of Umer Ejaz: Data Science student at MNSUAM, Founding Engineer at VieroMind, CTO at TechEon, and full-stack Next.js developer in Multan.", path: "/about" });

const values = [
  ["Fast on a real phone", "I test on a mid-range Android on mobile data, not office Wi-Fi."],
  ["Found on Google", "Search Console, structured data and clean HTML from the first deploy."],
  ["Honest timelines", "Clear scope up front, small releases, no surprises at the end."],
  ["Own it end to end", "Design, backend, deployment and the fixes after launch."],
];

export default function AboutPage() {
  const keys = ["Next.js", "React", "TypeScript", "Node.js", "Express", "Postgres", "MongoDB", "Prisma", "Tailwind", "GSAP", "Three.js", "Python", "Pandas", "Power BI", "Vercel", "SEO", "Stripe", "Git"];
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd("About", "/about"), profilePageJsonLd()]} />
      {/* Hero */}
      <section className="dots relative overflow-hidden border-b border-line">
        <div className="wrap relative z-10 grid min-h-[80svh] items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.92]">
              <SplitWords text="Hi, I'm Umer." inView={false} />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-7 text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-snug tracking-[-0.02em]">
                Slow, hard-to-find websites quietly lose{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">customers.</span>
                  <Scribble className="absolute -bottom-0.5 left-[-3%] z-0 h-[0.35em] w-[106%]" />
                </span>{" "}
                I build the fast ones.
              </p>
              <p className="copy mt-6">
                Next.js and MERN developer, Data Science student, and the person who will check your site on a cheap phone before telling you
                it&apos;s done. I own projects end to end: design, backend, deployment and search.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Magnetic><a href={resumeUrl} download className="btn btn-blue">DOWNLOAD RÉSUMÉ</a></Magnetic>
                <Magnetic><a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-line">LINKEDIN</a></Magnetic>
              </div>
            </Reveal>
          </div>
          <Reveal y={40} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-2 -z-10 rotate-3 sm:-inset-4 rounded-[2rem] bg-blue" aria-hidden="true" />
            <div className="absolute -inset-2 -z-20 -rotate-3 sm:-inset-4 rounded-[2rem] bg-yellow" aria-hidden="true" />
            <Image quality={90} src="/events/profile-photo.png" alt="Portrait of Umer Ejaz" width={633} height={633} sizes="28rem" priority className="aspect-square w-full rounded-3xl border-8 border-white object-cover" />
            <p className="absolute -bottom-5 left-2 rounded-xl sm:-left-4 bg-ink px-4 py-2.5 font-mono text-[0.8rem] text-white shadow-xl">Based in {profile.location}</p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-36" aria-labelledby="story">
        <div className="wrap">
          <h2 id="story" className="mb-16 text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.95] md:mb-24">
            <SplitWords text="The story so far" />
          </h2>
          <JourneyStory />
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line bg-ink py-24 text-white md:py-32" aria-labelledby="val">
        <div className="wrap">
          <h2 id="val" className="h2"><SplitWords text="What I care about" /></h2>
          <Stagger as="ul" className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2">
            {values.map(([t, d]) => (
              <StaggerItem key={t} className="bg-ink p-8 transition-colors duration-300 hover:bg-white/[0.04] md:p-10">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-3 font-mono text-[0.88rem] leading-relaxed text-white/65">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Experience */}
      <section className="py-24 md:py-32" aria-labelledby="exp">
        <div className="wrap">
          <h2 id="exp" className="h2"><SplitWords text="Experience" /></h2>
          <Stagger as="ol" className="mt-12 divide-y divide-line border-y border-line">
            {experience.map((e) => (
              <StaggerItem key={e.org} className="group grid gap-4 py-10 md:grid-cols-[17rem_1fr] md:gap-12">
                <div>
                  <p className="font-mono text-[0.8rem] text-faint">{e.when}</p>
                  <h3 className="mt-2 text-2xl transition-colors group-hover:text-blue">{e.org}</h3>
                  <p className="font-mono text-[0.8rem] text-body">{e.where}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-blue">{e.role}</p>
                  <ul className="mt-3 space-y-2 font-mono text-[0.88rem] leading-relaxed text-body">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3"><Check />{pt}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Skills: physics keycaps */}
      <section className="border-t border-line bg-wash py-24 md:py-32" aria-labelledby="sk">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 id="sk" className="h2"><SplitWords text="My keyboard" /></h2>
            <Reveal>
              <p className="copy mt-5">Every key is something I use on real projects. Click a key to throw it.</p>
              <div className="mt-10 space-y-6">
                {skills.map((s) => (
                  <div key={s.group}>
                    <h3 className="font-mono text-[0.8rem] text-faint">{s.group}</h3>
                    <p className="mt-1 font-mono text-[0.88rem] text-ink">{s.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <ScrollTilt3D className="glass-card h-[340px] overflow-hidden rounded-3xl sm:h-[460px] md:h-[540px]">
            <Keycaps labels={keys} />
          </ScrollTilt3D>
        </div>
      </section>

      {/* Education + duck */}
      <section className="py-24 md:py-32" aria-labelledby="edu">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="edu" className="h2"><SplitWords text="Education" /></h2>
            <Reveal>
              <div className="mt-8 rounded-3xl border border-line p-8">
                <p className="font-mono text-[0.8rem] text-faint">{profile.education.years}</p>
                <h3 className="mt-2 text-2xl">{profile.education.degree}</h3>
                <p className="mt-1 font-mono text-[0.88rem] text-body">{profile.education.school} · CGPA 3.3</p>
                <p className="copy mt-4">Statistics, machine learning, data warehousing and visualisation. Semester projects include a Steam games analytics dashboard in Power BI.</p>
              </div>
            </Reveal>
          </div>
          <Parallax speed={0.1}>
            <OfficeCat className="mx-auto h-72 w-72" />
          </Parallax>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
