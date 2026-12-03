"use client";

import { useState } from "react";
import Link from "next/link";
import { profile } from "@/data/site";

type ProjectBase = {
  id: string;
  label: string;
  basePrice: number;
  baseWeeks: number;
  stack: string[];
  desc: string;
};

const BASES: ProjectBase[] = [
  {
    id: "website",
    label: "Business Website",
    basePrice: 450,
    baseWeeks: 1,
    stack: ["Next.js", "Tailwind CSS", "Vercel", "Technical SEO"],
    desc: "Fast, custom-coded marketing site built to rank and convert.",
  },
  {
    id: "automation",
    label: "AI & Workflow Automation",
    basePrice: 800,
    baseWeeks: 1.5,
    stack: ["Node.js / Python", "Webhooks", "LLM APIs", "RAG / CRM Sync"],
    desc: "Eliminate manual ops with reliable automations and RAG tools.",
  },
  {
    id: "saas",
    label: "SaaS MVP / Web App",
    basePrice: 1500,
    baseWeeks: 3,
    stack: ["Next.js", "TypeScript", "PostgreSQL + Prisma", "Node.js"],
    desc: "Full-stack product with database, dashboards, and production deploy.",
  },
  {
    id: "mobile",
    label: "React Native Mobile App",
    basePrice: 1200,
    baseWeeks: 3,
    stack: ["React Native", "TypeScript", "Node.js API", "PostgreSQL"],
    desc: "Cross-platform iOS & Android app synced to your backend.",
  },
];

type ModuleOption = {
  id: string;
  label: string;
  price: number;
  weeks: number;
  stack?: string;
};

const MODULES: ModuleOption[] = [
  { id: "auth", label: "Auth & Role Permissions (JWT / OAuth)", price: 250, weeks: 0.4, stack: "Auth / OAuth" },
  { id: "payments", label: "Stripe / PayPal / Subscription Billing", price: 350, weeks: 0.5, stack: "Stripe" },
  { id: "ai", label: "AI Chat / RAG Over Your Data", price: 450, weeks: 0.7, stack: "RAG + LLM APIs" },
  { id: "admin", label: "Admin Dashboard & Analytics", price: 350, weeks: 0.6, stack: "Recharts / Analytics" },
  { id: "seo", label: "Full Technical SEO + GEO (llms.txt, OG, Schema)", price: 200, weeks: 0.3, stack: "SEO + GEO" },
  { id: "motion", label: "Custom 3D / GSAP Motion Experience", price: 350, weeks: 0.6, stack: "Three.js + GSAP" },
  { id: "cms", label: "Blog / CMS Content Management", price: 200, weeks: 0.3, stack: "Headless CMS" },
];

const WORKFLOW_PRESETS = [
  { name: "Lead Qualification & Follow-Ups", hours: 10, rate: 35, buildCost: 900, flow: "Form / Webhook → AI Enrich & Score → CRM + Instant Email/WhatsApp" },
  { name: "Support & Document RAG Assistant", hours: 14, rate: 30, buildCost: 1200, flow: "Docs / Help Center → Embeddings → 24/7 Grounded AI Support Widget" },
  { name: "Invoice, Sheet & CRM Data Entry", hours: 8, rate: 28, buildCost: 800, flow: "Email / PDF → Structured AI Extraction → Google Sheets / ERP + Slack Alert" },
  { name: "Weekly Scraping & KPI Reports", hours: 6, rate: 45, buildCost: 850, flow: "Scheduled Scraper → Clean Database → Automated Weekly Executive Brief" },
];

export default function MvpEstimatorClient() {
  const [mode, setMode] = useState<"scope" | "roi">("scope");

  // Scope Estimator state
  const [baseId, setBaseId] = useState<string>("saas");
  const [selectedMods, setSelectedMods] = useState<string[]>(["auth", "payments", "seo"]);
  const [rush, setRush] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  // ROI Calculator state
  const [presetIdx, setPresetIdx] = useState(0);
  const [hoursPerWeek, setHoursPerWeek] = useState(WORKFLOW_PRESETS[0].hours);
  const [hourlyRate, setHourlyRate] = useState(WORKFLOW_PRESETS[0].rate);
  const [buildCost, setBuildCost] = useState(WORKFLOW_PRESETS[0].buildCost);
  const [efficiency, setEfficiency] = useState(80);

  const base = BASES.find((b) => b.id === baseId) ?? BASES[0];
  const activeMods = MODULES.filter((m) => selectedMods.includes(m.id));
  const rawPrice = base.basePrice + activeMods.reduce((s, m) => s + m.price, 0);
  const finalMin = Math.round((rawPrice * (rush ? 1.2 : 1)) / 50) * 50;
  const finalMax = Math.round((finalMin * 1.25) / 50) * 50;
  const totalWeeks = Math.max(
    1,
    Math.round((base.baseWeeks + activeMods.reduce((s, m) => s + m.weeks, 0)) * (rush ? 0.75 : 1) * 10) / 10,
  );
  const stack = Array.from(new Set([...base.stack, ...activeMods.map((m) => m.stack).filter(Boolean) as string[]]));

  const toggleMod = (id: string) =>
    setSelectedMods((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const scopeBrief = [
    `Project Type: ${base.label}`,
    `Selected Modules: ${activeMods.length ? activeMods.map((m) => m.label).join(", ") : "Core scope only"}`,
    `Timeline Preference: ${rush ? "Accelerated / Priority" : "Standard"} (~${totalWeeks} weeks)`,
    `Estimated Fixed Range: $${finalMin.toLocaleString()} - $${finalMax.toLocaleString()}`,
    `Recommended Stack: ${stack.join(", ")}`,
  ].join("\n");

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Project Estimate: ${base.label} ($${finalMin.toLocaleString()}–$${finalMax.toLocaleString()})`,
  )}&body=${encodeURIComponent(`Hi Umer,\n\nI used your scope estimator on umerejaz.com. Here is what I am looking to build:\n\n${scopeBrief}\n\nLet's discuss exact scope and next steps.`)}`;

  // ROI math
  const weeklyHoursSaved = (hoursPerWeek * efficiency) / 100;
  const annualHoursSaved = Math.round(weeklyHoursSaved * 52);
  const annualGrossSavings = Math.round(annualHoursSaved * hourlyRate);
  const estAnnualApiCost = 240; // ~$20/mo typical LLM/hosting API footprint
  const annualNetSavings = Math.max(0, annualGrossSavings - estAnnualApiCost);
  const weeklyNetSavings = annualNetSavings / 52;
  const paybackWeeks = weeklyNetSavings > 0 ? Math.max(1, Math.round((buildCost / weeklyNetSavings) * 10) / 10) : 0;

  return (
    <div className="space-y-8">
      {/* Mode Switcher */}
      <div className="inline-flex flex-wrap gap-1 rounded-3xl border border-line bg-white p-1.5 shadow-xs sm:rounded-full">
        <button
          type="button"
          onClick={() => setMode("scope")}
          className={`rounded-full px-5 py-2 font-mono text-[0.78rem] font-semibold transition-colors ${
            mode === "scope" ? "bg-ink text-white" : "text-body hover:text-ink"
          }`}
        >
          1. Build Cost &amp; Scope Estimator
        </button>
        <button
          type="button"
          onClick={() => setMode("roi")}
          className={`rounded-full px-5 py-2 font-mono text-[0.78rem] font-semibold transition-colors ${
            mode === "roi" ? "bg-ink text-white" : "text-body hover:text-ink"
          }`}
        >
          2. AI Automation ROI Calculator
        </button>
      </div>

      {mode === "scope" ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          {/* Left: Interactive Configurator */}
          <div className="min-w-0 space-y-6 rounded-3xl border border-line bg-white p-5 sm:p-7">
            <div>
              <h2 className="text-xl font-semibold text-ink">Step 1: What are you building?</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {BASES.map((b) => {
                  const active = b.id === baseId;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBaseId(b.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-blue bg-[#f5f8ff] ring-2 ring-blue/20"
                          : "border-line bg-paper hover:border-blue/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-ink">{b.label}</span>
                        <span className="font-mono text-[0.75rem] font-semibold text-blue">from ${b.basePrice}</span>
                      </div>
                      <p className="mt-1.5 text-[0.84rem] leading-snug text-body">{b.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="text-xl font-semibold text-ink">Step 2: Toggle capabilities</h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {MODULES.map((m) => {
                  const on = selectedMods.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleMod(m.id)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                        on
                          ? "border-blue bg-blue/5 text-ink"
                          : "border-line bg-white text-body hover:border-blue/40"
                      }`}
                    >
                      <span className="text-[0.86rem] font-medium">{m.label}</span>
                      <span className={`shrink-0 font-mono text-[0.74rem] font-semibold ${on ? "text-blue" : "text-faint"}`}>
                        +${m.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <p className="font-semibold text-ink">Priority / Fast-Track Delivery</p>
                <p className="text-[0.84rem] text-body">Dedicated sprint to cut delivery time by ~25% (+20%).</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={rush}
                onClick={() => setRush((r) => !r)}
                className={`relative h-7 w-12 rounded-full transition-colors ${rush ? "bg-blue" : "bg-line"}`}
              >
                <span
                  className={`block size-5 translate-y-0 rounded-full bg-white shadow-sm transition-transform ${
                    rush ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right: Live Estimate Summary */}
          <div className="glass-card min-w-0 rounded-3xl p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="font-mono text-[0.74rem] uppercase tracking-[0.08em] text-blue">Estimated Fixed Scope</p>
            <p className="mt-2 font-sans text-4xl font-bold tracking-[-0.04em] text-ink tabular-nums sm:text-5xl">
              ${finalMin.toLocaleString()} – ${finalMax.toLocaleString()}
            </p>
            <p className="mt-2 font-mono text-[0.84rem] text-body">
              Est. delivery: <strong className="text-ink">{totalWeeks} {totalWeeks === 1 ? "week" : "weeks"}</strong> · 100% code ownership
            </p>

            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[0.74rem] text-faint">Recommended Stack</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[0.74rem] text-faint">Milestone Breakdown</p>
              <ol className="mt-2.5 space-y-2 font-mono text-[0.78rem] text-body">
                <li>1. Scope lock, wireframe &amp; architecture (Day 1–2)</li>
                <li>2. Core build, backend &amp; live staging preview</li>
                <li>3. QA on real mobile devices, SEO &amp; production launch</li>
              </ol>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <a href={mailtoHref} className="btn btn-blue w-full justify-center">
                SEND THIS SCOPE TO UMER
              </a>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(scopeBrief);
                  setCopiedBrief(true);
                  setTimeout(() => setCopiedBrief(false), 1800);
                }}
                className="btn btn-line w-full justify-center bg-white"
              >
                {copiedBrief ? "COPIED SCOPE BRIEF" : "COPY SCOPE BRIEF"}
              </button>
              <Link href="/pricing" className="mt-1 text-center font-mono text-[0.76rem] text-body hover:text-blue">
                Compare with fixed packages on /pricing →
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          {/* ROI Inputs */}
          <div className="min-w-0 space-y-6 rounded-3xl border border-line bg-white p-5 sm:p-7">
            <div>
              <h2 className="text-xl font-semibold text-ink">Pick a repetitive workflow</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {WORKFLOW_PRESETS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setPresetIdx(idx);
                      setHoursPerWeek(p.hours);
                      setHourlyRate(p.rate);
                      setBuildCost(p.buildCost);
                    }}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[0.74rem] font-semibold transition-colors ${
                      presetIdx === idx
                        ? "bg-ink text-white"
                        : "border border-line bg-paper text-body hover:border-blue hover:text-blue"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
              <p className="mt-3 rounded-xl bg-wash px-4 py-2.5 font-mono text-[0.76rem] text-body">
                Pipeline: {WORKFLOW_PRESETS[presetIdx].flow}
              </p>
            </div>

            <div className="space-y-5 border-t border-line pt-5">
              <div>
                <div className="mb-1.5 flex justify-between font-mono text-[0.8rem]">
                  <label htmlFor="roi-hours" className="text-body">Manual hours spent per week</label>
                  <span className="font-semibold text-ink tabular-nums">{hoursPerWeek} hrs / wk</span>
                </div>
                <input
                  id="roi-hours"
                  type="range"
                  min={2}
                  max={40}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-[#1463ff]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between font-mono text-[0.8rem]">
                  <label htmlFor="roi-rate" className="text-body">Blended team hourly cost (USD)</label>
                  <span className="font-semibold text-ink tabular-nums">${hourlyRate} / hr</span>
                </div>
                <input
                  id="roi-rate"
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full accent-[#1463ff]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between font-mono text-[0.8rem]">
                  <label htmlFor="roi-eff" className="text-body">Share of task automated</label>
                  <span className="font-semibold text-ink tabular-nums">{efficiency}%</span>
                </div>
                <input
                  id="roi-eff"
                  type="range"
                  min={40}
                  max={95}
                  step={5}
                  value={efficiency}
                  onChange={(e) => setEfficiency(Number(e.target.value))}
                  className="w-full accent-[#1463ff]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between font-mono text-[0.8rem]">
                  <label htmlFor="roi-build" className="text-body">Estimated one-time automation build</label>
                  <span className="font-semibold text-ink tabular-nums">${buildCost.toLocaleString()}</span>
                </div>
                <input
                  id="roi-build"
                  type="range"
                  min={500}
                  max={3500}
                  step={100}
                  value={buildCost}
                  onChange={(e) => setBuildCost(Number(e.target.value))}
                  className="w-full accent-[#1463ff]"
                />
              </div>
            </div>
          </div>

          {/* ROI Output */}
          <div className="glass-card min-w-0 rounded-3xl p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="font-mono text-[0.74rem] uppercase tracking-[0.08em] text-blue">Estimated Annual Impact</p>
            <p className="mt-2 font-sans text-5xl font-bold tracking-[-0.04em] text-[#15803d] tabular-nums">
              ${annualNetSavings.toLocaleString()}
              <span className="text-lg font-medium text-faint"> / yr</span>
            </p>
            <p className="mt-2 font-mono text-[0.82rem] text-body">
              After ~${estAnnualApiCost}/yr estimated LLM &amp; hosting API usage.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
              <div className="rounded-2xl bg-wash p-4">
                <p className="font-mono text-[0.72rem] text-faint">Hours Reclaimed</p>
                <p className="mt-1 font-sans text-2xl font-bold text-ink tabular-nums">{annualHoursSaved} hrs</p>
                <p className="font-mono text-[0.7rem] text-body">{weeklyHoursSaved.toFixed(1)} hrs / week</p>
              </div>
              <div className="rounded-2xl bg-[#fffbeb] p-4">
                <p className="font-mono text-[0.72rem] text-[#92400e]">Payback Period</p>
                <p className="mt-1 font-sans text-2xl font-bold text-ink tabular-nums">{paybackWeeks} wks</p>
                <p className="font-mono text-[0.7rem] text-[#92400e]">Then pure savings</p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  `AI Automation Inquiry (${WORKFLOW_PRESETS[presetIdx].name})`,
                )}&body=${encodeURIComponent(
                  `Hi Umer,\n\nI ran the AI Automation ROI calculator for "${WORKFLOW_PRESETS[presetIdx].name}" (${hoursPerWeek} hrs/week manual work, ~$${annualNetSavings.toLocaleString()}/yr savings, ${paybackWeeks}-week payback).\n\nCan we discuss automating this workflow?`,
                )}`}
                className="btn btn-blue w-full justify-center"
              >
                AUTOMATE THIS WORKFLOW
              </a>
              <Link href="/pricing" className="btn btn-line w-full justify-center bg-white">
                VIEW AI PACKAGES (FROM $800)
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
