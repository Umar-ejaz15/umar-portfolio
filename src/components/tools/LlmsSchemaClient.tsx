"use client";

import { useState } from "react";
import type { InspectResult } from "@/app/api/tools/inspect/route";

type EntityKind = "Organization" | "SoftwareApplication" | "Person" | "ProfessionalService";

export default function LlmsSchemaClient() {
  const [importUrl, setImportUrl] = useState("");
  const [importing, setImporting] = useState(false);
  const [polishing, setPolishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [brand, setBrand] = useState("Acme Studio");
  const [siteUrl, setSiteUrl] = useState("https://acme.example.com");
  const [entityKind, setEntityKind] = useState<EntityKind>("Organization");
  const [summary, setSummary] = useState(
    "We build fast Next.js web applications, SaaS products, and AI workflow automations for growing startups worldwide.",
  );
  const [email, setEmail] = useState("hello@acme.example.com");
  const [socials, setSocials] = useState("https://www.linkedin.com/company/acme\nhttps://github.com/acme");
  const [services, setServices] = useState("Next.js Web Development\nSaaS MVP Engineering\nAI & Workflow Automation\nTechnical SEO Audits");
  const [pages, setPages] = useState("/ | Home\n/pricing | Pricing & Packages\n/work | Case Studies\n/contact | Contact");

  const [tab, setTab] = useState<"llms" | "jsonld" | "robots">("llms");
  const [copied, setCopied] = useState(false);

  const cleanBase = siteUrl.trim().replace(/\/$/, "") || "https://example.com";
  const socialList = socials
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const serviceList = services
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const pageList = pages
    .split("\n")
    .map((line) => {
      const [rawPath, ...rest] = line.split("|");
      const p = (rawPath || "/").trim();
      const label = rest.join("|").trim() || p;
      return { path: p.startsWith("/") ? p : `/${p}`, label };
    })
    .filter((p) => p.path);

  const llmsOutput = [
    `# ${brand}`,
    ``,
    `> ${summary}`,
    ``,
    `## Key Facts`,
    `- Website: ${cleanBase}`,
    `- Type: ${entityKind}`,
    email ? `- Contact: ${email}` : "",
    ...socialList.map((s) => `- Profile: ${s}`),
    ``,
    serviceList.length ? `## Core Offerings` : "",
    ...serviceList.map((s) => `- ${s}`),
    ``,
    pageList.length ? `## Important Pages` : "",
    ...pageList.map((p) => `- [${p.label}](${cleanBase}${p.path === "/" ? "" : p.path})`),
    ``,
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n");

  const schemaGraph = [
    {
      "@context": "https://schema.org",
      "@type": entityKind,
      "@id": `${cleanBase}/#entity`,
      name: brand,
      url: cleanBase,
      description: summary,
      ...(email ? { email: `mailto:${email}` } : {}),
      ...(socialList.length ? { sameAs: socialList } : {}),
      ...(entityKind === "SoftwareApplication"
        ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" }
        : {}),
      ...(serviceList.length && entityKind !== "SoftwareApplication"
        ? { knowsAbout: serviceList }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${cleanBase}/#website`,
      name: brand,
      url: cleanBase,
      publisher: { "@id": `${cleanBase}/#entity` },
    },
  ];

  const jsonldOutput = `<script type="application/ld+json">\n${JSON.stringify(schemaGraph, null, 2)}\n</script>`;

  const robotsOutput = `# Allow search engines and AI search assistants
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${cleanBase}/sitemap.xml
`;

  const currentOutput = tab === "llms" ? llmsOutput : tab === "jsonld" ? jsonldOutput : robotsOutput;
  const currentFilename = tab === "llms" ? "llms.txt" : tab === "jsonld" ? "schema-jsonld.html" : "robots.txt";

  async function autoFillFromUrl() {
    if (!importUrl.trim() || importing) return;
    setImporting(true);
    setError(null);
    try {
      const res = await fetch("/api/tools/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: importUrl.trim() }),
      });
      const data = (await res.json()) as InspectResult & { error?: string };
      if (!res.ok || data.error) {
        setError(data.error || "Could not read metadata from that URL.");
      } else {
        setSiteUrl(data.origin);
        setBrand(data.meta.ogSiteName || data.meta.title.split("|")[0].split("—")[0].trim() || brand);
        if (data.meta.description || data.meta.ogDescription) {
          setSummary(data.meta.description || data.meta.ogDescription);
        }
      }
    } catch {
      setError("Network error while reading that URL.");
    } finally {
      setImporting(false);
    }
  }

  async function polishWithAi() {
    if (polishing) return;
    setPolishing(true);
    setError(null);
    try {
      const res = await fetch("/api/tools/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "llms-polish",
          payload: { brand, category: entityKind, summary },
        }),
      });
      const data = (await res.json()) as { result?: string; error?: string };
      if (data.result) setSummary(data.result);
      if (data.error) setError(data.error);
    } catch {
      setError("AI polish helper is temporarily unavailable.");
    } finally {
      setPolishing(false);
    }
  }

  function copyCurrent() {
    void navigator.clipboard.writeText(currentOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function downloadCurrent() {
    const blob = new Blob([currentOutput], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = currentFilename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="space-y-8">
      {/* Quick URL auto-fill */}
      <div className="glass-card rounded-3xl p-5 sm:p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void autoFillFromUrl();
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="llms-import-url" className="sr-only">Auto-fill from an existing website URL</label>
          <input
            id="llms-import-url"
            type="text"
            value={importUrl}
            onChange={(e) => setImportUrl(e.target.value)}
            placeholder="Optional: auto-fill brand & summary from your live URL"
            className="h-11 flex-1 rounded-xl border border-line bg-white px-4 font-mono text-[0.86rem] text-ink placeholder:text-faint focus:border-blue focus:outline-none"
          />
          <button
            type="submit"
            disabled={importing}
            className="btn btn-blue h-11 shrink-0 justify-center px-5 disabled:opacity-60"
          >
            {importing ? "READING..." : "AUTO-FILL URL"}
          </button>
        </form>
        {error && (
          <p role="alert" className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 font-mono text-[0.8rem] text-[#b91c1c]">
            {error}
          </p>
        )}
      </div>

      {/* Form + Generated Output */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <div className="min-w-0 space-y-4 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-ink">Brand &amp; Site Details</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gen-brand" className="mb-1 block font-mono text-[0.74rem] text-body">Brand / Person Name</label>
              <input
                id="gen-brand"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.9rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="gen-kind" className="mb-1 block font-mono text-[0.74rem] text-body">Schema.org Type</label>
              <select
                id="gen-kind"
                value={entityKind}
                onChange={(e) => setEntityKind(e.target.value as EntityKind)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.82rem] text-ink focus:border-blue focus:outline-none"
              >
                <option value="Organization">Organization</option>
                <option value="SoftwareApplication">SoftwareApplication (SaaS)</option>
                <option value="ProfessionalService">ProfessionalService / Agency</option>
                <option value="Person">Person / Portfolio</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gen-url" className="mb-1 block font-mono text-[0.74rem] text-body">Primary Website URL</label>
              <input
                id="gen-url"
                type="text"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="gen-email" className="mb-1 block font-mono text-[0.74rem] text-body">Contact Email</label>
              <input
                id="gen-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="gen-summary" className="font-mono text-[0.74rem] text-body">Plain-English Summary</label>
              <button
                type="button"
                onClick={() => void polishWithAi()}
                disabled={polishing}
                className="font-mono text-[0.72rem] font-semibold text-blue hover:underline disabled:opacity-60"
              >
                {polishing ? "Polishing..." : "Polish with AI"}
              </button>
            </div>
            <textarea
              id="gen-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-xl border border-line bg-paper p-3 text-[0.9rem] text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="gen-services" className="mb-1 block font-mono text-[0.74rem] text-body">Products / Services (one per line)</label>
            <textarea
              id="gen-services"
              rows={3}
              value={services}
              onChange={(e) => setServices(e.target.value)}
              className="w-full rounded-xl border border-line bg-paper p-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="gen-pages" className="mb-1 block font-mono text-[0.74rem] text-body">Key Pages (path | label)</label>
              <textarea
                id="gen-pages"
                rows={4}
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full rounded-xl border border-line bg-paper p-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="gen-socials" className="mb-1 block font-mono text-[0.74rem] text-body">Social / Authority URLs (one per line)</label>
              <textarea
                id="gen-socials"
                rows={3}
                value={socials}
                onChange={(e) => setSocials(e.target.value)}
                className="w-full rounded-xl border border-line bg-paper p-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right: Output Code */}
        <div className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1 rounded-full bg-wash p-1 font-mono text-[0.74rem]">
              {([
                ["llms", "llms.txt"],
                ["jsonld", "JSON-LD"],
                ["robots", "robots.txt"],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
                    tab === id ? "bg-ink text-white" : "text-body hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={copyCurrent}
                className="rounded-lg border border-line bg-wash px-3 py-1.5 font-mono text-[0.74rem] font-semibold text-ink hover:border-blue hover:text-blue"
              >
                {copied ? "COPIED!" : "COPY"}
              </button>
              <button
                type="button"
                onClick={downloadCurrent}
                className="rounded-lg bg-blue px-3.5 py-1.5 font-mono text-[0.74rem] font-semibold text-white hover:bg-blue-dark"
              >
                DOWNLOAD
              </button>
            </div>
          </div>

          <pre className="mt-4 max-h-[34rem] w-full max-w-full overflow-x-auto overflow-y-auto whitespace-pre-wrap break-words rounded-2xl bg-ink p-5 font-mono text-[0.78rem] leading-relaxed text-white/90">
            {currentOutput}
          </pre>

          <p className="mt-4 font-mono text-[0.74rem] text-body">
            {tab === "llms"
              ? "Drop into public/llms.txt so ChatGPT, Claude, and Perplexity can read your brand cleanly."
              : tab === "jsonld"
                ? "Paste inside your root <head> or Next.js layout.tsx, then verify at Google Rich Results Test."
                : "Drop into public/robots.txt (or src/app/robots.ts in Next.js) to welcome AI search bots."}
          </p>
        </div>
      </div>
    </div>
  );
}
