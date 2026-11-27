"use client";

import { useBootPhase } from "@/lib/boot";

/**
 * Holds its children back while the loader is up, then mounts them fresh
 * so their entrance animations play as the robot lands, not behind the loader.
 */
export default function BootGate({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const phase = useBootPhase();
  const on = phase !== "loading";
  return (
    <div key={on ? "on" : "off"} className={`${className} ${on ? "" : "invisible"}`}>
      {children}
    </div>
  );
}
