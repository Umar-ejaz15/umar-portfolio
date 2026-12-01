import type { Metadata } from "next";
import {
  pricingAddons,
  pricingFaqs,
  pricingRetainer,
  pricingTiers,
  profile,
  projects,
  wins,
} from "@/data/site";

/** Primary canonical domain (no trailing slash). Override with NEXT_PUBLIC_SITE_URL if needed. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.umerejaz.com").replace(/\/$/, "");
export const SITE_NAME = "Umer Ejaz";
export const DEFAULT_TITLE = "Umer Ejaz | Next.js, SaaS & AI Automation Developer";
export const DEFAULT_DESCRIPTION =
  "Umer Ejaz is a full-stack Next.js, MERN, React Native and AI automation developer in Pakistan building fast websites, SaaS MVPs, RAG tools and workflow automations for startups and businesses worldwide.";

export const KEYWORDS = [
  "Umer Ejaz",
  "Umar Ejaz",
  "Next.js developer",
  "Next.js developer Pakistan",
  "freelance Next.js developer",
  "MERN stack developer",
  "SaaS MVP developer",
  "AI automation developer",
  "workflow automation engineer",
  "RAG chatbot developer",
  "React Native developer",
  "full-stack developer Multan",
  "SEO-ready websites",
  "freelance web developer worldwide",
];

/** Metadata for one page: title, description, canonical URL and social cards. */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = path === "/" ? "/" : path.replace(/\/$/, "");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

const sameAs = [profile.links.linkedin, profile.links.github];

/** Global structured data: Person, WebSite, and ProfessionalService for SEO & GEO. */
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
      jobTitle: "Full-Stack Developer & AI Automation Engineer",
      description: DEFAULT_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Multan",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "MNS University of Agriculture, Multan",
      },
      worksFor: [
        { "@type": "Organization", name: "VieroMind Foundation, Inc.", url: "https://vieromind.com" },
        { "@type": "Organization", name: "TechEon Partners", url: "https://www.techeon.org" },
        { "@type": "Organization", name: "Leagun Technologies LLC", url: "https://leagun.com" },
      ],
      knowsLanguage: ["English", "Urdu"],
      knowsAbout: [
        "Next.js",
        "React",
        "React Native",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "MongoDB",
        "Prisma",
        "Tailwind CSS",
        "Three.js",
        "AI Automations",
        "Workflow Automation",
        "Retrieval-Augmented Generation (RAG)",
        "LLM APIs",
        "Webhooks",
        "Technical SEO",
        "Data Science",
        "Python",
      ],
      award: wins.filter((w) => w.highlight).map((w) => `${w.result}, ${w.title} (${w.place})`),
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Umer Ejaz Web, SaaS & AI Automation Studio",
      url: SITE_URL,
      image: `${SITE_URL}/events/profile-photo.png`,
      email: `mailto:${profile.email}`,
      priceRange: "$150 - $3000+",
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: ["Worldwide", "United States", "United Kingdom", "United Arab Emirates", "Pakistan"],
      availableLanguage: ["English", "Urdu"],
      serviceType: [
        "Next.js Website Development",
        "SaaS MVP & Full-Stack Web App Development",
        "AI & Business Workflow Automation",
        "RAG Chatbot Development",
        "React Native Mobile App Development",
        "Speed & Technical SEO Audits",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Umer Ejaz | Next.js, SaaS & AI Automation Developer",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ];
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

function parseUsd(price: string): string | undefined {
  const match = price.replace(/,/g, "").match(/\d+/);
  return match ? match[0] : undefined;
}

/** Rich OfferCatalog + FAQPage + Breadcrumb JSON-LD for /pricing (high-impact SEO & GEO). */
export function pricingJsonLd() {
  const offers = [
    ...pricingTiers.map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.summary,
      price: parseUsd(t.price),
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing#packages`,
      availability: "https://schema.org/InStock",
    })),
    {
      "@type": "Offer",
      name: pricingRetainer.name,
      description: pricingRetainer.summary,
      price: parseUsd(pricingRetainer.price),
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
    },
    ...pricingAddons.map((a) => ({
      "@type": "Offer",
      name: a.name,
      description: a.note,
      price: parseUsd(a.price),
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
    })),
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Freelance Web, SaaS & AI Automation Packages",
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fixed-Scope Development & Automation Packages",
        itemListElement: offers,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: pricingFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
    breadcrumbJsonLd("Pricing", "/pricing"),
  ];
}

/** CollectionPage + ItemList JSON-LD for /work. */
export function workJsonLd() {
  const featured = projects.filter((p) => p.featured);
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Projects & Case Studies by Umer Ejaz",
      url: `${SITE_URL}/work`,
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: featured.length,
        itemListElement: featured.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.name,
          url: `${SITE_URL}/work/${p.slug}`,
        })),
      },
    },
    breadcrumbJsonLd("Projects", "/work"),
  ];
}

/** Service catalog JSON-LD for /services. */
export function servicesJsonLd(items: { title: string; body: string }[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Development & AI Automation Services by Umer Ejaz",
      itemListElement: items.map((s, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Service",
          name: s.title,
          description: s.body,
          provider: { "@id": `${SITE_URL}/#person` },
          areaServed: "Worldwide",
        },
      })),
    },
    breadcrumbJsonLd("Services", "/services"),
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
