import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Umer Ejaz, Next.js & MERN developer in Multan, Pakistan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/events/profile-photo.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #d9dee8 1.5px, transparent 1.6px)", backgroundSize: "26px 26px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={92} height={92} style={{ borderRadius: 999, border: "4px solid white" }} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 34, fontWeight: 700, color: "#0e0f14" }}>Umer Ejaz</span>
              <span style={{ fontSize: 24, color: "#545b6a" }}>Next.js & MERN developer · Multan, Pakistan</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: "#0e0f14" }}>
            <span>I build websites that turn</span>
            <span style={{ display: "flex" }}>
              <span style={{ background: "#ffd60a", padding: "0 10px" }}>visitors</span>&nbsp;into customers.
            </span>
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
            <span style={{ background: "#1463ff", color: "white", padding: "10px 20px", borderRadius: 8 }}>58 live projects</span>
            <span style={{ border: "2px solid #0e0f14", padding: "8px 20px", borderRadius: 8 }}>3 first places</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
