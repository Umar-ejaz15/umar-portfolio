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

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain (no trailing slash) in Vercel → Project → Environment Variables, e.g. `https://www.umerejaz.com`. Canonical URLs, sitemap, JSON-LD, and OG URLs all use it.
2. Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables to verify your property automatically in Google Search Console (and optionally `NEXT_PUBLIC_BING_SITE_VERIFICATION` for Bing Webmaster Tools).
3. `npm run build` (or `npx next build --webpack` on Windows) and verify: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image`, `/tools`, and `/work/<slug>/opengraph-image`.
4. Validate structured data in Google Rich Results Test (`https://search.google.com/test/rich-results`) on `/`, `/pricing`, `/contact`, `/tools/seo-geo-checker`, and a `/work/[slug]` page.
5. In Google Search Console:
   - Submit `https://www.umerejaz.com/sitemap.xml` under **Indexing → Sitemaps**.
   - Use **URL Inspection** to test live rendering and request indexing on `/`, `/work`, `/pricing`, `/services`, `/tools`, and all 4 `/tools/*` routes.
   - Monitor **Page Indexing**, **Performance**, **Core Web Vitals**, and **Rich Results (FAQ / Breadcrumbs / Software / Profile)** reports weekly.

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
## Audit (run before every deploy)

```
npm run build && npm start          # in one terminal
npm run audit:seo                   # in another; scores out of 100 with a fix plan
```

`scripts/seo-audit.mjs` crawls every page in the sitemap and checks, by area:

- **Technical:** robots.txt, sitemap with lastmod, real 404s, `lang`, canonical URLs, no stray noindex.
- **Content (E-E-A-T):** one `<h1>`, titles 25–65 characters, descriptions 70–155, no duplicates, share tags, thin pages.
- **Structured data:** valid JSON-LD; Person on home, ProfilePage on About, OfferCatalog of Services, ItemList on Projects and Archive, CreativeWork on each project, BreadcrumbList everywhere.
- **AI search (GEO):** `/llms.txt` and `/llms-full.txt` exist (built from `src/data/site.ts` by `src/lib/llms.ts`), and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others) are allowed by name in `src/app/robots.ts`.
- **Images and links:** alt text, width and height, broken internal links.

## Rules

- Project search titles live in `PROJECT_TITLES` in `src/lib/seo.tsx`; keep each at 47 characters or fewer, since " | Umer Ejaz" is added.
- Descriptions come from `metaDescription()`, which keeps whole sentences under 155 characters.
- Every page has its own share card (`opengraph-image.tsx`, built with `ogCard()` from `src/lib/og.tsx`).
- New page? Add it to `src/app/sitemap.ts`, give it `pageMeta()`, a `breadcrumbJsonLd()` and an `opengraph-image.tsx`.
- Never invent facts for content: thin pages get real detail from Umer, not filler.
