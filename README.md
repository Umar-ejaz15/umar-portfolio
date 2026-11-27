# Umer Ejaz — portfolio

Multi-page portfolio built with Next.js 16, TypeScript, Tailwind CSS v4 and React Three Fiber.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | What's there |
|---|---|
| `/` | Hero with 3D laptop scene, about, recent projects, wins, contact band |
| `/work` | All projects with filters, 3D laptop + phone header |
| `/work/[slug]` | Case study: 3D laptop, overview, features, stack, device mockup, screenshot gallery (desktop + phone) with a viewer |
| `/wins` | 3D trophy, timeline of competitions with photos |
| `/about` | Bio, experience, skills |
| `/archive` | Earlier projects and everything else from GitHub/Vercel |
| `/contact` | Services, contact links, the debugging duck |
| `/resume` | One-page résumé preview and PDF download |
| `/services` | Five services, each linked to a live project |
| `/now` | What I'm working on right now |
| `/uses` | Tools and stack, with throwable keycaps |
| `/colophon` | How this site was built |

## Folder structure

```
public/
  projects/<slug>/       one folder per project
    cover.jpg            first screen of the live site, 2400px wide (captured at 2x)
    desktop-2..4.jpg     more sections of the live site, 2400px wide
    mobile-1..2.jpg      the site on a phone, 1170px wide (captured at 3x)
    mockup.png           rendered laptop + phone mockup, 2400x1520 transparent PNG
  events/                competition and event photos
src/
  app/                   pages (one folder per route)
  components/            Nav, Gallery, WorkGrid, Bits (shared sections), Icons
  components/three/      3D: parts.tsx (laptop, phone, mug, studio light), scenes
  data/site.ts           ALL text content: profile, projects, wins, experience, skills, archive
  data/gallery.ts        list of images in each project folder
research/                notes and raw captures from building the site
.claude/skills/impeccable  the Impeccable design skill (use with Claude Code: /impeccable)
PRODUCT.md, DESIGN.md    context files the Impeccable skill reads
```

## Animation

- **Lenis** smooth scrolling (the engine Locomotive Scroll v5 is built on), synced to **GSAP ScrollTrigger**: `src/components/motion/SmoothScroll.tsx`
- **GSAP**: pinned horizontal project scroller, parallax images (`sections/HorizontalWork.tsx`, `motion/Fx.tsx`)
- **Motion (Framer Motion)**: word-by-word headline reveals, staggered lists, count-ups, magnetic buttons, card tilt, filter pill, page transitions (`motion/Reveal.tsx`, `app/template.tsx`)
- Scroll progress bar, typing terminal, text scramble, tech marquee (`motion/Fx.tsx`)
- Everything turns off when the visitor has "reduce motion" enabled.

## 3D

- Hero desk scene, laptop and phone mockups, trophy (`components/three/`)
- Rubber debugging duck: click for advice (`three/Toys.tsx`, used on Home, About, Contact)
- Physics keycaps with your skills, built with Rapier (About page). Click a key to throw it.
- A bug you can fix on the 404 page
- Rocket (Services, every project page), coffee with steam (Projects, Now), paper plane (Contact), floppy disk (Archive, Colophon): click each one
- Hover models: hover the main buttons with a mouse and a tiny rocket, plane, floppy or cup pops up (`components/Toys2.tsx`, `HoverToy`)

## Résumé

The PDF is built from `resume/resume.html`. After editing it:

```bash
npm i -D playwright && npx playwright install chromium
npm run resume        # writes public/resume/Umer-Ejaz-Resume.pdf and checks it is one page
```

Then refresh the preview image `public/resume/preview.png` (screenshot of the PDF).

## Adding a project

1. Make `public/projects/<slug>/` and add `cover.jpg` (1440×900 screenshot works best) plus any extra shots.
2. Add the project to `projects` in `src/data/site.ts`.
3. Add its extra images to `src/data/gallery.ts`.

## SEO

- Set `NEXT_PUBLIC_SITE_URL` to your real domain in Vercel (Settings → Environment Variables), e.g. `https://umerejaz.dev`. Canonical URLs, the sitemap and share images all use it.
- Built in: per-page titles/descriptions/canonicals (`src/lib/seo.tsx`), `/sitemap.xml`, `/robots.txt`, web manifest, Person + WebSite + project JSON-LD, and generated share images for the site and every project.
- After deploying, add the site to Google Search Console and submit `/sitemap.xml`.
- Project skill: `.claude/skills/seo/SKILL.md` (checklist for new pages and audits).

## Deploy

Push to GitHub and import the repo on Vercel. No environment variables needed.

## First-load screen

`src/components/Loader.tsx` covers the page on a full load. A dot robot (`three/LoaderScene.tsx`) builds up as the fonts, the hero portrait's dot cloud, the hero canvas and the code for the home page's 3D scenes load. At 100% the robot flies to `#hero-portrait` and lands on the exact pixels the hero canvas draws (same camera, pixel ratio and dot cloud from `three/cloud.ts`), then the hero takes over. The shared phase (`loading`, `morph`, `done`) lives in `src/lib/boot.ts`. Pages without the portrait get a burst exit instead. Without WebGL or with reduced motion it is a short fade, and a 14 s cap means nobody is stuck behind a slow asset.

## Performance

- **3D textures** come from light WebP copies in `public/tex` (23 MB of screenshots become 4.6 MB). `npm run textures` makes them, and it also runs before every build.
- **Every 3D canvas** mounts one screen before it scrolls into view and is released when far away (`components/Lazy.tsx`).
- **No physics engine:** the keycaps use a few lines of hand-written physics instead of Rapier, which saved about 800 KB of compressed JavaScript on About and every project page.
- **Caching:** images and textures in `public/` are cached for a day and refreshed in the background (`next.config.ts`).
- **Budgets:** `npm run build && npm run audit:speed` checks chunk sizes, textures and raw image use, and fails when a budget breaks. The project skill `.claude/skills/speed-audit` explains the rules.
