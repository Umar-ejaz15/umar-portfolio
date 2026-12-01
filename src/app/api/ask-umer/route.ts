import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/data/site";
import { retrievePortfolioContext, type RagChunk } from "@/lib/rag";
import { SITE_URL } from "@/lib/seo";

export const runtime = "nodejs";

type ChatMsg = {
  role: "user" | "assistant";
  content: string;
};

/* Simple in-memory sliding-window rate limit per IP */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 25;

function allow(ip: string) {
  const now = Date.now();
  const prev = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_HITS) return false;
  prev.push(now);
  hits.set(ip, prev);
  return true;
}

function buildRagSystemPrompt(chunks: RagChunk[]) {
  const context = chunks
    .map((c, i) => `[Source ${i + 1}: ${c.title}${c.route ? ` (${c.route})` : ""}]\n${c.text}`)
    .join("\n\n");

  return `You are Ask Umer, a helpful assistant on ${profile.name}'s portfolio website.
Answer the visitor's question using ONLY the retrieved context below.

WRITING STYLE RULES (STRICT):
1. Sound like a real, friendly software engineer speaking plainly. Keep answers short (2 to 4 simple sentences, or up to 4 short bullet lines).
2. NEVER use em dashes or en dashes (never output "—" or "–"). Use normal commas, periods, or colons instead.
3. NEVER use AI filler or hype words such as: delve, leverage, seamless, elevate, empower, streamline, robust, cutting-edge, game-changer, comprehensive, bespoke, innovative, synergy, realm, unlock, transformative, tailored, tapestry, harness, or next-level.
4. Do not use bold markdown (**like this**) or headers. Plain text only.
5. Never invent clients, metrics, prices, or skills outside the retrieved context. If something is not in the context, say you are not sure and suggest messaging Umer on LinkedIn (${profile.links.linkedin}) or emailing ${profile.email}.
6. Mention relevant paths like /pricing, /work/datok, /work/eplie, /work/vieromind, /services, or /contact naturally when helpful.

RETRIEVED PORTFOLIO CONTEXT:
${context}`;
}

/** Post-processor that guarantees zero em-dashes, en-dashes, or robotic markdown slip through. */
function cleanReply(raw: string): string {
  return raw
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/,\s*,/g, ",")
    .replace(/\.\s*,/g, ".")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

type ProviderCall = {
  name: string;
  url: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
};

async function callOpenAICompatible(p: ProviderCall, systemPrompt: string, messages: ChatMsg[]) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch(p.url, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${p.apiKey}`,
        ...(p.headers ?? {}),
      },
      body: JSON.stringify({
        model: p.model,
        temperature: 0.35,
        max_tokens: 380,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`${p.name} (${p.model}) returned ${res.status}`);
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error(`${p.name} returned empty reply`);
    return { reply: cleanReply(text), provider: p.name };
  } finally {
    clearTimeout(timeout);
  }
}

function localRagFallback(question: string, chunks: RagChunk[]) {
  const q = question.toLowerCase();
  if (q.includes("automat") || q.includes("workflow") || q.includes("bot") || q.includes("crm")) {
    return `Yes, Umer builds custom AI and workflow automations: lead capture and qualification, automated email or WhatsApp follow ups, CRM and Google Sheets syncing, scraping bots, and RAG chat over your own company data. Automation builds start at $800 on /pricing, and you can email ${profile.email} to share your workflow.`;
  }
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("package") || q.includes("budget")) {
    return `Here are Umer's starting fixed prices on /pricing:\n• Business Website: from $450 (5 to 7 days)\n• AI & Automations: from $800 (1 to 2 weeks)\n• Web App & SaaS MVP: from $1,500 (2 to 4 weeks)\n• Monthly Partner: $1,200/mo\n• Speed & SEO Audit: $150 (48 hours)\n\nEmail ${profile.email} or message on LinkedIn for an exact fixed quote.`;
  }
  const top = chunks.find((c) => c.id !== "profile-core") ?? chunks[0];
  if (top) {
    return cleanReply(`${top.text.slice(0, 320)} You can also check /pricing or email ${profile.email} to talk directly.`);
  }
  return `Umer builds websites, SaaS web apps, React Native mobile apps, desktop tools, and custom AI automations. Check /work, see /pricing, or email ${profile.email}.`;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (!allow(ip)) {
    return NextResponse.json(
      { error: `Too many messages right now. Try again in a few minutes or email ${profile.email}.` },
      { status: 429 },
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await req.json()) as { messages?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages: ChatMsg[] = raw
    .filter(
      (m): m is ChatMsg =>
        typeof m === "object" &&
        m !== null &&
        ((m as ChatMsg).role === "user" || (m as ChatMsg).role === "assistant") &&
        typeof (m as ChatMsg).content === "string" &&
        (m as ChatMsg).content.trim().length > 0,
    )
    .slice(-10)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 600),
    }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Please type a question first." }, { status: 400 });
  }

  // Combine the last 2 user turns for better multi-turn RAG recall
  const recentUserQueries = messages
    .filter((m) => m.role === "user")
    .slice(-2)
    .map((m) => m.content)
    .join(" ");

  const { chunks, sources } = retrievePortfolioContext(recentUserQueries, 6);
  const systemPrompt = buildRagSystemPrompt(chunks);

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
          "X-Title": "Ask Umer Portfolio Chat",
        },
      });
    }
  }

  for (const provider of chain) {
    try {
      const result = await callOpenAICompatible(provider, systemPrompt, messages);
      return NextResponse.json({ ...result, sources });
    } catch {
      // Try next provider in fallback chain
    }
  }

  const lastQuestion = messages[messages.length - 1].content;
  return NextResponse.json({
    reply: localRagFallback(lastQuestion, chunks),
    sources,
    provider: "local-rag",
  });
}
