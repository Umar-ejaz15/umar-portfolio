import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHead } from "@/components/Bits";
import { archive, profile, projects } from "@/data/site";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Toy } from "@/components/Toys2";

export const metadata: Metadata = pageMeta({ title: "Archive of Earlier Projects", description: "Earlier projects, client portfolios and experiments by Umer Ejaz, from first React apps in 2024 to today.", path: "/archive" });

export default function ArchivePage() {
  const earlier = projects.filter((p) => !p.featured);
  return (
    <>
      <PageHead
        title="Archive"
        lede="How I got here: client portfolios, experiments and the projects I learned on, from my first React apps in 2024 to today."
      >
        <p className="mt-6 font-mono text-[0.85rem] text-body">
          125 public repositories on <a href={profile.links.github} target="_blank" rel="noreferrer" className="mlink">GitHub</a>.
        </p>
      </PageHead>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <h2 className="h2"><SplitWords text="Earlier projects" /></h2>
          <Stagger as="ul" className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {earlier.map((p) => (
              <StaggerItem key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-2xl border border-line bg-wash transition-transform duration-500 group-hover:-translate-y-1">
                    <Image quality={90} src={`/projects/${p.slug}/mockup.png`} alt={`${p.name} on a laptop and a phone`} width={1200} height={760} sizes="(min-width: 1024px) 22rem, 100vw" className="aspect-[16/10] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="mt-4 text-xl group-hover:text-blue">{p.name}</h3>
                  <p className="font-mono text-[0.8rem] text-body">{p.tagline}, {p.year}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <h2 className="h2 mt-28"><SplitWords text="Everything else" /></h2>
          <table className="mt-8 w-full text-left">
            <caption className="sr-only">More projects from GitHub and Vercel</caption>
            <thead className="font-mono text-[0.78rem] text-faint">
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-3 pr-4 font-normal">Project</th>
                <th scope="col" className="hidden py-3 pr-4 font-normal sm:table-cell">What it is</th>
                <th scope="col" className="py-3 text-right font-normal">Year</th>
              </tr>
            </thead>
            <tbody>
              {archive.map((a) => (
                <tr key={a.name} className="border-b border-line align-top transition-colors hover:bg-wash">
                  <td className="py-4 pr-4 font-semibold">
                    {a.href ? (
                      <a href={a.href} target="_blank" rel="noreferrer" className="hover:text-blue hover:underline">{a.name}</a>
                    ) : (
                      a.name
                    )}
                    <span className="mt-0.5 block font-mono text-[0.8rem] font-normal text-body sm:hidden">{a.note}</span>
                  </td>
                  <td className="hidden py-4 pr-4 font-mono text-[0.85rem] text-body sm:table-cell">{a.note}</td>
                  <td className="py-4 text-right font-mono text-[0.85rem] tabular-nums text-faint">{a.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="border-t border-line bg-wash py-20 md:py-28" aria-labelledby="saved">
        <div className="wrap grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 id="saved" className="h2"><SplitWords text="Old code, saved." /></h2>
            <Reveal>
              <p className="copy mt-5">
                My first repos were a palindrome checker and a countdown timer in Python. Then a TypeScript task series, shared on LinkedIn one
                task at a time. None of it is impressive on its own, and all of it is why ZP Battle Zone shipped on time. Click the disk.
              </p>
            </Reveal>
          </div>
          <Toy name="floppy" label="archive/" className="mx-auto h-64 w-64 md:h-72 md:w-72" lines={["Loading v1.0…", "Saved in 2024.", "Insert disk 2 of 125."]} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
