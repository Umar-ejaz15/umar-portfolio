import Link from "next/link";
import { profile, projects, resumeUrl } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Logo } from "./Logo";
import { HoverToy } from "./Toys2";

const cols = [
  { title: "Pages", links: [["/", "Home"], ["/work", "Projects"], ["/wins", "Wins"], ["/about", "About"], ["/archive", "Archive"], ["/contact", "Contact"]] },
  {
    title: "Free Tools",
    links: [
      ["/tools", "All Free Tools"],
      ["/tools/seo-geo-checker", "SEO & GEO Checker"],
      ["/tools/og-preview", "OG Card Previewer"],
      ["/tools/llms-txt-generator", "llms.txt & Schema"],
      ["/tools/mvp-estimator", "MVP & ROI Estimator"],
    ],
  },
  { title: "More", links: [["/services", "Services"], ["/pricing", "Pricing"], ["/now", "Now"], ["/uses", "Uses"], ["/resume", "Résumé"], ["/legal", "Legal"]] },
];

export default function Footer() {
  const recent = projects.filter((p) => p.featured).slice(0, 5);
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <Link href="/" className="group mb-5 inline-flex items-center gap-3">
              <Logo size={38} className="shrink-0 shadow-sm transition-transform duration-300 group-hover:-rotate-6" />
              <div className="leading-tight">
                <span className="block font-sans text-[1rem] font-semibold tracking-[-0.02em] text-ink group-hover:text-blue">Umer Ejaz</span>
                <span className="block font-mono text-[0.72rem] text-faint">Next.js · SaaS · AI</span>
              </div>
            </Link>
            <p className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">Let&apos;s build something fast.</p>
            <p className="mt-4 max-w-sm font-mono text-[0.85rem] leading-relaxed text-body">Next.js and MERN developer in Multan, Pakistan. Open to freelance projects, startup roles and internships.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <HoverToy name="plane"><a href={`mailto:${profile.email}`} className="btn btn-blue">EMAIL ME</a></HoverToy>
              <HoverToy name="floppy"><a href={resumeUrl} download className="btn btn-line">RÉSUMÉ</a></HoverToy>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-[0.78rem] text-faint">{c.title}</p>
                <ul className="mt-4 grid gap-2.5 font-mono text-[0.86rem]">
                  {c.links.map(([href, label]) => (
                    <li key={href}><Link href={href} prefetch={false} className="navlink text-ink hover:text-blue">{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="font-mono text-[0.78rem] text-faint">Recent work</p>
              <ul className="mt-4 grid gap-2.5 font-mono text-[0.86rem]">
                {recent.map((p) => (
                  <li key={p.slug}><Link href={`/work/${p.slug}`} prefetch={false} className="navlink text-ink hover:text-blue">{p.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.78rem] text-faint">Connect</p>
              <ul className="mt-4 grid gap-2.5 font-mono text-[0.86rem]">
                <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="navlink inline-flex items-center gap-2 text-ink hover:text-blue"><LinkedInIcon size={13} /> LinkedIn</a></li>
                <li><a href={profile.links.github} target="_blank" rel="noreferrer" className="navlink inline-flex items-center gap-2 text-ink hover:text-blue"><GitHubIcon size={13} /> GitHub</a></li>
                <li><a href={`mailto:${profile.email}`} className="navlink break-all text-ink hover:text-blue">Email</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-[0.78rem] text-faint">
          <p className="flex items-center gap-2.5">
            <Logo size={20} className="shrink-0" />
            <span>© 2026 Umer Ejaz. Built with Next.js, Three.js and too much chai.</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal" prefetch={false} className="hover:text-blue">Privacy &amp; Terms</Link>
            <Link href="/colophon" prefetch={false} className="hover:text-blue">Colophon</Link>
            <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#28c26a]" aria-hidden="true" />All systems operational</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
