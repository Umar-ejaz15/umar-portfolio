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
console.log(`textures: ${made} written, ${(before / 1e6).toFixed(1)} MB of sources -> ${(after / 1e6).toFixed(1)} MB in public/tex`);
