"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile, resumeUrl } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Logo } from "./Logo";
import { SpringDock, type DockItemData } from "./motion/SpringDock";
import { use3D } from "./Scenes";
import { pageFlip } from "@/lib/flip";
import type { NavSceneKey } from "./three/NavScene";

const NavScene = dynamic(() => import("./three/NavScene"), { ssr: false });

type NavItem = {
  num: string;
  href: string;
  label: string;
  hint: string;
  scene: NavSceneKey;
};

const navItems: NavItem[] = [
  { num: "01", href: "/", label: "Home", hint: "3D story & interactive overview", scene: "home" },
  { num: "02", href: "/work", label: "Projects", hint: "26 shipped case studies", scene: "work" },
  { num: "03", href: "/services", label: "Services", hint: "Web, SaaS, AI & audits", scene: "services" },
  { num: "04", href: "/tools", label: "Free Tools", hint: "Live SEO, GEO, OG & MVP playground", scene: "tools" },
  { num: "05", href: "/pricing", label: "Pricing", hint: "Fixed packages & retainers", scene: "pricing" },
  { num: "06", href: "/wins", label: "Wins", hint: "3x first places with GLUCO-AGRI", scene: "wins" },
  { num: "07", href: "/about", label: "About", hint: "Roles, story & background", scene: "about" },
  { num: "08", href: "/archive", label: "Archive", hint: "20+ experiments & repos", scene: "archive" },
  { num: "09", href: "/contact", label: "Contact", hint: "Start a project or audit", scene: "contact" },
  { num: "10", href: "/resume", label: "Résumé", hint: "ATS-ready CV & download", scene: "resume" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState<NavItem>(navItems[0]);
  const [kick, setKick] = useState(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const s3d = use3D();

  const isOn = useCallback(
    (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/")),
    [path],
  );

  // Sync preview model with the active route whenever route changes
  useEffect(() => {
    const current = navItems.find((item) => isOn(item.href)) ?? navItems[0];
    setHovered(current);
    setOpen(false);
    setPinned(false);
  }, [path, isOn]);

  // Escape key & scroll lock while full-page 3D menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPinned(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    if (pinned) return;
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setOpen(false);
    }, 220);
  };

  const handleTriggerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    setOpen(true);
  };

  const handleTriggerClick = () => {
    cancelClose();
    setOpen((prev) => {
      const next = !prev;
      setPinned(next);
      return next;
    });
  };

  const closeAll = () => {
    cancelClose();
    setOpen(false);
    setPinned(false);
  };

  const navigateWithFlip = (item: { href: string; num: string; label: string }) => {
    if (!isOn(item.href)) {
      pageFlip.trigger(item.num, item.label);
    }
    closeAll();
  };

  const dockItems: DockItemData[] = [
    {
      label: "GitHub",
      href: profile.links.github,
      external: true,
      icon: <GitHubIcon size={18} />,
    },
    {
      label: "LinkedIn",
      href: profile.links.linkedin,
      external: true,
      icon: <LinkedInIcon size={18} />,
    },
    {
      label: "Email Me",
      href: `mailto:${profile.email}`,
      external: true,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      label: "Pricing",
      href: "/pricing",
      onClick: closeAll,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 4a2.5 2.5 0 0 1-5 0M12 6v12" />
        </svg>
      ),
    },
    {
      label: "Résumé PDF",
      href: resumeUrl,
      external: true,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h5" />
        </svg>
      ),
    },
    {
      label: "Legal",
      href: "/legal",
      onClick: closeAll,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Clean floating Liquid Glass top bar — zero tab clutter */}
      <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <nav
          className="glass-bar pointer-events-auto mx-auto flex h-14 max-w-[80rem] items-center justify-between rounded-full px-3.5 sm:px-5"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            onClick={closeAll}
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-colors hover:text-blue"
          >
            <Logo
              size={34}
              className="shrink-0 shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
            />
            <span className="font-sans text-[0.95rem] font-semibold tracking-[-0.02em]">
              Umer Ejaz
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-wash px-2.5 py-0.5 font-mono text-[0.7rem] text-body sm:inline-flex">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c26a] opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#28c26a]" />
              </span>
              Open to work
            </span>
          </Link>

          {/* Crawlable & screen-reader accessible primary links in <header> HTML for SEO sitelinks */}
          <ul className="sr-only">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false}>{item.label}</Link>
              </li>
            ))}
          </ul>

          {/* Right side: Quick Work & Pricing CTAs + Hover/Click 3D Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/work"
              onClick={() => navigateWithFlip({ href: "/work", num: "02", label: "Projects" })}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 font-mono text-[0.75rem] font-semibold transition-all sm:h-10 sm:px-4 sm:text-[0.78rem] ${
                isOn("/work")
                  ? "bg-blue text-white shadow-sm"
                  : "border border-blue/30 bg-blue/10 text-blue hover:bg-blue hover:text-white"
              }`}
            >
              <span className="sm:hidden">Work</span>
              <span className="hidden sm:inline">View My Work</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/tools"
              onClick={() => navigateWithFlip({ href: "/tools", num: "04", label: "Free Tools" })}
              className={`hidden h-10 items-center gap-1.5 rounded-full px-3.5 font-mono text-[0.78rem] font-semibold transition-colors sm:inline-flex ${
                isOn("/tools")
                  ? "bg-blue text-white"
                  : "text-ink hover:bg-wash hover:text-blue"
              }`}
            >
              <span className="size-1.5 rounded-full bg-yellow ring-2 ring-ink/15" aria-hidden="true" />
              Free Tools
            </Link>

            <Link
              href="/pricing"
              onClick={() => navigateWithFlip({ href: "/pricing", num: "05", label: "Pricing" })}
              className={`hidden h-10 items-center rounded-full px-3.5 font-mono text-[0.78rem] font-semibold transition-colors md:inline-flex ${
                isOn("/pricing")
                  ? "bg-blue text-white"
                  : "text-ink hover:bg-wash hover:text-blue"
              }`}
            >
              Pricing
            </Link>

            <button
              type="button"
              onPointerEnter={handleTriggerEnter}
              onPointerLeave={scheduleClose}
              onClick={handleTriggerClick}
              aria-expanded={open}
              aria-controls="fullpage-3d-nav"
              aria-label={open ? "Close navigation menu" : "Open 3D navigation menu"}
              className="group relative inline-flex h-10 items-center gap-2.5 rounded-full bg-ink pl-3.5 pr-2 text-white shadow-[0_10px_24px_-12px_rgb(14_15_20/0.6)] transition-all duration-300 hover:bg-blue hover:shadow-[0_14px_30px_-10px_rgb(20_99_255/0.65)]"
            >
              <span className="font-mono text-[0.75rem] font-semibold tracking-[0.06em]">
                {open ? "CLOSE" : "MENU"}
              </span>
              {/* Isometric 3D cube icon that rotates smoothly on hover */}
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-full bg-white/15 transition-transform duration-500 [transform-style:preserve-3d] group-hover:rotate-[90deg] group-hover:scale-105"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <>
                      <path d="M12 2 20 6.5v11L12 22 4 17.5v-11L12 2Z" />
                      <path d="M12 22V12M20 6.5 12 12 4 6.5" />
                    </>
                  )}
                </svg>
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Page 3D Interactive Liquid Glass Navbar Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="fullpage-3d-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Full-page 3D navigation"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(4% at 92% 3.5%)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "circle(150% at 92% 3.5%)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(3% at 92% 3.5%)" }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="glass-overlay dots fixed inset-0 z-50 flex flex-col overflow-y-auto"
          >
            {/* Top bar inside overlay */}
            <div className="relative z-10 mx-auto flex w-full max-w-[80rem] items-center justify-between px-6 pt-5 sm:px-8">
              <Link
                href="/"
                onClick={closeAll}
                className="flex items-center gap-2.5 font-sans text-[0.95rem] font-semibold"
              >
                <Logo size={34} className="shrink-0 shadow-sm" />
                <span>Umer Ejaz</span>
                <span className="hidden font-mono text-[0.75rem] font-normal text-faint sm:inline">
                  / 3D Navigation
                </span>
              </Link>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[0.72rem] text-faint md:inline">
                  Press ESC to close
                </span>
                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close full-page navigation"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 font-mono text-[0.75rem] font-semibold tracking-[0.06em] text-white transition-colors hover:bg-blue"
                >
                  CLOSE
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Center 2-column grid: Editorial numbered links + Live interactive 3D clay stage */}
            <div className="relative z-10 mx-auto grid w-full max-w-[80rem] flex-1 items-center gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
              <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1 lg:gap-1.5">
                {navItems.map((item, idx) => {
                  const active = isOn(item.href);
                  const isPreviewed = hovered.href === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, x: -22 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.42, delay: 0.04 * idx, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => navigateWithFlip(item)}
                        onMouseEnter={() => setHovered(item)}
                        onFocus={() => setHovered(item)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-baseline justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-200 ${
                          isPreviewed
                            ? "bg-white/85 shadow-[0_12px_30px_-20px_rgb(20_99_255/0.35)] ring-1 ring-blue/20"
                            : "hover:bg-white/60"
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`serif-accent text-xl sm:text-2xl ${
                              active || isPreviewed ? "text-blue" : "text-faint"
                            }`}
                          >
                            {item.num}
                          </span>
                          <span
                            className={`text-[clamp(1.45rem,2.9vw,2.45rem)] font-semibold leading-none tracking-[-0.035em] transition-transform duration-200 group-hover:translate-x-1.5 ${
                              active ? "text-blue" : "text-ink group-hover:text-blue"
                            }`}
                          >
                            {item.label}
                          </span>
                          {active && (
                            <span
                              className="inline-block size-2 rounded-full bg-yellow ring-2 ring-ink/15"
                              aria-label="Current page"
                            />
                          )}
                        </span>
                        <span className="hidden font-mono text-[0.76rem] text-body md:inline">
                          {item.hint}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Live 3D Stage Card (updates live as you hover links) */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card hidden h-[min(32rem,62vh)] flex-col justify-between overflow-hidden rounded-[2rem] p-6 lg:flex"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-wash px-3 py-1 font-mono text-[0.74rem] text-body">
                    <span className="serif-accent text-base text-blue">{hovered.num}</span>
                    {hovered.label}
                  </span>
                  <span className="font-mono text-[0.72rem] text-faint">
                    Click 3D object to animate
                  </span>
                </div>

                <div className="relative min-h-0 flex-1">
                  {s3d.ready && s3d.webgl ? (
                    <NavScene
                      active={hovered.scene}
                      kick={kick}
                      onClick={() => setKick((k) => k + 1)}
                    />
                  ) : (
                    <div className="grid h-full place-items-center font-mono text-sm text-faint">
                      {hovered.label}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-line/80 pt-4">
                  <p className="font-sans text-sm text-body">{hovered.hint}</p>
                  <Link
                    href={hovered.href}
                    onClick={() => navigateWithFlip(hovered)}
                    className="mlink shrink-0 text-[0.82rem]"
                  >
                    Open {hovered.label} →
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Bottom bar: Motion Primitives Spring Dock + availability */}
            <div className="relative z-10 mx-auto flex w-full max-w-[80rem] flex-wrap items-center justify-between gap-4 px-6 pb-6 pt-2 sm:px-8">
              <div className="font-mono text-[0.78rem] text-body">
                <p className="font-semibold text-ink">{profile.location}</p>
                <p className="text-faint">{profile.email}</p>
              </div>
              <SpringDock items={dockItems} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
