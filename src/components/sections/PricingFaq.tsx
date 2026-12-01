"use client";

import { useState } from "react";
import { pricingFaqs } from "@/data/site";

export default function PricingFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {pricingFaqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="p-6 md:p-8">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-lg font-semibold tracking-[-0.02em] text-ink md:text-xl">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`grid size-8 shrink-0 place-items-center rounded-full border font-mono text-sm transition-colors ${
                  isOpen
                    ? "border-blue bg-blue text-white"
                    : "border-line bg-wash text-ink"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="mt-4 max-w-2xl font-sans text-[0.95rem] leading-relaxed text-body">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
