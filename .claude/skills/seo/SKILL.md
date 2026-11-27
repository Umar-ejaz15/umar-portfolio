---
name: seo
description: Audit and fix SEO for this Next.js portfolio. Use when adding a page or project, changing titles or copy, before deploying, or when asked about search visibility, meta tags, sitemap, structured data or social share images.
---

# SEO for the Umer Ejaz portfolio

Everything SEO lives in a few places. Keep them in sync.

| What | Where |
|---|---|
| Site URL, default title/description, keywords, JSON-LD builders, `pageMeta()` | `src/lib/seo.tsx` |
| Root metadata, Person + WebSite JSON-LD | `src/app/layout.tsx` |
| Sitemap | `src/app/sitemap.ts` |
| robots.txt | `src/app/robots.ts` |
| Web manifest | `src/app/manifest.ts` |
| Social share image (site) | `src/app/opengraph-image.tsx` |
| Social share image (each project) | `src/app/work/[slug]/opengraph-image.tsx` |
| Project JSON-LD (CreativeWork + BreadcrumbList) | `projectJsonLd()` used in `src/app/work/[slug]/page.tsx` |

## When adding a page

1. Export metadata with the helper, never a hand-written object:
   ```ts
   export const metadata: Metadata = pageMeta({ title: "…", description: "…", path: "/route" });
   ```
   - Title: 30–60 characters, put the main keyword first. The template appends "| Umer Ejaz".
   - Description: 120–160 characters, plain sentence, says who/what/where.
2. Add the route to `src/app/sitemap.ts` with a sensible priority.
3. One `<h1>` per page. Headings in order (h1 → h2 → h3), no skipped levels.
4. Every `<Image>` has real `alt` text, or `alt=""` only when it is decorative.

## When adding a project

Adding it to `projects` in `src/data/site.ts` is enough: the page, metadata, OG image, sitemap entry and JSON-LD are generated from it. Check that `summary` reads well as a meta description (≤160 chars ideally).

## Before deploying

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (no trailing slash) in Vercel → Project → Environment Variables. Canonical URLs, sitemap and OG URLs all use it.
2. `npm run build` and check these exist in the output: `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/work/<slug>/opengraph-image`.
3. Validate structured data: paste a page URL into https://search.google.com/test/rich-results
4. Preview share cards: https://www.opengraph.xyz
5. Add the site to Google Search Console, verify the domain, submit `/sitemap.xml`.

## Audit checklist (run on request)

- [ ] Each page title unique and ≤ 60 chars; each description unique and ≤ 160 chars
- [ ] Canonical present on every page (`alternates.canonical`)
- [ ] No page blocked by robots; sitemap lists every public route and all projects
- [ ] Person JSON-LD has `sameAs` (LinkedIn, GitHub) and the right job title
- [ ] Images: `alt` set, sizes set, served via `next/image`
- [ ] Core Web Vitals: hero text renders without waiting for 3D; 3D canvases load client-side only (`dynamic(..., { ssr: false })`)
- [ ] Internal links: home → projects → case studies → contact; footer links to all pages
- [ ] Copy mentions location and stack naturally ("Next.js developer in Multan, Pakistan")

## Don't

- Don't stuff keywords into copy or alt text.
- Don't invent clients, metrics, ratings or reviews in JSON-LD. Only facts in `src/data/site.ts`.
- Don't add `noindex` to real pages.
