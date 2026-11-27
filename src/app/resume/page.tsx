import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Magnetic, Reveal, SplitWords } from "@/components/motion/Reveal";
import { profile, resumeUrl } from "@/data/site";
import { Toy } from "@/components/Toys2";

export const metadata: Metadata = pageMeta({ title: "Résumé (One-Page PDF)", description: "Download the one-page, ATS-friendly résumé of Umer Ejaz, full-stack developer (Next.js, MERN) in Multan, Pakistan.", path: "/resume" });

export default function ResumePage() {
  return (
    <section className="dots py-16 md:py-24">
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
            <Image src="/resume/preview.png" alt="Preview of Umer Ejaz's one-page résumé" width={1530} height={1980} quality={90} sizes="(min-width: 1024px) 40rem, 100vw" className="w-full rounded-lg border border-line bg-white shadow-[0_40px_80px_-40px_rgb(14_15_20/0.45)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-0.5deg]" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
