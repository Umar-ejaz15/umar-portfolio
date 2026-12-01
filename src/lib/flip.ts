/**
 * Tiny client event bus for triggering the 3D Page-Flip transition when switching
 * routes from the 3D Navbar (or anywhere else).
 */
export type FlipPayload = {
  id: number;
  num: string;
  label: string;
};

type Listener = (p: FlipPayload) => void;

const listeners = new Set<Listener>();
let seq = 0;
let lastFlipAt = 0;

export const pageFlip = {
  trigger(num: string, label: string) {
    lastFlipAt = Date.now();
    const payload: FlipPayload = { id: ++seq, num, label };
    listeners.forEach((fn) => fn(payload));
  },
  wasRecent(ms = 1200) {
    return Date.now() - lastFlipAt < ms;
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};
