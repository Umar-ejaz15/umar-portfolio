import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { projects } from "@/data/site";

export const alt = "Project case study by Umer Ejaz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  const [cover, logo] = await Promise.all([
    readFile(join(process.cwd(), "public", p.image)),
    readFile(join(process.cwd(), "public/logo-512.png")),
  ]);
  const src = `data:image/jpeg;base64,${cover.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f7fb", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 470, padding: 56 }}>
          <span style={{ fontSize: 24, color: "#545b6a" }}>Case study · {p.category}</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 66, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: "#0e0f14" }}>{p.name}</span>
            <span style={{ fontSize: 26, color: "#545b6a", marginTop: 18, lineHeight: 1.3 }}>{p.tagline}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={44} height={44} alt="" />
            <span style={{ fontSize: 24, fontWeight: 700, color: "#11141c" }}>Umer Ejaz</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", paddingRight: 48 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={680} height={425} style={{ borderRadius: 16, border: "1px solid #e6e9f0", objectFit: "cover", objectPosition: "top" }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
