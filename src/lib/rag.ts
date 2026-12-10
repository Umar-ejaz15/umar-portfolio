import {
  archive,
  experience,
  glucoAgri,
  numbers,
  pricingAddons,
  pricingFaqs,
  pricingRetainer,
  pricingTiers,
  process as workProcess,
  profile,
  projects,
  skills,
  wins,
} from "@/data/site";
import { freeTools } from "@/data/tools";

export type RagChunk = {
  id: string;
  title: string;
  category: "profile" | "automations" | "project" | "archive" | "experience" | "pricing" | "wins" | "process" | "faq";
  route?: string;
  text: string;
  keywords: string[];
};

export type RagSource = {
  title: string;
  route: string;
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for", "from",
  "have", "he", "her", "him", "his", "how", "i", "in", "is", "it", "me", "my", "of",
  "on", "or", "our", "she", "so", "that", "the", "their", "them", "they", "this", "to",
  "u", "us", "was", "we", "what", "when", "where", "which", "who", "why", "will", "with",
  "you", "your", "umer", "umar", "ejaz", "tell", "about", "please", "hey", "hi", "hello",
]);

const SYNONYMS: Record<string, string[]> = {
  automation: ["automations", "automate", "workflow", "workflows", "bot", "bots", "n8n", "zapier", "make", "webhook", "webhooks", "pipeline", "crm", "scrape", "scraping", "whatsapp", "slack", "email", "sheets", "agent", "agents"],
  ai: ["rag", "llm", "chatbot", "gemini", "deepseek", "openai", "gpt", "embeddings", "ml", "machine", "learning", "python"],
  price: ["pricing", "cost", "costs", "rate", "rates", "budget", "quote", "package", "packages", "retainer", "cheap", "expensive", "charge", "fee", "fees", "dollar", "usd", "audit"],
  mobile: ["android", "ios", "react", "native", "app", "apps", "phone"],
  desktop: ["electron", "tauri", "internal", "tool", "tools", "utility", "ops", "software"],
  website: ["site", "web", "landing", "page", "nextjs", "seo", "speed", "store", "ecommerce", "shop", "commerce"],
  saas: ["mvp", "startup", "product", "dashboard", "portal", "backend", "api", "database", "postgres", "mongodb", "auth", "stripe", "payments"],
  hire: ["contact", "email", "linkedin", "book", "call", "available", "availability", "freelance", "work", "start", "project"],
  win: ["wins", "award", "awards", "hackathon", "competition", "first", "place", "prize", "gluco", "diabetes", "agrithon", "entrevista", "venture"],
};

function stem(word: string): string {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+/]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w))
    .map(stem);
}

function expandQueryTokens(tokens: string[]): { token: string; weight: number }[] {
  const out = new Map<string, number>();
  for (const t of tokens) {
    out.set(t, Math.max(out.get(t) ?? 0, 1.0));
  }
  for (const [root, group] of Object.entries(SYNONYMS)) {
    const all = [root, ...group].map(stem);
    const matched = tokens.some((t) => all.includes(t));
    if (matched) {
      for (const syn of all) {
        if (!out.has(syn)) out.set(syn, 0.42);
      }
    }
  }
  return Array.from(out.entries()).map(([token, weight]) => ({ token, weight }));
}

function buildChunks(): RagChunk[] {
  const chunks: RagChunk[] = [];

  // 1. Core profile & skills
  chunks.push({
    id: "profile-core",
    title: "About Umer Ejaz",
    category: "profile",
    route: "/about",
    text: [
      `${profile.name} is a full stack developer and AI automation engineer based in ${profile.location}.`,
      `He builds websites, full stack web apps, SaaS MVPs, React Native mobile apps, desktop and internal tools, and custom AI automations.`,
      `Currently: ${profile.now.map((n) => `${n.title} at ${n.org}`).join(", ")}.`,
      `Education: ${profile.education.degree} at ${profile.education.school} (${profile.education.years}).`,
      `Track record: ${numbers.map((n) => `${n.value}${n.suffix} ${n.label}`).join(", ")}.`,
      `Skills: ${skills.map((s) => `${s.group} (${s.items.join(", ")})`).join(". ")}.`,
      `Contact: website ${profile.links.website}, email ${profile.email}, LinkedIn ${profile.links.linkedin}, GitHub ${profile.links.github}, Contra ${profile.links.contra}, Wellfound ${profile.links.wellfound}, Peerlist ${profile.links.peerlist}, Guru ${profile.links.guru}, Arc.dev ${profile.links.arc}, Upwork ${profile.links.upwork}.`,
    ].join(" "),
    keywords: ["umer", "about", "bio", "skills", "stack", "location", "education", "contact", "hire", "linkedin", "email", "github", "contra", "wellfound", "peerlist", "guru", "arc", "upwork", "braintrust", "freelance"],
  });

  // 2. Dedicated AI Automations, Mobile & Desktop capabilities chunk
  chunks.push({
    id: "capabilities-automations",
    title: "AI & Workflow Automations",
    category: "automations",
    route: "/pricing",
    text: [
      `Yes, Umer builds custom AI automations and business workflow automations from scratch.`,
      `Examples include lead capture and automatic lead qualification, automated email and WhatsApp or Slack follow ups, CRM and Google Sheets syncing, webhook pipelines, web scraping and reporting bots, RAG chatbots grounded in private company documents or analytics data, and Chrome extensions with AI model fallback chains.`,
      `He uses Node.js, Python, Next.js, webhooks, REST APIs, Gemini API, DeepSeek, OpenRouter, embeddings, and RAG pipelines.`,
      `Real proof: he built Ask Datok (a RAG chat system over synced company marketing data), Eplie (an AI LinkedIn Chrome extension and web app with automatic model fallback), Slidy (an AI slideshow SaaS), and MoodFlow (AI mood insights).`,
      `AI and automation builds start at $800 and typically ship in 1 to 2 weeks with full documentation and a walkthrough video.`,
    ].join(" "),
    keywords: [
      "automation", "automations", "automate", "workflow", "workflows", "ai", "rag", "bot", "chatbot",
      "crm", "whatsapp", "slack", "email", "sheets", "webhook", "webhooks", "lead", "leads", "n8n",
      "zapier", "scraper", "scraping", "agent", "agents", "python", "gemini", "deepseek",
    ],
  });

  chunks.push({
    id: "capabilities-mobile-desktop",
    title: "Mobile & Desktop Apps",
    category: "automations",
    route: "/services",
    text: [
      `Beyond websites and SaaS web apps, Umer also builds cross platform mobile apps and desktop or internal business tools.`,
      `For mobile apps, he builds with React Native connected to Node.js, Express, and PostgreSQL or MongoDB backends (as he built for VieroMind on both web and mobile). Mobile app builds start from $1,200 (2 to 4 weeks).`,
      `For desktop and internal tools, he builds custom admin panels, ops dashboards, and local first utilities that replace messy spreadsheets, starting from $700 (1 to 2 weeks).`,
    ].join(" "),
    keywords: ["mobile", "react native", "ios", "android", "app", "desktop", "internal", "tool", "dashboard", "vieromind"],
  });

  // 3. Pricing tiers, retainer, add-ons
  for (const t of pricingTiers) {
    chunks.push({
      id: `pricing-${t.id}`,
      title: `Pricing: ${t.name}`,
      category: "pricing",
      route: "/pricing",
      text: `${t.name} starts at ${t.price} (${t.timeline}). ${t.summary} Included: ${t.features.join(". ")}. Live example: ${t.proof.name} (/work/${t.proof.slug}).`,
      keywords: ["price", "pricing", "cost", "rate", "package", "quote", t.id, t.name.toLowerCase()],
    });
  }

  chunks.push({
    id: "pricing-retainer-addons",
    title: "Retainer & Add-ons",
    category: "pricing",
    route: "/pricing",
    text: [
      `${pricingRetainer.name}: ${pricingRetainer.price} ${pricingRetainer.unit} (${pricingRetainer.timeline}). ${pricingRetainer.summary} Includes: ${pricingRetainer.features.join(". ")}.`,
      `Add-ons: ${pricingAddons.map((a) => `${a.name} (${a.price}, ${a.timeline}): ${a.note}`).join(" ")}`,
    ].join(" "),
    keywords: ["retainer", "monthly", "ongoing", "audit", "seo", "speed", "mobile", "desktop", "addon", "pricing", "cost"],
  });

  // 4. Pricing FAQs & Process
  chunks.push({
    id: "pricing-faqs",
    title: "Payment & Process FAQs",
    category: "faq",
    route: "/pricing",
    text: [
      ...pricingFaqs.map((f) => `${f.q} ${f.a}`),
      `How Umer runs projects: ${workProcess.map((p, i) => `Step ${i + 1} ${p.step}: ${p.body}`).join(" ")}`,
    ].join(" "),
    keywords: ["payment", "deposit", "refund", "code", "ownership", "process", "timeline", "faq", "hire", "contract"],
  });

  // 5. All projects (each project is its own focused RAG chunk!)
  for (const p of projects) {
    chunks.push({
      id: `project-${p.slug}`,
      title: p.name,
      category: "project",
      route: `/work/${p.slug}`,
      text: [
        `Project ${p.name} (${p.category}, ${p.year}): ${p.tagline}.`,
        p.client ? `Client or context: ${p.client}.` : "",
        p.summary,
        `Key features: ${p.features.join(". ")}.`,
        `Tech stack: ${p.stack.join(", ")}.`,
        `Case study page: /work/${p.slug}. Live site: ${p.url}.`,
      ]
        .filter(Boolean)
        .join(" "),
      keywords: [p.slug, p.name.toLowerCase(), p.category.toLowerCase(), ...p.stack.map((s) => s.toLowerCase())],
    });
  }

  // 6. Experience chunks
  chunks.push({
    id: "experience-all",
    title: "Work Experience",
    category: "experience",
    route: "/about",
    text: experience
      .map((e) => `${e.role} at ${e.org} (${e.when}, ${e.where}): ${e.points.join(". ")}.`)
      .join(" "),
    keywords: ["experience", "work", "job", "roles", "cto", "founding", "engineer", "vieromind", "techeon", "leagun", "eplie", "fiverr"],
  });

  // 7. Wins & GLUCO-AGRI
  chunks.push({
    id: "wins-gluco-agri",
    title: "Competition Wins & GLUCO-AGRI",
    category: "wins",
    route: "/wins",
    text: [
      `${glucoAgri.name}: ${glucoAgri.what} Team: ${glucoAgri.team.join(", ")}. Supervisor: ${glucoAgri.supervisor}.`,
      ...wins.map((w) => `${w.title} (${w.date}, ${w.place}): ${w.result}. ${w.detail}`),
    ].join(" "),
    keywords: ["win", "wins", "award", "awards", "hackathon", "gluco", "diabetes", "agrithon", "entrevista", "venture", "datafest"],
  });

  // 8. Free Tools Playground
  chunks.push({
    id: "free-tools-playground",
    title: "Free Tools Playground",
    category: "process",
    route: "/tools",
    text: [
      `Umer offers free browser tools at /tools with no signup required:`,
      ...freeTools.map((t) => `${t.name} (/tools/${t.slug}): ${t.tagline}`),
    ].join(" "),
    keywords: ["tools", "free", "playground", "seo", "geo", "checker", "audit", "og", "preview", "llms", "schema", "estimator", "calculator", "roi"],
  });

  // 9. Archive summary chunk
  chunks.push({
    id: "archive-extra",
    title: "Archived Projects",
    category: "archive",
    route: "/archive",
    text: `Additional archived projects and experiments on /archive: ${archive.map((a) => `${a.name} (${a.year}): ${a.note}`).join(". ")}.`,
    keywords: ["archive", "older", "github", "power bi", "gemini", "webllm", "resume builder"],
  });

  return chunks;
}

type IndexedChunk = {
  chunk: RagChunk;
  tf: Map<string, number>;
  len: number;
  titleTokens: Set<string>;
  keywordTokens: Set<string>;
};

let cachedIndex: {
  docs: IndexedChunk[];
  idf: Map<string, number>;
  avgLen: number;
} | null = null;

function getIndex() {
  if (cachedIndex) return cachedIndex;

  const rawChunks = buildChunks();
  const df = new Map<string, number>();
  let totalLen = 0;

  const docs: IndexedChunk[] = rawChunks.map((chunk) => {
    const tokens = tokenize(`${chunk.title} ${chunk.keywords.join(" ")} ${chunk.text}`);
    const tf = new Map<string, number>();
    for (const t of tokens) {
      tf.set(t, (tf.get(t) ?? 0) + 1);
    }
    for (const t of tf.keys()) {
      df.set(t, (df.get(t) ?? 0) + 1);
    }
    totalLen += tokens.length;
    return {
      chunk,
      tf,
      len: tokens.length,
      titleTokens: new Set(tokenize(chunk.title)),
      keywordTokens: new Set(chunk.keywords.flatMap(tokenize)),
    };
  });

  const N = docs.length;
  const idf = new Map<string, number>();
  for (const [term, count] of df.entries()) {
    idf.set(term, Math.log(1 + (N - count + 0.5) / (count + 0.5)));
  }

  cachedIndex = { docs, idf, avgLen: totalLen / Math.max(1, N) };
  return cachedIndex;
}

/**
 * Retrieves the top-K most relevant portfolio chunks using hybrid BM25 + keyword/title boosting.
 */
export function retrievePortfolioContext(query: string, topK = 6): {
  chunks: RagChunk[];
  sources: RagSource[];
} {
  const { docs, idf, avgLen } = getIndex();
  const rawTokens = tokenize(query);
  const expanded = expandQueryTokens(rawTokens);

  const k1 = 1.4;
  const b = 0.7;

  const scored = docs.map((doc) => {
    let score = 0;
    for (const { token, weight } of expanded) {
      const freq = doc.tf.get(token) ?? 0;
      if (freq > 0) {
        const termIdf = idf.get(token) ?? 0.5;
        const bm25 = (freq * (k1 + 1)) / (freq + k1 * (1 - b + b * (doc.len / avgLen)));
        score += termIdf * bm25 * weight;
      }
      if (doc.titleTokens.has(token)) {
        score += 2.6 * weight;
      } else if (doc.keywordTokens.has(token)) {
        score += 1.2 * weight;
      }
    }
    // Slight preference for pricing & automation capabilities on broad/short questions
    if (rawTokens.length <= 2 && (doc.chunk.id === "profile-core" || doc.chunk.id === "capabilities-automations")) {
      score += 0.4;
    }
    return { chunk: doc.chunk, score };
  });

  scored.sort((a, b2) => b2.score - a.score);

  const selected: RagChunk[] = [];
  const seen = new Set<string>();

  // Always anchor with core profile if not already in top results
  const core = docs.find((d) => d.chunk.id === "profile-core")?.chunk;
  for (const item of scored) {
    if (selected.length >= topK) break;
    if (item.score <= 0 && selected.length >= 3) break;
    selected.push(item.chunk);
    seen.add(item.chunk.id);
  }
  if (core && !seen.has(core.id)) {
    selected.unshift(core);
    if (selected.length > topK) selected.pop();
  }

  // Deduplicate clickable route sources (top 3 most relevant)
  const sources: RagSource[] = [];
  const seenRoutes = new Set<string>();
  for (const c of selected) {
    if (!c.route || seenRoutes.has(c.route)) continue;
    seenRoutes.add(c.route);
    sources.push({ title: c.title, route: c.route });
    if (sources.length >= 3) break;
  }

  return { chunks: selected, sources };
}
