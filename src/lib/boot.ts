"use client";

import { useSyncExternalStore } from "react";

/**
 * First-load choreography shared by the loader and the page.
 * loading: the loader covers the page while assets load.
 * morph:   the loader's robot flies into the hero portrait; the page shows through.
 * done:    the loader is gone and the real hero takes over.
 */
export type BootPhase = "loading" | "morph" | "done";

let phase: BootPhase = "loading";
let heroReady = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const boot = {
  phase: () => phase,
  set(p: BootPhase) {
    if (phase === p || phase === "done") return;
    phase = p;
    emit();
  },
  heroReady: () => heroReady,
  markHeroReady() {
    if (heroReady) return;
    heroReady = true;
    emit();
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export function useBootPhase(): BootPhase {
  return useSyncExternalStore(boot.subscribe, boot.phase, () => "loading");
}
