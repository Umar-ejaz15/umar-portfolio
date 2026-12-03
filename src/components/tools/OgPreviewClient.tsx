"use client";

import { useState } from "react";
import type { InspectResult } from "@/app/api/tools/inspect/route";

export default function OgPreviewClient() {
  const [fetchUrl, setFetchUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [siteUrl, setSiteUrl] = useState("https://www.umerejaz.com");
  const [siteName, setSiteName] = useState("Umer Ejaz");
  const [title, setTitle] = useState("Umer Ejaz | Next.js, SaaS & AI Automation Developer");
  const [description, setDescription] = useState(
    "Fast Next.js websites, SaaS MVPs, and custom AI workflow automations built for startups and agencies worldwide.",
  );
  const [image, setImage] = useState("https://www.umerejaz.com/opengraph-image");
  const [codeTab, setCodeTab] = useState<"nextjs" | "html">("nextjs");
  const [copied, setCopied] = useState(false);

  const host = (() => {
    try {
      return new URL(siteUrl.startsWith("http") ? siteUrl : `https://${siteUrl}`).hostname.replace(/^www\./, "");
    } catch {
      return "yourdomain.com";
    }
  })();

  async function pullLiveUrl() {
    if (!fetchUrl.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tools/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: fetchUrl.trim() }),
      });
      const data = (await res.json()) as InspectResult & { error?: string };
      if (!res.ok || data.error) {
        setError(data.error || "Could not fetch meta tags from that URL.");
      } else {
        setSiteUrl(data.url);
        setSiteName(data.meta.ogSiteName || new URL(data.url).hostname.replace(/^www\./, ""));
        setTitle(data.meta.ogTitle || data.meta.title || "");
        setDescription(data.meta.ogDescription || data.meta.description || "");
        setImage(data.meta.ogImage || data.meta.twitterImage || "");
      }
    } catch {
      setError("Network error while fetching that URL.");
    } finally {
      setLoading(false);
    }
  }

  async function rewriteWithAi() {
    if (aiLoading) return;
    setAiLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tools/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "og-rewrite",
          payload: { title, description, url: siteUrl },
        }),
      });
      const data = (await res.json()) as { title?: string; description?: string; error?: string };
      if (data.title) setTitle(data.title);
      if (data.description) setDescription(data.description);
      if (data.error) setError(data.error);
    } catch {
      setError("AI rewriter is temporarily unavailable.");
    } finally {
      setAiLoading(false);
    }
  }

  const nextjsCode = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
  alternates: { canonical: ${JSON.stringify(siteUrl)} },
  openGraph: {
    type: "website",
    url: ${JSON.stringify(siteUrl)},
    siteName: ${JSON.stringify(siteName)},
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    images: [{ url: ${JSON.stringify(image || `${siteUrl}/opengraph-image`)}, width: 1200, height: 630, alt: ${JSON.stringify(title)} }],
  },
  twitter: {
    card: "summary_large_image",
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    images: [${JSON.stringify(image || `${siteUrl}/opengraph-image`)}],
  },
};`;

  const htmlCode = `<title>${title}</title>
<meta name="description" content="${description.replace(/"/g, "&quot;")}" />
<link rel="canonical" href="${siteUrl}" />

<!-- Open Graph / LinkedIn / WhatsApp -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${siteUrl}" />
<meta property="og:site_name" content="${siteName.replace(/"/g, "&quot;")}" />
<meta property="og:title" content="${title.replace(/"/g, "&quot;")}" />
<meta property="og:description" content="${description.replace(/"/g, "&quot;")}" />
<meta property="og:image" content="${image || `${siteUrl}/opengraph-image`}" />

<!-- X / Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title.replace(/"/g, "&quot;")}" />
<meta name="twitter:description" content="${description.replace(/"/g, "&quot;")}" />
<meta name="twitter:image" content="${image || `${siteUrl}/opengraph-image`}" />`;

  function copyCode() {
    void navigator.clipboard.writeText(codeTab === "nextjs" ? nextjsCode : htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-8">
      {/* Live URL fetcher */}
      <div className="glass-card rounded-3xl p-5 sm:p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void pullLiveUrl();
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="og-fetch-url" className="sr-only">Fetch Open Graph tags from a live URL</label>
          <input
            id="og-fetch-url"
            type="text"
            value={fetchUrl}
            onChange={(e) => setFetchUrl(e.target.value)}
            placeholder="Optional: pull live OG tags from any URL (e.g. yoursite.com)"
            className="h-11 flex-1 rounded-xl border border-line bg-white px-4 font-mono text-[0.86rem] text-ink placeholder:text-faint focus:border-blue focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn btn-blue h-11 shrink-0 justify-center px-5 disabled:opacity-60"
          >
            {loading ? "FETCHING..." : "FETCH LIVE TAGS"}
          </button>
        </form>
        {error && (
          <p role="alert" className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-2.5 font-mono text-[0.8rem] text-[#b91c1c]">
            {error}
          </p>
        )}
      </div>

      {/* Editor + Live Previews */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
        {/* Left: Live Editor */}
        <div className="min-w-0 space-y-5 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold text-ink">Edit Meta &amp; OG Fields</h2>
            <button
              type="button"
              onClick={() => void rewriteWithAi()}
              disabled={aiLoading}
              className="rounded-full bg-ink px-3.5 py-1.5 font-mono text-[0.72rem] font-semibold text-white transition-colors hover:bg-blue disabled:opacity-60"
            >
              {aiLoading ? "REWRITING..." : "AI REWRITE FOR CTR"}
            </button>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[0.74rem]">
              <label htmlFor="og-title" className="text-body">Title</label>
              <span className={title.length > 60 ? "font-semibold text-[#b91c1c]" : title.length >= 30 ? "text-[#15803d]" : "text-[#b45309]"}>
                {title.length} / 60 chars
              </span>
            </div>
            <input
              id="og-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.92rem] text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[0.74rem]">
              <label htmlFor="og-desc" className="text-body">Description</label>
              <span className={description.length > 155 ? "font-semibold text-[#b91c1c]" : description.length >= 110 ? "text-[#15803d]" : "text-[#b45309]"}>
                {description.length} / 155 chars
              </span>
            </div>
            <textarea
              id="og-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-line bg-paper p-3.5 text-[0.92rem] text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="og-url" className="mb-1 block font-mono text-[0.74rem] text-body">Canonical URL</label>
              <input
                id="og-url"
                type="text"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="og-site" className="mb-1 block font-mono text-[0.74rem] text-body">Site Name</label>
              <input
                id="og-site"
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="og-img" className="mb-1 block font-mono text-[0.74rem] text-body">OG Image URL (1200×630 recommended)</label>
            <input
              id="og-img"
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://yoursite.com/opengraph-image.png"
              className="h-10 w-full rounded-xl border border-line bg-paper px-3 font-mono text-[0.8rem] text-ink focus:border-blue focus:outline-none"
            />
          </div>

          {/* Code export */}
          <div className="min-w-0 border-t border-line pt-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1 rounded-full bg-wash p-1 font-mono text-[0.72rem]">
                <button
                  type="button"
                  onClick={() => setCodeTab("nextjs")}
                  className={`rounded-full px-3 py-1 font-semibold ${codeTab === "nextjs" ? "bg-ink text-white" : "text-body"}`}
                >
                  Next.js Metadata
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab("html")}
                  className={`rounded-full px-3 py-1 font-semibold ${codeTab === "html" ? "bg-ink text-white" : "text-body"}`}
                >
                  HTML Meta Tags
                </button>
              </div>
              <button
                type="button"
                onClick={copyCode}
                className="rounded-lg border border-line bg-wash px-3 py-1 font-mono text-[0.72rem] font-semibold text-ink hover:border-blue hover:text-blue"
              >
                {copied ? "COPIED!" : "COPY CODE"}
              </button>
            </div>
            <pre className="max-h-60 w-full max-w-full overflow-x-auto overflow-y-auto rounded-xl bg-ink p-4 font-mono text-[0.74rem] leading-relaxed text-white/90">
              {codeTab === "nextjs" ? nextjsCode : htmlCode}
            </pre>
          </div>
        </div>

        {/* Right: 4 Platform Previews */}
        <div className="min-w-0 space-y-6">
          {/* 1. Google SERP */}
          <div className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-6">
            <p className="mb-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-faint">Google Search Result</p>
            <div className="min-w-0 space-y-1">
              <div className="flex min-w-0 items-center gap-2 text-[0.8rem] text-body">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-wash font-mono text-[0.65rem] font-bold text-ink">
                  {host.slice(0, 1).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium leading-tight text-ink">{siteName || host}</p>
                  <p className="truncate font-mono text-[0.72rem] text-faint">{siteUrl}</p>
                </div>
              </div>
              <p className="break-words pt-1 text-[1.15rem] font-medium leading-snug text-[#1a0dab]">
                {title.length > 60 ? `${title.slice(0, 59)}…` : title || "Missing page title"}
              </p>
              <p className="break-words text-[0.88rem] leading-relaxed text-[#4d5156]">
                {description.length > 158 ? `${description.slice(0, 157)}…` : description || "Add a meta description so Google does not pull random page text."}
              </p>
            </div>
          </div>

          {/* 2. LinkedIn & 3. X Grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {/* LinkedIn */}
            <div className="min-w-0 rounded-3xl border border-line bg-white p-5">
              <p className="mb-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-faint">LinkedIn Post Card</p>
              <div className="overflow-hidden rounded-xl border border-line bg-[#f3f6f8]">
                <div className="aspect-[1.91/1] w-full overflow-hidden bg-wash">
                  {image ? (
                    <div
                      role="img"
                      aria-label="LinkedIn Open Graph preview"
                      className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${JSON.stringify(image)})` }}
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-mono text-xs text-faint">No og:image set</div>
                  )}
                </div>
                <div className="p-3">
                  <p className="line-clamp-2 text-[0.88rem] font-semibold leading-snug text-ink">{title || "Untitled page"}</p>
                  <p className="mt-1 font-mono text-[0.72rem] text-faint">{host}</p>
                </div>
              </div>
            </div>

            {/* X / Twitter */}
            <div className="min-w-0 rounded-3xl border border-line bg-white p-5">
              <p className="mb-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-faint">X / Twitter Large Card</p>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-wash">
                <div className="aspect-[1.91/1] w-full overflow-hidden">
                  {image ? (
                    <div
                      role="img"
                      aria-label="X Twitter summary large image preview"
                      className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${JSON.stringify(image)})` }}
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-mono text-xs text-faint">No twitter:image set</div>
                  )}
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <span className="inline-block max-w-full truncate rounded-md bg-black/75 px-2.5 py-1 text-[0.76rem] font-medium text-white backdrop-blur-xs">
                    {title || "Untitled page"}
                  </span>
                </div>
              </div>
              <p className="mt-2 font-mono text-[0.72rem] text-faint">From {host}</p>
            </div>
          </div>

          {/* 4. WhatsApp / Slack */}
          <div className="min-w-0 rounded-3xl border border-line bg-white p-5">
            <p className="mb-3 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-faint">WhatsApp / Slack Link Share</p>
            <div className="flex min-w-0 overflow-hidden rounded-2xl border border-line bg-[#f0f7f4]">
              <div className="w-1.5 shrink-0 bg-[#25d366]" />
              <div className="flex min-w-0 flex-1 items-center gap-4 p-3.5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[0.7rem] text-faint">{host}</p>
                  <p className="truncate text-[0.9rem] font-semibold text-ink">{title || "Untitled page"}</p>
                  <p className="mt-0.5 line-clamp-2 text-[0.8rem] text-body">{description}</p>
                </div>
                {image && (
                  <div
                    role="img"
                    aria-label="WhatsApp link thumbnail preview"
                    className="size-16 shrink-0 rounded-lg bg-cover bg-center"
                    style={{ backgroundImage: `url(${JSON.stringify(image)})` }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
