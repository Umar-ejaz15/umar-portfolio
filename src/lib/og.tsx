import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** The share card for an inner page: who, the page's headline, and one line under it. */
export async function ogCard({ kicker, title, line }: { kicker: string; title: string; line: string }) {
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/events/profile-photo.png")),
    readFile(join(process.cwd(), "public/logo-512.png")),
  ]);
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f9fafd", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #d9dee8 1.5px, transparent 1.6px)", backgroundSize: "26px 26px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} width={84} height={84} style={{ borderRadius: 999, border: "4px solid white" }} alt="" />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 32, fontWeight: 700, color: "#11141c" }}>Umer Ejaz</span>
                <span style={{ fontSize: 22, color: "#4b5366" }}>Next.js, SaaS &amp; AI Automation Developer · Worldwide</span>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={72} height={72} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span style={{ display: "flex", alignSelf: "flex-start", background: "#ffd60a", color: "#11141c", fontSize: 26, fontWeight: 700, padding: "6px 16px", borderRadius: 8 }}>{kicker}</span>
            <span style={{ fontSize: 72, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.02, color: "#11141c" }}>{title}</span>
            <span style={{ fontSize: 28, color: "#4b5366", lineHeight: 1.3 }}>{line}</span>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
