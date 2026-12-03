"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { AuditCheck, InspectResult } from "@/app/api/tools/inspect/route";

const SAMPLES = ["https://www.umerejaz.com", "https://vercel.com", "https://linear.app"];

function scoreTone(score: number) {
  if (score >= 85) return { text: "text-[#15803d]", bg: "bg-[#22c55e]", ring: "border-[#22c55e]/30 bg-[#f0fdf4]", label: "Strong" };
  if (score >= 65) return { text: "text-[#b45309]", bg: "bg-[#f59e0b]", ring: "border-[#f59e0b]/30 bg-[#fffbeb]", label: "Needs polish" };
  return { text: "text-[#b91c1c]", bg: "bg-[#ef4444]", ring: "border-[#ef4444]/30 bg-[#fef2f2]", label: "Action needed" };
}

function statusPill(status: AuditCheck["status"]) {
  if (status === "pass") return "bg-[#ecfdf5] text-[#15803d] border-[#bbf7d0]";
  if (status === "warn") return "bg-[#fffbeb] text-[#b45309] border-[#fde68a]";
  return "bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]";
}

export default function SeoGeoCheckerClient() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InspectResult | null>(null);
  const [filter, setFilter] = useState<"all" | "issues" | "pass">("all");
  const [aiPlan, setAiPlan] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const runAudit = useCallback(async (targetUrl: string) => {
    const clean = targetUrl.trim();
    if (!clean) {
      setError("Enter a website URL like yourdomain.com to run a live audit.");
      return;
    }
    setLoading(true);
    setError(null);
    setAiPlan(null);
    try {
      const res = await fetch("/api/tools/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: clean }),
      });
      const data = (await res.json()) as InspectResult & { error?: string };
      if (!res.ok || data.error) {
        setError(data.error || "Could not audit that website.");
        setReport(null);
      } else {
        setReport(data);
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("url", data.url);
        window.history.replaceState({}, "", nextUrl.toString());
      }
    } catch {
      setError("Network error while running the audit. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("url");
    if (q) {
      setUrl(q);
      void runAudit(q);
    }
  }, [runAudit]);

  async function generateAiPlan() {
    if (!report || aiLoading) return;
    setAiLoading(true);
    try {
      const issues = report.checks
        .filter((c) => c.status !== "pass")
        .map((c) => `[${c.area}] ${c.label}: ${c.detail}`);
      const res = await fetch("/api/tools/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "seo-fix-plan",
          payload: { url: report.url, score: report.overallScore, issues },
        }),
      });
      const data = (await res.json()) as { result?: string; error?: string };
      setAiPlan(data.result || data.error || "Could not generate a fix plan right now.");
    } catch {
      setAiPlan("Could not reach the AI helper right now. Review the failing checks above.");
    } finally {
      setAiLoading(false);
    }
  }

  function copyMarkdownReport() {
    if (!report) return;
    const lines = [
      `# SEO & AI Search (GEO) Report: ${report.url}`,
      `Overall Score: ${report.overallScore}/100 | Response: ${report.responseMs}ms | HTTP ${report.status}`,
      ``,
      `## Category Scores`,
      ...Object.entries(report.areaScores).map(([k, v]) => `- ${k}: ${v}/100`),
      ``,
      `## Checks`,
      ...report.checks.map((c) => `- [${c.status.toUpperCase()}] (${c.area}) ${c.label}: ${c.detail}`),
      aiPlan ? `\n## Prioritized Fix Plan\n${aiPlan}` : "",
    ].filter(Boolean);
    void navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const visibleChecks = report
    ? report.checks.filter((c) => {
        if (filter === "issues") return c.status !== "pass";
        if (filter === "pass") return c.status === "pass";
        return true;
      })
    : [];

  const tone = report ? scoreTone(report.overallScore) : null;

  return (
    <div className="space-y-8">
      {/* Input bar */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runAudit(url);
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="audit-url" className="sr-only">Website URL to audit</label>
          <input
            id="audit-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter any public URL (e.g. stripe.com or yoursite.com)"
            className="h-12 flex-1 rounded-xl border border-line bg-white px-4 font-mono text-[0.9rem] text-ink placeholder:text-faint focus:border-blue focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn btn-blue h-12 shrink-0 justify-center px-6 disabled:opacity-60"
          >
            {loading ? "AUDITING LIVE..." : "RUN FREE AUDIT"}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[0.74rem] text-faint">
          <span>Try live:</span>
          {SAMPLES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setUrl(s);
                void runAudit(s);
              }}
              className="rounded-full border border-line bg-white px-3 py-1 text-body transition-colors hover:border-blue hover:text-blue"
            >
              {s.replace(/^https?:\/\/(www\.)?/, "")}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 font-mono text-[0.82rem] text-[#b91c1c]">
            {error}
          </p>
        )}
      </div>

      {/* Results Dashboard */}
      {report && tone && (
        <div className="space-y-6">
          {/* Top summary card */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
            <div className={`flex min-w-0 flex-col justify-between rounded-3xl border p-6 sm:p-7 ${tone.ring}`}>
              <div>
                <p className="font-mono text-[0.76rem] uppercase tracking-[0.08em] text-body">Overall SEO + GEO Score</p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className={`font-sans text-7xl font-bold leading-none tracking-[-0.05em] tabular-nums ${tone.text}`}>
                    {report.overallScore}
                  </span>
                  <span className="font-mono text-lg text-faint">/ 100</span>
                </div>
                <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 font-mono text-[0.75rem] font-semibold text-ink shadow-xs">
                  {tone.label}
                </span>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-black/10 pt-4 font-mono text-[0.76rem] text-body">
                <p className="truncate"><span className="text-faint">URL:</span> {report.url}</p>
                <p><span className="text-faint">HTTP:</span> {report.status} · <span className="text-faint">TTFB:</span> {report.responseMs} ms</p>
                <p><span className="text-faint">Words:</span> ~{report.stats.wordCount.toLocaleString()} · <span className="text-faint">Schema:</span> {report.stats.schemaTypes.length || "None"}</p>
              </div>
            </div>

            <div className="min-w-0 rounded-3xl border border-line bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-ink">Category Breakdown</h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyMarkdownReport}
                    className="rounded-lg border border-line bg-wash px-3 py-1.5 font-mono text-[0.74rem] font-semibold text-ink transition-colors hover:border-blue hover:text-blue"
                  >
                    {copied ? "COPIED REPORT" : "COPY MARKDOWN"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void generateAiPlan()}
                    disabled={aiLoading}
                    className="rounded-lg bg-ink px-3.5 py-1.5 font-mono text-[0.74rem] font-semibold text-white transition-colors hover:bg-blue disabled:opacity-60"
                  >
                    {aiLoading ? "WRITING FIX PLAN..." : "AI FIX PLAN"}
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {Object.entries(report.areaScores).map(([area, score]) => {
                  const bar = scoreTone(score);
                  return (
                    <div key={area}>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[0.8rem]">
                        <span className="font-medium text-ink">{area}</span>
                        <span className={`font-semibold tabular-nums ${bar.text}`}>{score}/100</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-wash">
                        <div className={`h-full rounded-full transition-all duration-500 ${bar.bg}`} style={{ width: `${Math.max(4, score)}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* AI Bots matrix */}
              <div className="mt-6 border-t border-line pt-5">
                <p className="font-mono text-[0.74rem] text-faint">AI Search Crawlers (robots.txt)</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {report.geo.aiBots.map((b) => (
                    <span
                      key={b.bot}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.72rem] ${
                        b.status === "blocked"
                          ? "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]"
                          : b.status === "allowed"
                            ? "border-[#bbf7d0] bg-[#ecfdf5] text-[#15803d]"
                            : "border-line bg-wash text-body"
                      }`}
                    >
                      <span className="font-semibold">{b.bot}</span>
                      <span>· {b.status}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Fix Plan drawer */}
          {aiPlan && (
            <div className="rounded-3xl border border-blue/25 bg-[#f5f8ff] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-ink">AI-Prioritized Developer Fix Plan</h2>
                <Link href="/tools/llms-txt-generator" className="mlink text-[0.8rem]">
                  Generate missing llms.txt &amp; Schema →
                </Link>
              </div>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-[0.94rem] leading-relaxed text-ink">
                {aiPlan}
              </pre>
            </div>
          )}

          {/* Detailed checks */}
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-ink">Detailed Audit Checks ({report.checks.length})</h2>
              <div className="flex gap-1.5 rounded-full bg-wash p-1 font-mono text-[0.74rem]">
                {(["all", "issues", "pass"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`rounded-full px-3 py-1 font-semibold capitalize transition-colors ${
                      filter === tab ? "bg-ink text-white" : "text-body hover:text-ink"
                    }`}
                  >
                    {tab === "issues"
                      ? `Needs Fix (${report.checks.filter((c) => c.status !== "pass").length})`
                      : tab === "pass"
                        ? `Passed (${report.checks.filter((c) => c.status === "pass").length})`
                        : "All"}
                  </button>
                ))}
              </div>
            </div>

            <ul className="divide-y divide-line">
              {visibleChecks.map((c) => (
                <li key={c.id} className="grid gap-2 py-4 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-center sm:gap-4">
                  <span className="font-mono text-[0.72rem] text-faint">{c.area}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{c.label}</p>
                    <p className="mt-0.5 break-words text-[0.88rem] text-body">{c.detail}</p>
                  </div>
                  <span className={`inline-flex justify-self-start rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase sm:justify-self-end ${statusPill(c.status)}`}>
                    {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
