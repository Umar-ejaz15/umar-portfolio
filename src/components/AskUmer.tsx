"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { use3D } from "./Scenes";
import { useBootPhase } from "@/lib/boot";
import { profile } from "@/data/site";
import { Logo } from "./Logo";
import type { RagSource } from "@/lib/rag";
import type { BotMood } from "./three/BotScene";

const BotScene = dynamic(() => import("./three/BotScene"), { ssr: false });

type Msg = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: RagSource[];
};

const WELCOME: Msg = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey! Ask me anything about Umer's work: websites, SaaS apps, mobile or desktop tools, business automations, or fixed pricing (/pricing).",
};

const QUICK_PROMPTS = [
  "Can you build automations for my business?",
  "What are your pricing packages?",
  "Tell me about VieroMind and Ask Datok",
  "How do I hire Umer?",
];

/** Turns /routes, emails, and https URLs in replies into real clickable links. */
function renderLinkedText(text: string, onNavigate: () => void) {
  const regex = /(https?:\/\/[^\s)]+|\/(?:pricing|services|contact|about|wins|archive|resume|legal|tools(?:\/[a-z0-9-]+)?|work(?:\/[a-z0-9-]+)?)|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,;!?]+$/, "");
      const trail = part.slice(clean.length);
      return (
        <span key={idx}>
          <a href={clean} target="_blank" rel="noreferrer" className="font-semibold text-blue underline underline-offset-2 hover:text-blue-dark">
            {clean.replace(/^https?:\/\/(www\.)?/, "")}
          </a>
          {trail}
        </span>
      );
    }
    if (/^\/(pricing|services|contact|about|wins|archive|resume|legal|tools|work)/.test(part)) {
      return (
        <Link key={idx} href={part} onClick={onNavigate} className="font-semibold text-blue underline underline-offset-2 hover:text-blue-dark">
          {part}
        </Link>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a key={idx} href={`mailto:${part}`} className="font-semibold text-blue underline underline-offset-2 hover:text-blue-dark">
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function AskUmer() {
  const phase = useBootPhase();
  const s3d = use3D();
  const reduce = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mood, setMood] = useState<BotMood>("idle");
  const [kick, setKick] = useState(0);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const id = setTimeout(() => inputRef.current?.focus(), 180);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(id);
    };
  }, [open]);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading, open]);

  if (phase !== "done") return null;

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);
    setMood("thinking");

    try {
      const res = await fetch("/api/ask-umer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string; sources?: RagSource[] };
      const replyText =
        data.reply ||
        data.error ||
        `Something went wrong. You can reach Umer directly at ${profile.email} or on LinkedIn.`;
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: replyText, sources: data.sources },
      ]);
      setMood("happy");
      setKick((k) => k + 1);
      setTimeout(() => setMood("idle"), 2600);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: `Could not reach the server right now. Check /pricing, browse /work, or email ${profile.email}.`,
        },
      ]);
      setMood("idle");
    } finally {
      setLoading(false);
    }
  }

  const resetChat = () => {
    setMessages([WELCOME]);
    setMood("idle");
    setKick((k) => k + 1);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6" style={{ perspective: "1400px" }}>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask Umer chat"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9, rotateX: 12, rotateY: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.92, rotateX: 10 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="glass-card mb-3 flex h-[min(35rem,78svh)] w-[min(24.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.75rem] border border-blue/20 shadow-[0_32px_80px_-24px_rgb(17_20_28/0.35)]"
          >
            {/* Header with live reactive 3D Clay Bot */}
            <div className="flex items-center justify-between gap-3 border-b border-line/80 bg-white/80 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border border-line/80 bg-wash">
                  {s3d.ready && s3d.webgl ? (
                    <BotScene mood={mood} kick={kick} onClick={() => setKick((k) => k + 1)} />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[#11141c]">
                      <Logo size={42} variant="badge" />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-[1.05rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                    Ask <span className="serif-accent text-[1.18em] text-blue">Umer</span>
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[0.7rem] text-body">
                    <span
                      className={`inline-block size-1.5 rounded-full ${
                        loading ? "animate-pulse bg-yellow" : "bg-[#28c26a]"
                      }`}
                    />
                    {loading ? "Searching portfolio…" : "Online now"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset chat"
                  aria-label="Reset conversation"
                  className="grid size-8 place-items-center rounded-full border border-line bg-white/80 text-body transition-colors hover:border-blue hover:text-blue"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Ask Umer chat"
                  className="grid size-8 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-blue"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 font-sans text-[0.88rem] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-md bg-blue text-white shadow-sm"
                        : "rounded-bl-md border border-line/80 bg-white/95 text-ink shadow-[0_6px_18px_-14px_rgb(17_20_28/0.25)]"
                    }`}
                  >
                    {m.role === "assistant" ? renderLinkedText(m.content, () => setOpen(false)) : m.content}
                  </div>
                  {m.role === "assistant" && m.sources && m.sources.length > 0 && (
                    <div className="mt-1.5 flex max-w-[90%] flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[0.64rem] text-faint">Sources:</span>
                      {m.sources.map((src) => (
                        <Link
                          key={src.route}
                          href={src.route}
                          onClick={() => setOpen(false)}
                          className="rounded-full border border-line bg-white/90 px-2.5 py-0.5 font-mono text-[0.66rem] text-body transition-colors hover:border-blue hover:text-blue"
                        >
                          {src.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void send(q)}
                      className="rounded-full border border-line bg-white/90 px-3 py-1.5 text-left font-mono text-[0.72rem] text-body transition-all hover:-translate-y-0.5 hover:border-blue hover:text-blue"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3">
                    <span className="size-1.5 animate-bounce rounded-full bg-blue [animation-delay:0ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-blue [animation-delay:140ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-blue [animation-delay:280ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
              className="border-t border-line/80 bg-white/85 p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, automations, pricing…"
                  maxLength={500}
                  disabled={loading}
                  aria-label="Ask Umer a question"
                  className="h-10 flex-1 rounded-xl border border-line bg-paper px-3.5 font-sans text-[0.88rem] text-ink placeholder:text-faint focus:border-blue focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue text-white shadow-sm transition-colors hover:bg-blue-dark disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                  </svg>
                </button>
              </div>
              <p className="mt-1.5 text-center font-mono text-[0.66rem] text-faint">
                Answers pulled from Umer&apos;s portfolio · ESC to close
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating 3D Bot Launcher */}
      <div className="flex justify-end">
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          aria-expanded={open}
          aria-label={open ? "Minimize Ask Umer chat" : "Open Ask Umer chat"}
          className="glass-bar group flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 shadow-[0_18px_42px_-16px_rgb(20_99_255/0.38)] transition-colors hover:border-blue/50"
        >
          <span className="relative grid size-12 place-items-center overflow-hidden rounded-full bg-wash ring-1 ring-line">
            {open ? (
              <span className="grid size-full place-items-center bg-ink text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </span>
            ) : s3d.ready && s3d.webgl ? (
              <BotScene mood="idle" kick={kick} />
            ) : (
              <span className="grid h-full w-full place-items-center bg-[#11141c]">
                <Logo size={36} variant="badge" />
              </span>
            )}
          </span>
          <span className="text-left">
            <span className="block font-sans text-[0.86rem] font-semibold leading-tight text-ink group-hover:text-blue">
              Ask <span className="serif-accent text-[1.15em] text-blue">Umer</span>
            </span>
            <span className="flex items-center gap-1 font-mono text-[0.68rem] text-body">
              <span className="inline-block size-1.5 rounded-full bg-[#28c26a]" aria-hidden="true" />
              {open ? "Close chat" : "Ask anything"}
            </span>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
