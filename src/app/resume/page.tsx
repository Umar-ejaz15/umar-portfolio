import type { Metadata } from "next";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Magnetic, Reveal, SplitWords } from "@/components/motion/Reveal";
import { experience, profile, projects, resumeUrl, skills, wins } from "@/data/site";
import { Toy } from "@/components/Toys2";

export const metadata: Metadata = pageMeta({ title: "Résumé (One-Page PDF)", description: "Download the one-page, ATS-friendly résumé of Umer Ejaz, full-stack developer (Next.js, MERN) in Multan, Pakistan.", path: "/resume" });

export default function ResumePage() {
  return (
    <section className="dots py-16 md:py-24">
      <JsonLd data={breadcrumbJsonLd("Résumé", "/resume")} />
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <h1 className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.95]">
            <SplitWords text="One page." inView={false} />
            <br />
            <SplitWords text="Everything." inView={false} delay={0.15} />
          </h1>
          <Reveal delay={0.25}>
            <p className="copy mt-6">
              My résumé in a single page, in a plain one-column layout that applicant tracking systems read correctly. Updated November 2026.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><a href={resumeUrl} download className="btn btn-blue">DOWNLOAD PDF</a></Magnetic>
              <Magnetic><a href={resumeUrl} target="_blank" rel="noreferrer" className="btn btn-line">OPEN IN NEW TAB</a></Magnetic>
            </div>
            <Toy name="paper" className="mt-6 h-64 w-64" lines={["Stamped: ATS-friendly.", "One page. Promise.", "Parsed cleanly by robots."]} />
            <p className="mt-4 font-mono text-[0.85rem] text-body">
              Prefer to talk? <a href={`mailto:${profile.email}`} className="mlink">{profile.email}</a>
            </p>
          </Reveal>
        </div>
        <Reveal y={50}>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="group block" aria-label="Open the résumé PDF">
            <Image src="/resume/preview.png" alt="Preview of Umer Ejaz's one-page résumé" width={1632} height={2112} quality={90} sizes="(min-width: 1024px) 40rem, 100vw" className="w-full rounded-lg border border-line bg-white shadow-[0_40px_80px_-40px_rgb(14_15_20/0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-0.5deg]" />
          </a>
        </Reveal>
      </div>
      {/* The same résumé as text, so search engines, AI assistants and screen readers can read it. */}
      <div className="wrap mt-24 max-w-3xl">
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-tight">The résumé, as text</h2>
        <p className="copy mt-4">
          Full-stack developer and Data Science student who builds fast, SEO-ready web apps with Next.js, React, Node.js and PostgreSQL, and mobile
          apps with React Native.
        </p>
        <h3 className="mt-12 text-2xl">Experience</h3>
        <div className="mt-4 divide-y divide-line">
          {experience.map((e) => (
            <div key={e.role + e.org} className="py-5">
              <p className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">{e.role}, {e.org}</span>
                <span className="font-mono text-[0.85rem] text-faint">{e.when}</span>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-body">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mt-12 text-2xl">Selected projects</h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
          {projects.filter((p) => p.featured).slice(0, 6).map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="mlink font-semibold text-ink">{p.name}</Link>: {p.tagline}. {p.stack.join(", ")}.
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-2xl">Achievements</h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
          {wins.map((w) => (
            <li key={w.title}><span className="font-semibold text-ink">{w.result}, {w.title}</span>, {w.place}</li>
          ))}
        </ul>
        <h3 className="mt-12 text-2xl">Education</h3>
        <p className="mt-4 text-body">{profile.education.degree}, {profile.education.school}, {profile.education.years}</p>
        <h3 className="mt-12 text-2xl">Skills</h3>
        <ul className="mt-4 space-y-2 text-body">
          {skills.map((s) => (
            <li key={s.group}><span className="font-semibold text-ink">{s.group}:</span> {s.items.join(", ")}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
