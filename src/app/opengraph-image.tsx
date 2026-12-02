import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Umer Ejaz, Next.js, SaaS & AI automation developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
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
              <img src={src} width={92} height={92} style={{ borderRadius: 999, border: "4px solid white" }} alt="" />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 34, fontWeight: 700, color: "#11141c" }}>Umer Ejaz</span>
                <span style={{ fontSize: 24, color: "#4b5366" }}>Next.js, SaaS &amp; AI Automation Developer · Worldwide</span>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={76} height={76} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: "#11141c" }}>
            <span>Websites, SaaS &amp; AI</span>
            <span style={{ display: "flex" }}>
              <span style={{ background: "#ffd60a", padding: "0 10px" }}>built</span>&nbsp;to convert.
            </span>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
            <span style={{ background: "#1463ff", color: "white", padding: "10px 20px", borderRadius: 8 }}>58 live deployments</span>
            <span style={{ border: "2px solid #11141c", padding: "8px 20px", borderRadius: 8 }}>3x 1st place</span>
            <span style={{ border: "2px solid #11141c", padding: "8px 20px", borderRadius: 8 }}>Fixed packages</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
