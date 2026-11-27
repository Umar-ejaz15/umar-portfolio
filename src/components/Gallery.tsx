"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Item = { src: string; kind: "desktop" | "mobile" | "mockup"; alt: string };

/** Project screenshots with a keyboard-friendly viewer. */
export default function Gallery({ items, host }: { items: Item[]; host: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const desktop = items.map((it, i) => ({ ...it, i })).filter((x) => x.kind === "desktop");
  const mobile = items.map((it, i) => ({ ...it, i })).filter((x) => x.kind === "mobile");

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => {
    dialog.current?.close();
    setOpen(null);
  }, []);
  const step = useCallback((d: number) => setOpen((n) => (n === null ? n : (n + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      {desktop.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2">
          {desktop.map((d, k) => (
            <li key={d.src} className={k === 0 && desktop.length % 2 === 1 ? "md:col-span-2" : ""}>
              <button type="button" onClick={() => show(d.i)} className="group block w-full text-left" aria-label={`Enlarge: ${d.alt}`}>
                <div className="win transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                  <div className="win-bar"><i /><i /><i /><span className="ml-2 truncate">{host}</span></div>
                  <Image quality={90} src={d.src} alt={d.alt} width={2400} height={1500} sizes="(min-width: 768px) 34rem, 100vw" className="block h-auto w-full" />
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {mobile.length > 0 && (
        <div className="mt-14 rounded-3xl bg-wash px-6 py-12 md:px-12">
          <h3 className="text-xl">On a phone</h3>
          <ul className="mt-8 flex flex-wrap justify-center gap-8 md:gap-14">
            {mobile.map((m) => (
              <li key={m.src}>
                <button type="button" onClick={() => show(m.i)} className="group block" aria-label={`Enlarge: ${m.alt}`}>
                  <div className="w-[min(15rem,70vw)] rounded-[2.2rem] border-[7px] border-ink bg-ink shadow-[0_30px_50px_-25px_rgb(14_15_20/0.55)] transition-transform duration-500 group-hover:-translate-y-1">
                    <Image quality={90} src={m.src} alt={m.alt} width={1170} height={2532} sizes="15rem" className="block h-auto w-full rounded-[1.7rem]" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto max-h-[92vh] max-w-[94vw] bg-transparent p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        {open !== null && (
          <figure className="relative">
            <Image quality={90}
              src={items[open].src}
              alt={items[open].alt}
              width={items[open].kind === "mobile" ? 1170 : 2400}
              height={items[open].kind === "mobile" ? 2532 : 1500}
              sizes="94vw"
              className="block max-h-[84vh] w-auto rounded-xl"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[0.8rem] text-white">
              <span>
                {open + 1} / {items.length}
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="rounded-md bg-white/15 px-3 py-1.5 hover:bg-white/25">Previous</button>
                <button type="button" onClick={() => step(1)} className="rounded-md bg-white/15 px-3 py-1.5 hover:bg-white/25">Next</button>
                <button type="button" onClick={close} className="rounded-md bg-white px-3 py-1.5 text-ink">Close</button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
