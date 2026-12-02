import type { SVGProps } from "react";

type LogoProps = Omit<SVGProps<SVGSVGElement>, "width" | "height"> & {
  size?: number;
  /** "badge" includes the #11141c rounded-square ground; "mark" renders only the UE glyph. */
  variant?: "badge" | "mark";
  label?: string;
};

/**
 * Umer Ejaz brand monogram ("UE").
 * Matches globals.css tokens: #11141c ink, #ffffff glyph, #1463ff cobalt bar, #ffd60a accent dot.
 */
export function Logo({
  size = 32,
  variant = "badge",
  label,
  className = "",
  ...rest
}: LogoProps) {
  const isBadge = variant === "badge";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      {isBadge && <rect width="64" height="64" rx="16" fill="#11141c" />}
      <path
        fill={isBadge ? "#ffffff" : "currentColor"}
        d="M12 15h6v23a5 5 0 0 0 10 0V15h20v6H34v17a11 11 0 0 1-22 0V15Z"
      />
      <path
        fill={isBadge ? "#ffffff" : "currentColor"}
        d="M35.2 43H48v6H30.3a13.2 13.2 0 0 0 4.9-6Z"
      />
      <rect x="28" y="29" width="18" height="6" fill="#1463ff" />
      <circle cx="52.5" cy="13.5" r="3.4" fill="#ffd60a" />
    </svg>
  );
}
