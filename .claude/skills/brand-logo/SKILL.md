---
name: brand-logo
description: Design, generate, and integrate a clean, anti-AI-slop geometric brand logo across the Umer Ejaz Next.js portfolio (nav, hero, footer, loader, favicons, PWA manifest, Open Graph share cards, and JSON-LD SEO).
---

# Brand & Logo System — Umer Ejaz Portfolio

Use this skill when creating, refining, or auditing brand marks, favicons, app icons, and Open Graph branding for this portfolio.

## Theme & Color Tokens (from `src/app/globals.css`)

Never introduce off-palette colors into the logo or favicons.

| Role | Token | Hex | Logo Usage |
|---|---|---|---|
| Deep Ink | `--color-ink` | `#11141c` | Primary mark badge ground (light surfaces) / primary strokes (monochrome) |
| Paper White | `#ffffff` / `--color-paper` | `#ffffff` / `#f9fafd` | Monogram strokes on ink badge |
| Cobalt Blue | `--color-blue` | `#1463ff` | Single primary brand accent stroke or bar |
| Highlighter Yellow | `--color-yellow` | `#ffd60a` | Optional tiny precision terminal/dot accent (never dominant) |

## Anti-AI-Slop Rules

1. **Flat solid geometry only.** No gradients, no neon glows, no 3D chrome bevels, no drop shadows baked into the mark.
2. **No developer clichés.** Avoid generic `< />` angle brackets, circuit-board traces, glowing brains, or clipart laptops.
3. **Strict grid construction.** Every path aligns to an integer geometric grid (`viewBox="0 0 64 64"`) with consistent stroke weight and optical balance.
4. **Legible at 16×16 px.** The favicon must remain unmistakably recognizable as a browser tab icon without thin hairlines or micro-details.
5. **Dual-surface ready.** Provide `variant="badge"` (ink squircle container for light UI & favicons), `variant="mark"` (containerless glyph), and `variant="mono"` (`currentColor` for dark/tinted UI).
6. **Vector-first production.** Use AI image generation for visual ideation and composition exploration, then author the shipping logo as a hand-tuned, precision SVG and rasterize crisp PNGs (`180`, `192`, `512`) and `favicon.ico` from that single SVG source of truth.

## Integration Checklist (All Surfaces)

| Surface | File(s) | Requirement |
|---|---|---|
| Shared React component | `src/components/Logo.tsx` | Single `<Logo />` + `<LogoLockup />` component used everywhere |
| Floating Nav + 3D Overlay | `src/components/Nav.tsx` | Replaces plain `UE` circle in top bar and full-screen menu |
| Home Hero badge | `src/app/page.tsx` | Replaces generic `< >` icon in hero pill |
| Boot Loader | `src/components/Loader.tsx` | Replaces generic `< >` icon in boot indicator |
| Footer lockup | `src/components/Footer.tsx` | Brand lockup above headline + subtle mark in copyright bar |
| AI Chat fallback | `src/components/AskUmer.tsx` | Replaces plain `UE` fallback badge when WebGL is unavailable |
| Browser tab & Apple icon | `public/icon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `src/app/layout.tsx` | SVG + ICO + 180×180 Apple Touch Icon |
| PWA Web Manifest | `public/icon-192.png`, `public/icon-512.png`, `src/app/manifest.ts` | Any-size SVG + 192 & 512 maskable/any PNG icons |
| SEO & Structured Data | `public/logo.svg`, `public/logo-512.png`, `src/lib/seo.tsx` | `logo` (`ImageObject`) on `ProfessionalService` & `Organization`/publisher in JSON-LD |
| Open Graph Share Cards | `src/lib/og.tsx`, `src/app/opengraph-image.tsx`, `src/app/work/[slug]/opengraph-image.tsx` | Crisp brand mark badge embedded in every OG card |
