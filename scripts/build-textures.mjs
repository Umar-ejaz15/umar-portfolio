// Light WebP copies of project and event images for the 3D scenes and their placeholders.
// A laptop or phone screen in a scene is a few hundred pixels on screen, so the
// full-size screenshots (2400px, 300-600 KB) are wasted there.
// Output mirrors the source under public/tex/. Run: npm run textures
import sharp from "sharp";
import { readdir, stat, mkdir } from "node:fs/promises";
import { join, relative, dirname, basename } from "node:path";

const pub = join(import.meta.dirname, "..", "public");
const out = join(pub, "tex");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let before = 0, after = 0, made = 0;
for (const root of ["projects", "events"]) {
  for await (const src of walk(join(pub, root))) {
    if (!/\.(jpe?g|png)$/i.test(src) || basename(src).startsWith("mockup")) continue;
    const dst = join(out, relative(pub, src)).replace(/\.(jpe?g|png)$/i, ".webp");
    const [s, d] = await Promise.all([stat(src), stat(dst).catch(() => null)]);
    before += s.size;
    if (d && d.mtimeMs >= s.mtimeMs) { after += d.size; continue; } // already up to date
    const img = sharp(src);
    const { width = 0, height = 0 } = await img.metadata();
    // landscape screens 1280 wide, phone screens 640 wide, photos 1024 on the long side
    const resize = root === "events" ? { width: width >= height ? 1024 : undefined, height: height > width ? 1024 : undefined } : height > width ? { width: 640 } : { width: 1280 };
    await mkdir(dirname(dst), { recursive: true });
    await img.resize({ ...resize, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(dst);
    after += (await stat(dst)).size;
    made++;
  }
}
// Card images: the laptop-and-phone mockups cropped to the devices (the source is
// mostly empty margin), so the devices fill the project cards.
let cards = 0;
for (const e of await readdir(join(pub, "projects"), { withFileTypes: true })) {
  if (!e.isDirectory()) continue;
  const src = join(pub, "projects", e.name, "mockup.png");
  const s = await stat(src).catch(() => null);
  if (!s) continue;
  const dst = join(out, "projects", e.name, "card.webp");
  const d = await stat(dst).catch(() => null);
  if (d && d.mtimeMs >= s.mtimeMs) continue;
  // Crop to the solid device pixels (faint shadow ignored, or it pulls the devices
  // off-centre), then centre them on one fixed canvas so every card lines up.
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 40) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  // keep some soft shadow around the devices: the same margin on opposite sides,
  // so the devices stay centred and the shadow fades out instead of being cut
  const mx = Math.min(Math.round((x1 - x0) * 0.05), x0, info.width - 1 - x1);
  const my = Math.min(Math.round((y1 - y0) * 0.09), y0, info.height - 1 - y1);
  x0 -= mx; x1 += mx; y0 -= my; y1 += my;
  const CW = 1600, CH = 928; // every card image is this size
  const boxW = Math.round(CW * 0.98), boxH = Math.round(CH * 0.98);
  // fade the alpha to zero across the margin, so faint haze in the source
  // never shows as the edge of a box
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const crop = Buffer.alloc(cw * ch * 4);
  const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  for (let y = 0; y < ch; y++) {
    const fy = my ? smooth(Math.min(y, ch - 1 - y) / my) : 1;
    for (let x = 0; x < cw; x++) {
      const fx = mx ? smooth(Math.min(x, cw - 1 - x) / mx) : 1;
      const si = ((y + y0) * info.width + (x + x0)) * 4, di = (y * cw + x) * 4;
      crop[di] = data[si];
      crop[di + 1] = data[si + 1];
      crop[di + 2] = data[si + 2];
      crop[di + 3] = Math.round(data[si + 3] * fx * fy);
    }
  }
  const devices = await sharp(crop, { raw: { width: cw, height: ch, channels: 4 } })
    .resize({ width: boxW, height: boxH, fit: "inside" })
    .png()
    .toBuffer({ resolveWithObject: true });
  await mkdir(dirname(dst), { recursive: true });
  await sharp({ create: { width: CW, height: CH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: devices.data, left: Math.round((CW - devices.info.width) / 2), top: Math.round((CH - devices.info.height) / 2) }])
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(dst);
  cards++;
}
if (cards) console.log(`cards: ${cards} written`);
console.log(`textures: ${made} written, ${(before / 1e6).toFixed(1)} MB of sources -> ${(after / 1e6).toFixed(1)} MB in public/tex`);
