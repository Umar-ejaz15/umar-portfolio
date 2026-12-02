// Speed audit for the built site. Run after `next build`: npm run audit:speed
// Fails (exit 1) when a budget is broken, so it can gate a deploy.
import { readdir, readFile, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const BUDGET = {
  chunkGzKB: 250, // any single JS chunk, compressed
  totalGzKB: 1100, // all JS chunks the build emits, compressed
  textureKB: 260, // any file in public/tex
  photoKB: 700, // any source image in public/ that the browser might fetch directly
};
const problems = [];
const kb = (n) => Math.round(n / 1024);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

// 1. JavaScript
const chunks = [];
for await (const f of walk(join(root, ".next/static/chunks"))) {
  if (!f.endsWith(".js")) continue;
  const buf = await readFile(f);
  chunks.push({ f: relative(root, f), raw: buf.length, gz: gzipSync(buf).length });
}
if (!chunks.length) {
  console.error("No build found. Run `npx next build` first.");
  process.exit(1);
}
chunks.sort((a, b) => b.gz - a.gz);
const totalGz = chunks.reduce((s, c) => s + c.gz, 0);
console.log(`\nJavaScript: ${chunks.length} chunks, ${kb(totalGz)} KB compressed in total`);
for (const c of chunks.slice(0, 8)) console.log(`  ${String(kb(c.gz)).padStart(5)} KB gz  ${String(kb(c.raw)).padStart(5)} KB raw  ${c.f}`);
for (const c of chunks) if (kb(c.gz) > BUDGET.chunkGzKB) problems.push(`JS chunk ${c.f} is ${kb(c.gz)} KB gz (budget ${BUDGET.chunkGzKB}). Find what it holds and load it only where it is used.`);
if (kb(totalGz) > BUDGET.totalGzKB) problems.push(`All JS is ${kb(totalGz)} KB gz (budget ${BUDGET.totalGzKB}).`);

// 2. 3D textures: present, fresh and small
let texCount = 0;
for (const dir of ["projects", "events"]) {
  for await (const src of walk(join(root, "public", dir))) {
    if (!/\.(jpe?g|png)$/i.test(src) || /mockup\./.test(src)) continue;
    const dst = join(root, "public/tex", relative(join(root, "public"), src)).replace(/\.(jpe?g|png)$/i, ".webp");
    const [s, d] = await Promise.all([stat(src), stat(dst).catch(() => null)]);
    if (!d || d.mtimeMs < s.mtimeMs) problems.push(`Texture missing or stale for ${relative(root, src)}. Run npm run textures.`);
    else {
      texCount++;
      if (kb(d.size) > BUDGET.textureKB) problems.push(`Texture ${relative(root, dst)} is ${kb(d.size)} KB (budget ${BUDGET.textureKB}).`);
    }
  }
}
console.log(`\nTextures: ${texCount} light copies in public/tex`);

// 3. Code that would fetch full-size images directly
const raw = [];
for await (const f of walk(join(root, "src"))) {
  if (!/\.tsx?$/.test(f) || /opengraph-image|[\\/]og\.tsx$/.test(f)) continue;
  const code = await readFile(f, "utf8");
  code.split("\n").forEach((line, i) => {
    if (/<img\b/.test(line) && !/tex\(/.test(line)) raw.push(`${relative(root, f)}:${i + 1} plain <img> without tex() or next/image`);
    if (/useTexture\(/.test(line) && !/\.map\(tex\)|tex\(/.test(line)) raw.push(`${relative(root, f)}:${i + 1} useTexture without tex()`);
    if (/\bfrom "@react-three\/rapier"/.test(line)) raw.push(`${relative(root, f)}:${i + 1} imports Rapier (about 800 KB gz)`);
  });
}
problems.push(...raw);

// 4. Big source images
for await (const f of walk(join(root, "public"))) {
  if (/[\\/]tex[\\/]/.test(f) || !/\.(jpe?g|png|webp|gif)$/i.test(f)) continue;
  const s = await stat(f);
  if (kb(s.size) > BUDGET.photoKB && !/mockup\./.test(f)) problems.push(`Image ${relative(root, f)} is ${kb(s.size)} KB. Serve it through next/image or a tex() copy, never as a plain URL.`);
}

console.log(problems.length ? `\n${problems.length} problem(s):\n- ${problems.join("\n- ")}` : "\nAll speed budgets met.");
process.exit(problems.length ? 1 : 0);
