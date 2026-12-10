import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { CtaBand } from "@/components/Bits";
import { Toy } from "@/components/Toys2";
import { Terminal } from "@/components/motion/Fx";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { profile } from "@/data/site";

export const metadata: Metadata = pageMeta({ title: "How This Site Was Built", description: "The tech behind this portfolio: Next.js 16, React Three Fiber, GSAP ScrollTrigger, Lenis and Motion.", path: "/colophon" });

const parts = [
  ["Framework", "Next.js 16 with the App Router, every page statically generated."],
  ["Styling", "Tailwind CSS v4. Geist Sans for headlines, Geist Mono for body text."],
  ["3D", "React Three Fiber and drei. Every model (laptop, duck, rocket, floppy, keycaps) is built from code, no downloaded model files."],
  ["Physics", "A few lines of hand-written physics for the keycaps you can flick. No 2 MB engine."],
  ["Scrolling", "Lenis smooth scroll synced with GSAP ScrollTrigger for the pinned project row and parallax."],
  ["Motion", "Motion (Framer Motion) for headline reveals, staggered lists, magnetic buttons and page transitions."],
  ["Screenshots", "Captured from each live site at 2× in a headless browser, so they stay sharp on retina screens."],
  ["Accessibility", "Keyboard focus on everything, alt text on every image, and all motion turns off with the system “reduce motion” setting."],
];

export default function ColophonPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Colophon", "/colophon")} />
      <section className="dots border-b border-line">
        <div className="wrap grid min-h-[64svh] items-center gap-8 py-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="text-[clamp(3rem,8vw,6.25rem)] leading-[0.92]"><SplitWords text="How this site was built" inView={false} /></h1>
            <Reveal immediate><p className="copy mt-6">For the developers reading the source in DevTools. Hi. The code is on GitHub.</p></Reveal>
          </div>
          <Toy name="floppy" label="site.tsx" className="mx-auto h-64 w-64 md:h-80 md:w-80" lines={["Saved to disk.", "Ctrl+S, the original commit.", "1.44 MB of nostalgia."]} />
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr]">
          <Stagger as="div" className="divide-y divide-line border-y border-line">
            {parts.map(([k, v]) => (
              <StaggerItem as="div" key={k} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p className="font-semibold">{k}</p>
                <p className="font-mono text-[0.86rem] leading-relaxed text-body">{v}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <Terminal
              title="zsh — portfolio"
              lines={[
                { cmd: "npx create-next-app portfolio", out: "✓ created", tone: "ok" },
                { cmd: "npm i three @react-three/fiber gsap lenis motion", out: "added 5 packages", tone: "muted" },
                { cmd: "npm run build", out: "✓ 44 pages generated", tone: "ok" },
                { cmd: "vercel --prod", out: "✓ live", tone: "ok" },
              ]}
            />
            <p className="mt-6 font-mono text-[0.85rem] text-body">
              Source: <a href={profile.links.github} target="_blank" rel="noreferrer" className="mlink">github.com/Umar-ejaz15</a>
            </p>
            <div className="mt-8 rounded-2xl border border-line bg-wash p-6">
              <h2 className="text-xl font-semibold">Search &amp; performance architecture</h2>
              <p className="mt-2 font-sans text-[0.92rem] leading-relaxed text-body">
                Every route ships statically rendered HTML with canonical tags, Schema.org JSON-LD structured data, dynamic Open Graph
                cards, an XML sitemap, and plain-text <code className="font-mono text-[0.84rem]">/llms.txt</code> summaries. WebGL scenes
                load lazily after paint so content stays fast and crawlable. You can test the exact same signals on any website using the{" "}
                <Link href="/tools/seo-geo-checker" prefetch={false} className="mlink">free SEO &amp; GEO Checker</Link>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
