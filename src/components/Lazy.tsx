"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mounts its children only while they are on screen or close to it.
 * Off-screen 3D canvases are released, which keeps the GPU light and
 * stays under the browser's limit on live WebGL contexts.
 */
export function WhenVisible({ children, className = "h-full w-full", margin = "100% 0px" }: { children: React.ReactNode; className?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {on && children}
    </div>
  );
}
