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
import { freeTools, getToolBySlug } from "@/data/tools";

/** Primary canonical domain (no trailing slash). Override with NEXT_PUBLIC_SITE_URL if needed. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.umerejaz.com").replace(/\/$/, "");
export const SITE_NAME = "Umer Ejaz";
export const LOGO_URL = `${SITE_URL}/logo-512.png`;
export const LOGO_SVG_URL = `${SITE_URL}/logo.svg`;
export const DEFAULT_TITLE = "Umer Ejaz | Next.js, SaaS & AI Automation Developer";
export const DEFAULT_DESCRIPTION =
  "Umer Ejaz is a Next.js, React Native and AI automation developer in Pakistan building fast websites, SaaS MVPs and RAG tools for teams worldwide.";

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

/**
 * Search titles for project pages. Google shows about 60 characters, and every
 * title gets " | Umer Ejaz" (12) added, so these stay at 47 or fewer.
 */
const PROJECT_TITLES: Record<string, string> = {
  "zp-battle-zone": "ZP Battle Zone: Free Fire Tournament Platform",
  vieromind: "VieroMind: Mental Health Platform",
  eplie: "Eplie: AI LinkedIn Comment Assistant",
  datok: "Datok: RAG Chat for Marketing Data",
  leagun: "Leagun: Lead-Gen Site for Tree Services",
  "noor-ul-quran": "Noor ul Quran: Read and Listen to the Quran",
  "mnsuam-research-portal": "MNSUAM Research Portal for Faculty",
  slidy: "Slidy: Links to TikTok Slideshows",
  commenty: "Commenty.ai: AI LinkedIn Comments",
  nearcast: "Nearcast: Microsoft Teams Messaging",
  "census-dashboard": "Pakistan Census 2023 Dashboard",
  "mala-by-kashmala": "Mala by Kashmala: Fashion Store",
  "linkedin-ai-toolkit": "LinkedIn AI Toolkit: Profile Generators",
  ravius: "Ravius: Organizational Intelligence",
  "zain-ameen": "Zain Ul Abdin: Marketer Website",
  "design-dynamo": "Design Dynamo: Designer Portfolio",
  techeon: "Techeon: Growth Agency Platform",
  redline: "REDLINE: Gaming Desk Pad Store",
  "thirtysix-studio": "Thirtysix Studio: Agency Site Recreation",
};
export function projectTitle(p: { slug: string; name: string; tagline: string }) {
  const own = PROJECT_TITLES[p.slug];
  if (own) return own;
  const t = `${p.name}: ${p.tagline}`;
  return t.length <= 47 ? t : p.name;
}

/** A search snippet under 155 characters: whole sentences where they fit, otherwise cut at a word. */
export function metaDescription(text: string, max = 155) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  out = out.trim();
  if (out.length >= 70) return out;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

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

const sameAs = [
  profile.links.linkedin,
  profile.links.github,
  profile.links.contra,
  profile.links.wellfound,
  profile.links.peerlist,
  profile.links.guru,
];

/** Global structured data: Brand Logo, Person, WebSite, and ProfessionalService for SEO & GEO. */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
      width: 512,
      height: 512,
      caption: "Umer Ejaz brand logo",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Umer Ejaz",
      alternateName: "Umar Ejaz",
      url: SITE_URL,
      image: `${SITE_URL}/events/profile-photo.png`,
      brand: {
        "@type": "Brand",
        name: "Umer Ejaz",
        logo: { "@id": `${SITE_URL}/#logo` },
      },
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
      logo: { "@id": `${SITE_URL}/#logo` },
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
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Umer Ejaz | Next.js, SaaS & AI Automation Developer",
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ];
}

/** ContactPage + FAQPage + BreadcrumbList JSON-LD for /contact. */
export function contactPageJsonLd(faqs: { q: string; a: string }[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#page`,
      url: `${SITE_URL}/contact`,
      name: "Contact & Hire Umer Ejaz",
      description:
        "Hire Umer Ejaz for a Next.js website, SaaS product, AI automation, online store, or a speed and SEO audit.",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
    breadcrumbJsonLd("Contact", "/contact"),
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

/** The About page is a profile of one person. */
export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/about`,
    name: "About Umer Ejaz",
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };
}

/** A list of projects, in the order the page shows them. */
export function projectListJsonLd(list: { slug: string; name: string }[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE_URL}/work/${p.slug}` })),
  };
}

/** CollectionPage + ItemList of free WebApplications for /tools. */
export function toolsHubJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Free Developer, SEO & AI Tools Playground by Umer Ejaz",
      description:
        "Free browser tools built by Umer Ejaz: live SEO & AI search (GEO) checker, Open Graph social previewer, llms.txt & JSON-LD schema generator, and SaaS MVP & AI ROI calculator.",
      url: `${SITE_URL}/tools`,
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: freeTools.length,
        itemListElement: freeTools.map((t, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "WebApplication",
            name: t.name,
            description: t.seoDescription,
            url: `${SITE_URL}/tools/${t.slug}`,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          },
        })),
      },
    },
    breadcrumbJsonLd("Free Tools", "/tools"),
  ];
}

/** WebApplication + FAQPage + 3-level BreadcrumbList JSON-LD for each /tools/[slug] page. */
export function toolJsonLd(slug: string) {
  const t = getToolBySlug(slug);
  if (!t) return [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t.name,
      description: t.seoDescription,
      url: `${SITE_URL}/tools/${t.slug}`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript. Works in any modern browser.",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      creator: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
      image: LOGO_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: t.shortName, item: `${SITE_URL}/tools/${t.slug}` },
      ],
    },
  ];
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
