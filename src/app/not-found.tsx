import Link from "next/link";
import { Bug } from "@/components/Toys";

export default function NotFound() {
  return (
    <section className="dots grid min-h-[80vh] place-content-center px-6 py-16 text-center">
      <p className="font-mono text-sm text-faint">Error 404</p>
      <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">You found a bug.</h1>
      <p className="copy mx-auto mt-4">This page doesn&apos;t exist. The link may be old.</p>
      <div className="mt-6"><Bug /></div>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/work" className="btn btn-blue">SEE PROJECTS</Link>
        <Link href="/" className="btn btn-line">HOME</Link>
      </div>
    </section>
  );
}
