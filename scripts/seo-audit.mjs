// SEO audit for the running site: technical, content (E-E-A-T), structured data,
// AI search (GEO) and agent readiness, images and links. Scores out of 100 and
// prints a fix plan by priority, the way an SEO consultant would hand it over.
//
// Usage: npm run build && npm start   (in another terminal)
//        npm run audit:seo                       -> audits http://localhost:3000
//        npm run audit:seo -- http://localhost:3100
// Exits 1 if anything critical is found.

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const issues = []; // { level, area, page, msg }
const add = (level, area, page, msg) => issues.push({ level, area, page, msg });
const AREAS = { Technical: 25, Content: 20, Schema: 20, "AI search": 15, Images: 10, Links: 10 };
const COST = { critical: 12, high: 5, medium: 2, low: 0.5 };

const get = async (path) => {
  const r = await fetch(BASE + path, { redirect: "manual" });
  return { status: r.status, text: r.status < 400 ? await r.text() : "", headers: r.headers };
};
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`, "i")) || [])[1];
const metas = (html) => {
  const out = {};
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const k = attr(m[0], "name") || attr(m[0], "property");
    if (k) out[k] = attr(m[0], "content");
  }
  return out;
};
const text = (html) =>
  html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();

// --- site-wide files ---
const robots = await get("/robots.txt");
if (robots.status !== 200) add("critical", "Technical", "/robots.txt", "robots.txt is missing");
else {
  if (!/Sitemap:/i.test(robots.text)) add("high", "Technical", "/robots.txt", "robots.txt does not point to the sitemap");
  if (/Disallow:\s*\/\s*$/m.test(robots.text.split(/User-Agent:\s*\*/i)[1] || "")) add("critical", "Technical", "/robots.txt", "robots.txt blocks every crawler");
  for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
    const block = robots.text.split(new RegExp(`User-Agent:\\s*${bot}`, "i"))[1];
    if (block && /Disallow:\s*\/\s*$/m.test(block.split(/User-Agent:/i)[0])) add("high", "AI search", "/robots.txt", `${bot} is blocked, so that AI engine cannot cite the site`);
    else if (!block) add("low", "AI search", "/robots.txt", `${bot} is not named; it falls back to the * rule (fine, but naming it makes the intent explicit)`);
  }
}
const llms = await get("/llms.txt");
if (llms.status !== 200) add("high", "AI search", "/llms.txt", "No llms.txt: AI assistants have no short, plain summary of who you are and what to read");
else if (llms.text.length < 400) add("medium", "AI search", "/llms.txt", "llms.txt is very short");
const llmsFull = await get("/llms-full.txt");
if (llmsFull.status !== 200) add("medium", "AI search", "/llms-full.txt", "No llms-full.txt with the full content in plain text");

const sm = await get("/sitemap.xml");
let pages = [];
if (sm.status !== 200) add("critical", "Technical", "/sitemap.xml", "sitemap.xml is missing");
else {
  pages = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (!/<lastmod>/.test(sm.text)) add("medium", "Technical", "/sitemap.xml", "Sitemap has no lastmod dates");
}
const nf = await get("/this-page-does-not-exist-" + Date.now());
if (nf.status !== 404) add("high", "Technical", "404", `Unknown pages answer ${nf.status}, not 404`);

// Featured projects are the ones on /work; the rest live in /archive.
const featured = new Set();
{
  const w = await get("/work");
  for (const m of w.text.matchAll(/href="(\/work\/[^"#?]+)"/g)) featured.add(m[1]);
}

// --- every page in the sitemap ---
const titles = new Map(), descs = new Map(), internal = new Set();
for (const path of pages) {
  const r = await get(path);
  if (r.status !== 200) {
    add("critical", "Technical", path, `Listed in the sitemap but answers ${r.status}`);
    continue;
  }
  const h = r.text, m = metas(h);
  const title = (h.match(/<title>([^<]*)<\/title>/i) || [])[1]?.replace(/&amp;/g, "&");
  const desc = m.description;
  const canonical = (h.match(/<link\b[^>]*rel="canonical"[^>]*>/i) || [])[0];
  const h1s = (h.match(/<h1\b/gi) || []).length;
  const words = text(h.replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<nav[\s\S]*?<\/nav>/gi, "")).split(" ").length;

  if (!/<html[^>]*\blang="/i.test(h)) add("high", "Technical", path, "No lang on <html>");
  if (/<meta[^>]*name="robots"[^>]*noindex/i.test(h)) add("critical", "Technical", path, "Page is in the sitemap but marked noindex");
  if (!canonical) add("high", "Technical", path, "No canonical URL");
  else if (!/^https?:\/\//.test(attr(canonical, "href") || "")) add("medium", "Technical", path, "Canonical URL is not absolute");
  if (!title) add("critical", "Content", path, "No <title>");
  else {
    if (title.length > 65) add("medium", "Content", path, `Title is ${title.length} characters; Google cuts it near 60`);
    if (title.length < 25) add("medium", "Content", path, `Title is only ${title.length} characters`);
    titles.set(title, [...(titles.get(title) || []), path]);
  }
  if (!desc) add("high", "Content", path, "No meta description");
  else {
    if (desc.length > 165) add("low", "Content", path, `Description is ${desc.length} characters; Google cuts it near 155`);
    if (desc.length < 70) add("medium", "Content", path, `Description is only ${desc.length} characters`);
    descs.set(desc, [...(descs.get(desc) || []), path]);
  }
  if (h1s !== 1) add(h1s ? "medium" : "high", "Content", path, `${h1s} <h1> headings (want exactly one)`);
  // Thin content matters on pages meant to rank. Utility pages (now, uses, colophon)
  // and small archive projects are short by design, so they only get a low note.
  const minor = /^\/(now|uses|colophon)$/.test(path) || (path.startsWith("/work/") && !featured.has(path));
  if (words < 250) add(minor ? "low" : "medium", "Content", path, `Thin page: about ${words} words of main content`);
  for (const k of ["og:title", "og:description", "og:image", "twitter:card"]) if (!m[k]) add("medium", "Content", path, `No ${k} tag, so shared links look bare`);

  // structured data
  const blocks = [...h.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((b) => b[1]);
  if (!blocks.length) add("high", "Schema", path, "No structured data");
  const types = [];
  for (const b of blocks) {
    try {
      // collect every @type, including ones nested inside lists and offers
      const walk = (v) => {
        if (Array.isArray(v)) return v.forEach(walk);
        if (v && typeof v === "object") {
          if (v["@type"]) types.push(v["@type"]);
          Object.values(v).forEach(walk);
        }
      };
      walk(JSON.parse(b));
    } catch {
      add("critical", "Schema", path, "Structured data is not valid JSON");
    }
  }
  const flat = types.flat();
  if (path !== "/" && !flat.includes("BreadcrumbList")) add("low", "Schema", path, "No BreadcrumbList");
  if (path.startsWith("/work/") && !flat.some((t) => ["CreativeWork", "SoftwareApplication", "WebSite"].includes(t))) add("high", "Schema", path, "Project page has no CreativeWork or SoftwareApplication data");
  if (path === "/about" && !flat.includes("ProfilePage")) add("medium", "Schema", path, "About page is not marked as a ProfilePage");
  if (path === "/services" && !flat.includes("Service") && !flat.includes("OfferCatalog")) add("medium", "Schema", path, "Services are not described as Service data");
  if (path === "/" && !flat.includes("Person")) add("critical", "Schema", path, "Home page has no Person data");

  // images
  for (const img of h.matchAll(/<img\b[^>]*>/gi)) {
    const alt = attr(img[0], "alt");
    if (alt === undefined) add("high", "Images", path, `Image without alt: ${(attr(img[0], "src") || "").slice(0, 60)}`);
    if (!attr(img[0], "width") && !/fill|absolute/.test(img[0])) add("low", "Images", path, `Image without width/height (layout shift): ${(attr(img[0], "src") || "").slice(0, 60)}`);
  }
  // links
  for (const a of h.matchAll(/<a\b[^>]*href="([^"#]+)"/gi)) {
    const href = a[1];
    if (href.startsWith("/") && !href.startsWith("//")) internal.add(href.split("?")[0]);
    if (/^https?:/.test(href) && /target="_blank"/.test(a[0]) && !/rel="[^"]*noopener/.test(a[0])) add("low", "Links", path, `External link without rel=noopener: ${href}`);
  }
}
for (const [t, ps] of titles) if (ps.length > 1) add("high", "Content", ps.join(", "), `Same title on ${ps.length} pages: "${t}"`);
for (const [d, ps] of descs) if (ps.length > 1) add("medium", "Content", ps.join(", "), `Same description on ${ps.length} pages`);
for (const href of internal) {
  if (/\.(pdf|png|jpe?g|webp|svg|xml|txt)$/.test(href)) continue;
  const r = await get(href);
  if (r.status >= 400) add("high", "Links", href, `Broken internal link (${r.status})`);
  else if (!pages.includes(href.replace(/\/$/, "") || "/") && r.status === 200) add("low", "Technical", href, "Linked page is not in the sitemap");
}

// --- score and plan ---
let total = 0;
const rows = Object.entries(AREAS).map(([area, weight]) => {
  const lost = issues.filter((i) => i.area === area).reduce((s, i) => s + COST[i.level], 0);
  const score = Math.max(0, weight - (lost * weight) / 40);
  total += score;
  return `  ${area.padEnd(10)} ${score.toFixed(1).padStart(5)} / ${weight}`;
});
console.log(`\nSEO audit of ${BASE}: ${pages.length} pages\n\nScore ${Math.round(total)}/100\n${rows.join("\n")}`);
const plan = { critical: "Fix now", high: "Fix this week", medium: "Fix this month", low: "When you can" };
for (const level of Object.keys(plan)) {
  const list = issues.filter((i) => i.level === level);
  if (!list.length) continue;
  console.log(`\n${plan[level]} (${level}, ${list.length})`);
  for (const i of list.slice(0, 40)) console.log(`  [${i.area}] ${i.page}: ${i.msg}`);
  if (list.length > 40) console.log(`  ...and ${list.length - 40} more`);
}
if (!issues.length) console.log("\nNo issues found.");
process.exit(issues.some((i) => i.level === "critical") ? 1 : 0);
