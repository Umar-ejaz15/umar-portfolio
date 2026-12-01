/**
 * Haikei-inspired layered organic SVG waves + soft chromatic refraction blobs.
 * Placed behind Liquid Glass cards and heroes so frosted surfaces bend real colour.
 */
export function WaveBackdrop({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "pricing" | "nav";
  className?: string;
}) {
  const id = `wave-${variant}`;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Ambient refraction orbs that light up Liquid Glass surfaces */}
      <div
        className="absolute -right-24 -top-20 h-[26rem] w-[26rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            variant === "pricing"
              ? "radial-gradient(circle, rgba(255,214,10,0.38) 0%, rgba(20,99,255,0.2) 55%, transparent 72%)"
              : "radial-gradient(circle, rgba(20,99,255,0.28) 0%, rgba(139,108,255,0.22) 52%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-24 -left-20 h-[24rem] w-[24rem] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            variant === "nav"
              ? "radial-gradient(circle, rgba(255,122,182,0.3) 0%, rgba(139,108,255,0.22) 55%, transparent 72%)"
              : "radial-gradient(circle, rgba(139,108,255,0.24) 0%, rgba(255,122,182,0.18) 55%, transparent 72%)",
        }}
      />

      {/* Organic Haikei-style layered SVG ribbon waves */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[56%] w-full opacity-70"
      >
        <defs>
          <linearGradient id={`${id}-g1`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1463ff" stopOpacity="0.09" />
            <stop offset="50%" stopColor="#8b6cff" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#ff7ab6" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`${id}-g2`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffd60a" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#1463ff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#8b6cff" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path
          d="M0 245C190 175 340 160 540 218C740 276 920 310 1125 232C1265 178 1365 172 1440 198V420H0V245Z"
          fill={`url(#${id}-g1)`}
        />
        <path
          d="M0 300C220 248 410 328 660 282C910 236 1110 195 1440 274V420H0V300Z"
          fill={`url(#${id}-g2)`}
        />
        <path
          d="M0 245C190 175 340 160 540 218C740 276 920 310 1125 232C1265 178 1365 172 1440 198"
          stroke="#1463ff"
          strokeOpacity="0.15"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
