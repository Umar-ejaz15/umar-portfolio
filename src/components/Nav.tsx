"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const items = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/wins", label: "Wins" },
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Résumé" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isOn = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="font-mono text-[0.95rem] font-semibold" onClick={() => setOpen(false)}>
          Hi, I&apos;m Umer
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                aria-current={isOn(i.href) ? "page" : undefined}
                className={`navlink font-mono text-[0.85rem] hover:text-blue ${isOn(i.href) ? "text-blue" : "text-ink"}`}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-9 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-blue">
            <GitHubIcon />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-9 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-blue">
            <LinkedInIcon />
          </a>
          <button
            type="button"
            className="ml-1 grid size-9 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap grid gap-1 pb-4 lg:hidden">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} onClick={() => setOpen(false)} aria-current={isOn(i.href) ? "page" : undefined} className={`block rounded-md px-3 py-2.5 font-mono text-sm ${isOn(i.href) ? "bg-wash text-blue" : ""}`}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
