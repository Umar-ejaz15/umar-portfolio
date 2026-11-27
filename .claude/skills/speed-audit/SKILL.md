---
name: speed-audit
description: Audit and fix load speed for this portfolio (Next.js + React Three Fiber). Use when asked to make the site faster, when a page or 3D model loads slowly, after adding screenshots, 3D scenes or libraries, or before a deploy.
---

# Speed audit

The site is heavy by nature (WebGL scenes, many screenshots), so speed comes from
sending each page only what it shows, as small as it can be, and as late as it can be.

## Run the audit

```
npm run build          # prebuild regenerates public/tex first
npm run audit:speed    # exits 1 when a budget is broken
```

Budgets live at the top of `scripts/speed-audit.mjs`: one JS chunk ≤ 250 KB gz,
all JS ≤ 1100 KB gz, one texture ≤ 260 KB, no source image over 700 KB fetched as a plain URL.

To see what a page really downloads, serve the build (`npm start`) and record network
responses with Playwright while scrolling the page top to bottom. Sum JS and images,
and list anything over 300 KB.

## Rules this site follows

1. **3D textures use `tex()`.** `useScreens` in `src/components/three/parts.tsx` maps every
   screenshot to its WebP copy in `public/tex` (1280 px wide for desktop, 640 for phones,
   1024 for photos). New images: drop them in `public/projects/<slug>/` and run
   `npm run textures` (also runs before every build). Placeholders (`Still` in
   `Scenes.tsx`) use `tex()` too, with `loading="lazy"`.
2. **Every canvas is behind `WhenVisible`** (`src/components/Lazy.tsx`). It mounts one
   screen ahead (`rootMargin: 100% 0px`) and unmounts when far away, which frees the GPU and
   keeps under the browser's cap on live WebGL contexts.
3. **3D modules load with `next/dynamic` and `ssr: false`.** Never import `three`,
   `@react-three/*` or a scene file from a component that renders above the fold
   without WebGL, or three.js lands in the first page's bundle.
4. **No heavy engines for small effects.** Rapier (~800 KB gz) was replaced by about 60 lines
   of hand-written physics in `three/Keycaps.tsx`. Before adding a library, check its size
   with the audit, and ask whether a few lines would do.
5. **Photos and screenshots outside 3D go through `next/image`** with an honest `sizes`
   attribute. Only the first thing on screen gets `priority`.
6. **The loader waits for what the first screen needs, nothing more:** fonts, the hero
   dot cloud, the hero's first frame, and the code (not the images) for the home page's
   3D scenes. See `src/components/Loader.tsx`.
7. **Caching:** `next.config.ts` caches `/tex`, `/projects`, `/events` and `/resume` for a month
   with background refresh, and optimised images for a month.

## When a 3D model feels slow

1. Is it behind `WhenVisible`? If it pops in late, the margin may be too small for that spot.
2. What does it fetch? A texture over ~250 KB, an HDR environment (`preset=`), or a GLTF
   that is not Draco-compressed are the usual causes.
3. How many canvases are alive at once? More than ~6 on one screen means merging scenes.
4. Shader compile stalls on first frame: keep materials shared (see `clay()` in `parts.tsx`)
   instead of creating new ones per mesh.
