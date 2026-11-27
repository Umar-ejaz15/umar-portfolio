import type { Metadata } from "next";
import { profile, projects, wins } from "@/data/site";

/** Set NEXT_PUBLIC_SITE_URL to the real domain when you deploy (no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://umerejaz.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Umer Ejaz";
export const DEFAULT_TITLE = "Umer Ejaz | Next.js & MERN Developer in Pakistan";
export const DEFAULT_DESCRIPTION =
  "Umer Ejaz is a Next.js and MERN stack developer in Multan, Pakistan who builds fast, SEO-ready websites, SaaS products and web apps for startups and growing businesses.";

export const KEYWORDS = [
  "Umer Ejaz",
  "Umar Ejaz",
  "Next.js developer",
  "Next.js developer Pakistan",
  "MERN stack developer",
  "full-stack developer Multan",
  "React developer",
  "SaaS developer",
  "web developer Pakistan",
  "freelance web developer",
  "SEO-ready websites",
];

/** Metadata for one page: title, description, canonical URL and social cards. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = path === "/" ? "/" : path.replace(/\/$/, "");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url, siteName: SITE_NAME, type: "website", locale: "en_US", ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}) },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, ...(image ? { images: [image] } : {}) },
  };
}

const sameAs = [profile.links.linkedin, profile.links.github];

/** Structured data for the whole site: who Umer is, and the website itself. */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Umer Ejaz",
      alternateName: "Umar Ejaz",
      url: SITE_URL,
      image: `${SITE_URL}/events/profile-photo.png`,
      email: `mailto:${profile.email}`,
      jobTitle: "Full-Stack Developer (Next.js, MERN)",
      description: DEFAULT_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Multan", addressRegion: "Punjab", addressCountry: "PK" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "MNS University of Agriculture, Multan" },
      worksFor: [
        { "@type": "Organization", name: "VieroMind Foundation, Inc." },
        { "@type": "Organization", name: "TechEon Partners", url: "https://www.techeon.org" },
      ],
      knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "SEO", "Data Science", "Python"],
      award: wins.filter((w) => w.highlight).map((w) => `${w.result}, ${w.title} (${w.place})`),
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Umer Ejaz, Next.js & MERN Developer",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ];
}

export function projectJsonLd(slug: string) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: p.name,
      headline: p.tagline,
      description: p.summary,
      url: `${SITE_URL}/work/${p.slug}`,
      image: `${SITE_URL}${p.image}`,
      dateCreated: p.year,
      genre: p.category,
      keywords: p.stack.join(", "),
      creator: { "@id": `${SITE_URL}/#person` },
      sameAs: p.url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/work` },
        { "@type": "ListItem", position: 3, name: p.name, item: `${SITE_URL}/work/${p.slug}` },
      ],
    },
  ];
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
