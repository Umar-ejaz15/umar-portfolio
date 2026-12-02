import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns/promises";
import net from "node:net";

export const runtime = "nodejs";

/* Sliding-window IP rate limit (20 inspections per 10 min) */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 20;

function allow(ip: string) {
  const now = Date.now();
  const prev = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_HITS) return false;
  prev.push(now);
  hits.set(ip, prev);
  return true;
}

/** Reject private, loopback, link-local, and metadata IP addresses to prevent SSRF. */
function isBlockedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  const lower = ip.toLowerCase();
  if (
    lower === "::1" ||
    lower === "::" ||
    lower.startsWith("fc") ||
    lower.startsWith("fd") ||
    lower.startsWith("fe80") ||
    lower.startsWith("::ffff:127.") ||
    lower.startsWith("::ffff:10.") ||
    lower.startsWith("::ffff:192.168.") ||
    lower.startsWith("::ffff:169.254.")
  ) {
    return true;
  }
  return false;
}

async function normalizeAndValidateUrl(raw: string): Promise<URL> {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) {
    throw new Error("Please enter a valid website URL.");
  }
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let u: URL;
  try {
    u = new URL(withProto);
  } catch {
    throw new Error("That does not look like a valid URL.");
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") {
    throw new Error("Only http:// and https:// URLs are supported.");
  }
  const host = u.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    !host.includes(".")
  ) {
    throw new Error("Local or private hostnames cannot be inspected.");
  }
  if (net.isIP(host)) {
    if (isBlockedIp(host)) throw new Error("Private IP addresses cannot be inspected.");
  } else {
    try {
      const records = await dns.lookup(host, { all: true });
      if (!records.length || records.some((r) => isBlockedIp(r.address))) {
        throw new Error("That hostname resolves to a restricted address.");
      }
    } catch (err) {
      if (err instanceof Error && err.message.includes("restricted")) throw err;
      throw new Error(`Could not resolve DNS for ${host}. Check the domain spelling.`);
    }
  }
  return u;
}

async function safeFetchText(url: string, timeoutMs = 8000, maxBytes = 650_000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "UmerEjazSiteInspector/1.0 (+https://www.umerejaz.com/tools/seo-geo-checker)",
        Accept: "text/html,application/xhtml+xml,text/plain,application/xml;q=0.9,*/*;q=0.8",
      },
    });
    const ms = Date.now() - t0;
    const reader = res.body?.getReader();
    let text = "";
    if (reader) {
      const decoder = new TextDecoder("utf-8", { fatal: false });
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        received += value.byteLength;
        text += decoder.decode(value, { stream: true });
        if (received >= maxBytes) {
          void reader.cancel();
          break;
        }
      }
      text += decoder.decode();
    } else {
      text = (await res.text()).slice(0, maxBytes);
    }
    return { ok: res.ok, status: res.status, finalUrl: res.url || url, ms, text, headers: res.headers };
  } finally {
    clearTimeout(timer);
  }
}

function decodeHtml(s: string): string {
  return s
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getAttr(tag: string, name: string): string | undefined {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i");
  const m = tag.match(re);
  if (!m) return undefined;
  return decodeHtml(m[1] ?? m[2] ?? m[3] ?? "");
}

function resolveMaybeUrl(val: string | undefined, base: string): string {
  if (!val) return "";
  try {
    return new URL(val, base).toString();
  } catch {
    return val;
  }
}

export type AuditCheck = {
  id: string;
  area: "Technical" | "On-Page" | "Social / OG" | "Schema" | "AI Search (GEO)";
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
};

export type InspectResult = {
  url: string;
  origin: string;
  status: number;
  responseMs: number;
  https: boolean;
  overallScore: number;
  areaScores: Record<AuditCheck["area"], number>;
  meta: {
    title: string;
    description: string;
    canonical: string;
    lang: string;
    robots: string;
    viewport: string;
    favicon: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogSiteName: string;
    ogType: string;
    twitterCard: string;
    twitterTitle: string;
    twitterDescription: string;
    twitterImage: string;
  };
  stats: {
    h1Count: number;
    h1Text: string;
    wordCount: number;
    imgCount: number;
    imgMissingAlt: number;
    schemaTypes: string[];
    schemaErrors: number;
  };
  geo: {
    hasRobotsTxt: boolean;
    hasSitemap: boolean;
    hasLlmsTxt: boolean;
    llmsLength: number;
    aiBots: { bot: string; status: "allowed" | "blocked" | "default" }[];
  };
  checks: AuditCheck[];
};

const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

function checkRobotsBot(robotsTxt: string, bot: string): "allowed" | "blocked" | "default" {
  const rx = new RegExp(`User-agent:\\s*${bot}\\b([\\s\\S]*?)(?=User-agent:|$)`, "i");
  const m = robotsTxt.match(rx);
  if (m) {
    const block = m[1];
    if (/^\s*Disallow:\s*\/\s*$/im.test(block)) return "blocked";
    return "allowed";
  }
  const star = robotsTxt.match(/User-agent:\s*\*([\s\S]*?)(?=User-agent:|$)/i);
  if (star && /^\s*Disallow:\s*\/\s*$/im.test(star[1])) return "blocked";
  return "default";
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!allow(ip)) {
    return NextResponse.json(
      { error: "Rate limit reached (20 checks per 10 minutes). Please try again shortly." },
      { status: 429 },
    );
  }

  let body: { url?: unknown };
  try {
    body = (await req.json()) as { url?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body.url !== "string") {
    return NextResponse.json({ error: "Please provide a website URL." }, { status: 400 });
  }

  let target: URL;
  try {
    target = await normalizeAndValidateUrl(body.url);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid URL." },
      { status: 400 },
    );
  }

  let main: Awaited<ReturnType<typeof safeFetchText>>;
  try {
    main = await safeFetchText(target.toString(), 9000, 700_000);
  } catch (err) {
    const msg =
      err instanceof Error && err.name === "AbortError"
        ? "The target site took too long to respond (>9s)."
        : "Could not reach that URL. Make sure the website is publicly accessible.";
    return NextResponse.json({ error: msg }, { status: 502 });
  }

  const finalUrl = new URL(main.finalUrl);
  const origin = finalUrl.origin;

  const [robotsRes, sitemapRes, llmsRes] = await Promise.all([
    safeFetchText(`${origin}/robots.txt`, 4500, 60_000).catch(() => null),
    safeFetchText(`${origin}/sitemap.xml`, 4500, 60_000).catch(() => null),
    safeFetchText(`${origin}/llms.txt`, 4500, 60_000).catch(() => null),
  ]);

  const html = main.text;
  const metaMap: Record<string, string> = {};
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = (getAttr(m[0], "name") || getAttr(m[0], "property") || "").toLowerCase();
    const content = getAttr(m[0], "content");
    if (key && content !== undefined && !metaMap[key]) {
      metaMap[key] = content;
    }
  }

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeHtml(titleMatch[1]) : "";
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  const lang = getAttr(htmlTag, "lang") ?? "";

  let canonical = "";
  let favicon = "";
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const rel = (getAttr(m[0], "rel") || "").toLowerCase();
    const href = getAttr(m[0], "href");
    if (!href) continue;
    if (rel === "canonical" && !canonical) canonical = resolveMaybeUrl(href, main.finalUrl);
    if (rel.includes("icon") && !favicon) favicon = resolveMaybeUrl(href, main.finalUrl);
  }

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1Count = h1Matches.length;
  const h1Text = h1Matches[0] ? decodeHtml(h1Matches[0][1].replace(/<[^>]+>/g, " ")) : "";

  const strippedBody = html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>|<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = strippedBody ? strippedBody.split(" ").length : 0;

  let imgCount = 0;
  let imgMissingAlt = 0;
  const imgTagPattern = new RegExp("<im" + "g\\b[^>]*>", "gi");
  for (const m of html.matchAll(imgTagPattern)) {
    imgCount++;
    const alt = getAttr(m[0], "alt");
    if (alt === undefined) imgMissingAlt++;
  }

  const schemaTypesSet = new Set<string>();
  let schemaErrors = 0;
  const collectTypes = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(collectTypes);
    if (v && typeof v === "object") {
      const rec = v as Record<string, unknown>;
      if (typeof rec["@type"] === "string") schemaTypesSet.add(rec["@type"]);
      else if (Array.isArray(rec["@type"])) {
        rec["@type"].forEach((t) => typeof t === "string" && schemaTypesSet.add(t));
      }
      Object.values(rec).forEach(collectTypes);
    }
  };
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collectTypes(JSON.parse(m[1]));
    } catch {
      schemaErrors++;
    }
  }
  const schemaTypes = Array.from(schemaTypesSet);

  const hasRobotsTxt = Boolean(robotsRes?.ok && robotsRes.text.trim().length > 0);
  const robotsText = hasRobotsTxt ? robotsRes!.text : "";
  const hasSitemapInRobots = /sitemap:/i.test(robotsText);
  const hasSitemap = Boolean(
    (sitemapRes?.ok && /<urlset|<sitemapindex/i.test(sitemapRes.text)) || hasSitemapInRobots,
  );
  const hasLlmsTxt = Boolean(
    llmsRes?.ok &&
      llmsRes.text.trim().length > 60 &&
      !/<!doctype html|<html/i.test(llmsRes.text.slice(0, 200)),
  );
  const llmsLength = hasLlmsTxt ? llmsRes!.text.trim().length : 0;
  const aiBots = AI_BOTS.map((bot) => ({
    bot,
    status: hasRobotsTxt ? checkRobotsBot(robotsText, bot) : ("default" as const),
  }));

  const meta = {
    title,
    description: metaMap["description"] ?? "",
    canonical,
    lang,
    robots: metaMap["robots"] ?? "",
    viewport: metaMap["viewport"] ?? "",
    favicon,
    ogTitle: metaMap["og:title"] ?? "",
    ogDescription: metaMap["og:description"] ?? "",
    ogImage: resolveMaybeUrl(metaMap["og:image"], main.finalUrl),
    ogSiteName: metaMap["og:site_name"] ?? "",
    ogType: metaMap["og:type"] ?? "",
    twitterCard: metaMap["twitter:card"] ?? "",
    twitterTitle: metaMap["twitter:title"] ?? "",
    twitterDescription: metaMap["twitter:description"] ?? "",
    twitterImage: resolveMaybeUrl(metaMap["twitter:image"], main.finalUrl),
  };

  const checks: AuditCheck[] = [];
  const https = finalUrl.protocol === "https:";
  const isNoindex = /noindex/i.test(meta.robots);

  // Technical
  checks.push({
    id: "https",
    area: "Technical",
    label: "HTTPS Encryption",
    status: https ? "pass" : "fail",
    detail: https ? "Site serves over HTTPS." : "Site did not redirect to HTTPS.",
  });
  checks.push({
    id: "ttfb",
    area: "Technical",
    label: "Server Response Time",
    status: main.ms <= 800 ? "pass" : main.ms <= 1800 ? "warn" : "fail",
    detail: `HTML responded in ${main.ms} ms (target: under 800 ms).`,
  });
  checks.push({
    id: "indexable",
    area: "Technical",
    label: "Indexability & Canonical",
    status: isNoindex ? "fail" : canonical ? "pass" : "warn",
    detail: isNoindex
      ? "Page has a noindex robots directive."
      : canonical
        ? `Canonical set to ${canonical}`
        : "Missing <link rel=\"canonical\"> tag.",
  });
  checks.push({
    id: "lang-viewport",
    area: "Technical",
    label: "Language & Mobile Viewport",
    status: lang && meta.viewport ? "pass" : lang || meta.viewport ? "warn" : "fail",
    detail: `html lang="${lang || "missing"}", viewport ${meta.viewport ? "configured" : "missing"}.`,
  });
  checks.push({
    id: "sitemap",
    area: "Technical",
    label: "XML Sitemap",
    status: hasSitemap ? "pass" : "warn",
    detail: hasSitemap ? "Sitemap discovered at /sitemap.xml or robots.txt." : "No sitemap.xml detected.",
  });

  // On-Page
  checks.push({
    id: "title",
    area: "On-Page",
    label: "Title Tag Length",
    status: !title ? "fail" : title.length >= 25 && title.length <= 65 ? "pass" : "warn",
    detail: !title
      ? "Missing <title> tag."
      : `${title.length} characters (ideal: 30–60 chars).`,
  });
  checks.push({
    id: "description",
    area: "On-Page",
    label: "Meta Description",
    status: !meta.description
      ? "fail"
      : meta.description.length >= 70 && meta.description.length <= 165
        ? "pass"
        : "warn",
    detail: !meta.description
      ? "Missing meta description."
      : `${meta.description.length} characters (ideal: 120–155 chars).`,
  });
  checks.push({
    id: "h1",
    area: "On-Page",
    label: "Primary H1 Heading",
    status: h1Count === 1 ? "pass" : h1Count === 0 ? "fail" : "warn",
    detail:
      h1Count === 1
        ? `Single H1 found: "${h1Text.slice(0, 70)}"`
        : h1Count === 0
          ? "No <h1> heading found on the page."
          : `Found ${h1Count} <h1> headings (prefer exactly one).`,
  });
  checks.push({
    id: "images-alt",
    area: "On-Page",
    label: "Image Alt Attributes",
    status: imgMissingAlt === 0 ? "pass" : imgMissingAlt <= 2 ? "warn" : "fail",
    detail:
      imgCount === 0
        ? "No image elements detected in initial HTML."
        : imgMissingAlt === 0
          ? `All ${imgCount} images include alt attributes.`
          : `${imgMissingAlt} of ${imgCount} images are missing an alt attribute.`,
  });

  // Social / OG
  checks.push({
    id: "og-core",
    area: "Social / OG",
    label: "Open Graph Title & Description",
    status: meta.ogTitle && meta.ogDescription ? "pass" : meta.ogTitle || meta.ogDescription ? "warn" : "fail",
    detail:
      meta.ogTitle && meta.ogDescription
        ? "og:title and og:description are both present."
        : "Missing og:title or og:description for LinkedIn/WhatsApp link cards.",
  });
  checks.push({
    id: "og-image",
    area: "Social / OG",
    label: "Open Graph Share Image",
    status: meta.ogImage ? "pass" : "fail",
    detail: meta.ogImage ? `Found og:image (${meta.ogImage.slice(0, 70)})` : "Missing og:image; shared links will appear bare.",
  });
  checks.push({
    id: "twitter-card",
    area: "Social / OG",
    label: "X / Twitter Card Tag",
    status: meta.twitterCard ? "pass" : "warn",
    detail: meta.twitterCard ? `twitter:card="${meta.twitterCard}"` : "Missing twitter:card (recommended: summary_large_image).",
  });

  // Schema
  checks.push({
    id: "json-ld",
    area: "Schema",
    label: "JSON-LD Structured Data",
    status: schemaErrors > 0 ? "fail" : schemaTypes.length > 0 ? "pass" : "fail",
    detail:
      schemaErrors > 0
        ? `Found ${schemaErrors} invalid JSON-LD block(s).`
        : schemaTypes.length > 0
          ? `Detected ${schemaTypes.length} Schema.org type(s): ${schemaTypes.slice(0, 8).join(", ")}`
          : "No JSON-LD structured data detected on this page.",
  });

  // AI Search (GEO)
  const blockedBots = aiBots.filter((b) => b.status === "blocked").map((b) => b.bot);
  const explicitBots = aiBots.filter((b) => b.status === "allowed").map((b) => b.bot);
  checks.push({
    id: "llms-txt",
    area: "AI Search (GEO)",
    label: "llms.txt AI Summary File",
    status: hasLlmsTxt ? "pass" : "fail",
    detail: hasLlmsTxt
      ? `Found /llms.txt (${llmsLength.toLocaleString()} characters).`
      : "No /llms.txt file found. AI assistants have no concise plain-text summary of your brand.",
  });
  checks.push({
    id: "ai-crawlers",
    area: "AI Search (GEO)",
    label: "AI Search Crawlers (robots.txt)",
    status: blockedBots.length > 0 ? "fail" : explicitBots.length >= 2 ? "pass" : "warn",
    detail:
      blockedBots.length > 0
        ? `Blocked in robots.txt: ${blockedBots.join(", ")}.`
        : explicitBots.length >= 2
          ? `Explicitly allows ${explicitBots.join(", ")}.`
          : "Not blocked, but naming GPTBot, ClaudeBot, and PerplexityBot explicitly in robots.txt clarifies intent.",
  });

  const areas: AuditCheck["area"][] = ["Technical", "On-Page", "Social / OG", "Schema", "AI Search (GEO)"];
  const areaScores = {} as Record<AuditCheck["area"], number>;
  for (const area of areas) {
    const list = checks.filter((c) => c.area === area);
    const pts = list.reduce((acc, c) => acc + (c.status === "pass" ? 1 : c.status === "warn" ? 0.55 : 0), 0);
    areaScores[area] = Math.round((pts / Math.max(1, list.length)) * 100);
  }
  const overallScore = Math.round(
    areaScores["Technical"] * 0.25 +
      areaScores["On-Page"] * 0.25 +
      areaScores["Social / OG"] * 0.15 +
      areaScores["Schema"] * 0.15 +
      areaScores["AI Search (GEO)"] * 0.2,
  );

  const payload: InspectResult = {
    url: main.finalUrl,
    origin,
    status: main.status,
    responseMs: main.ms,
    https,
    overallScore,
    areaScores,
    meta,
    stats: {
      h1Count,
      h1Text,
      wordCount,
      imgCount,
      imgMissingAlt,
      schemaTypes,
      schemaErrors,
    },
    geo: {
      hasRobotsTxt,
      hasSitemap,
      hasLlmsTxt,
      llmsLength,
      aiBots,
    },
    checks,
  };

  return NextResponse.json(payload);
}
