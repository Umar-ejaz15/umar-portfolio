import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seo";

export const runtime = "nodejs";

/* Sliding-window IP rate limit (15 AI assists per 10 min) */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 15;

function allow(ip: string) {
  const now = Date.now();
  const prev = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_HITS) return false;
  prev.push(now);
  hits.set(ip, prev);
  return true;
}

type ProviderCall = {
  name: string;
  url: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
};

function cleanPlain(raw: string): string {
  return raw
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function runLlm(systemPrompt: string, userPrompt: string, maxTokens = 450) {
  const chain: ProviderCall[] = [];
  const deepseekKey = process.env.DEEPSEEK_API_KEY?.trim();
  if (deepseekKey) {
    chain.push({
      name: "deepseek",
      url: "https://api.deepseek.com/chat/completions",
      apiKey: deepseekKey,
      model: "deepseek-chat",
    });
  }
  const openrouterKey = process.env.OPENROUTER_API_KEY?.trim();
  const openrouterBase = (process.env.OPENROUTER_BASE_URL?.trim() || "https://openrouter.ai/api/v1").replace(/\/$/, "");
  if (openrouterKey) {
    const models = [
      process.env.OPENROUTER_PRIMARY_MODEL?.trim() || "deepseek/deepseek-chat",
      "deepseek/deepseek-chat",
      process.env.OPENROUTER_FALLBACK_MODEL?.trim() || "google/gemma-4-31b-it",
    ].filter((m, i, arr) => Boolean(m) && arr.indexOf(m) === i);
    for (const model of models) {
      chain.push({
        name: "openrouter",
        url: `${openrouterBase}/chat/completions`,
        apiKey: openrouterKey,
        model,
        headers: {
          "HTTP-Referer": SITE_URL,
          "X-Title": "Umer Ejaz Free Tools Playground",
        },
      });
    }
  }

  for (const p of chain) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 18000);
    try {
      const res = await fetch(p.url, {
        method: "POST",
        signal: ctrl.signal,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${p.apiKey}`,
          ...(p.headers ?? {}),
        },
        body: JSON.stringify({
          model: p.model,
          temperature: 0.4,
          max_tokens: maxTokens,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) return { text, provider: p.name };
    } catch {
      // try next provider
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!allow(ip)) {
    return NextResponse.json(
      { error: "AI rate limit reached. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: { mode?: string; payload?: Record<string, unknown> };
  try {
    body = (await req.json()) as { mode?: string; payload?: Record<string, unknown> };
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  const mode = body.mode;
  const payload = body.payload ?? {};

  if (mode === "seo-fix-plan") {
    const url = String(payload.url ?? "").slice(0, 200);
    const score = Number(payload.score ?? 0);
    const issues = Array.isArray(payload.issues)
      ? payload.issues.slice(0, 12).map((x) => String(x).slice(0, 180))
      : [];

    const sys = `You are a senior technical SEO and Next.js engineer. Write a concise, practical, prioritized developer fix plan (4 to 6 short numbered steps). No hype words, no em-dashes, no bold markdown. Be concrete about exact tags, files, or headers to change.`;
    const usr = `Site: ${url}\nCurrent Score: ${score}/100\nFailing or warning checks:\n${issues.map((i) => `- ${i}`).join("\n")}`;
    const llm = await runLlm(sys, usr, 460);

    if (llm) {
      return NextResponse.json({ result: cleanPlain(llm.text), provider: llm.provider });
    }
    const fallback = issues.length
      ? issues.map((item, i) => `${i + 1}. Fix ${item}`).join("\n")
      : "1. Your core technical, metadata, schema, and AI-search checks passed. Keep monitoring Core Web Vitals on mobile and refresh your llms.txt whenever you ship major pages.";
    return NextResponse.json({ result: fallback, provider: "deterministic" });
  }

  if (mode === "og-rewrite") {
    const title = String(payload.title ?? "").slice(0, 200);
    const description = String(payload.description ?? "").slice(0, 400);
    const url = String(payload.url ?? "").slice(0, 200);

    const sys = `You are a conversion-focused technical SEO copywriter. Return ONLY valid JSON with two string fields: "title" (35 to 58 characters, punchy, keyword-first) and "description" (125 to 152 characters, clear value proposition, plain English, no hype words, no em-dashes).`;
    const usr = `URL: ${url}\nCurrent Title: ${title}\nCurrent Description: ${description}`;
    const llm = await runLlm(sys, usr, 260);

    if (llm) {
      const jsonMatch = llm.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]) as { title?: string; description?: string };
          if (parsed.title && parsed.description) {
            return NextResponse.json({
              title: cleanPlain(parsed.title).slice(0, 62),
              description: cleanPlain(parsed.description).slice(0, 158),
              provider: llm.provider,
            });
          }
        } catch {
          // fall through to deterministic polish
        }
      }
    }

    const cleanTitle = (title || "Fast Modern Web App").slice(0, 56).trim();
    const cleanDesc = (
      description ||
      "Discover fast, clear, conversion-focused web software built for modern teams. Explore live examples and get started in minutes."
    )
      .slice(0, 152)
      .trim();
    return NextResponse.json({ title: cleanTitle, description: cleanDesc, provider: "deterministic" });
  }

  if (mode === "llms-polish") {
    const brand = String(payload.brand ?? "").slice(0, 120);
    const summary = String(payload.summary ?? "").slice(0, 600);
    const category = String(payload.category ?? "").slice(0, 60);

    const sys = `You write crystal-clear, factual 2-sentence brand summaries for llms.txt files so AI assistants (ChatGPT, Claude, Perplexity) cite the brand accurately. Plain English only. No marketing fluff, no hype words, no em-dashes, no markdown bold.`;
    const usr = `Brand: ${brand}\nType: ${category}\nDraft Summary: ${summary}`;
    const llm = await runLlm(sys, usr, 220);

    if (llm) {
      return NextResponse.json({ result: cleanPlain(llm.text), provider: llm.provider });
    }
    return NextResponse.json({
      result: `${brand} is a ${category.toLowerCase()} focused on ${summary || "delivering reliable digital products for modern teams"}.`,
      provider: "deterministic",
    });
  }

  return NextResponse.json({ error: "Unsupported AI assist mode." }, { status: 400 });
}
