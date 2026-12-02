export type ToolFaq = {
  q: string;
  a: string;
};

export type FreeTool = {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string; // <= 47 chars so "| Umer Ejaz" stays <= 60
  seoDescription: string; // 120-155 chars
  ogKicker: string;
  ogLine: string;
  badge: string;
  category: "SEO & AI Search" | "Social & Meta" | "AI & Schema" | "Scope & ROI";
  tagline: string;
  summary: string;
  highlights: string[];
  ctaNote: string;
  ctaHref: string;
  ctaLabel: string;
  faqs: ToolFaq[];
};

export const freeTools: FreeTool[] = [
  {
    slug: "seo-geo-checker",
    name: "SEO & AI Search (GEO) Website Checker",
    shortName: "SEO & GEO Checker",
    seoTitle: "Free SEO & AI Search (GEO) Website Checker",
    seoDescription:
      "Audit any live website in seconds for technical SEO, meta tags, Open Graph cards, JSON-LD schema, llms.txt, and AI crawler readiness.",
    ogKicker: "Free Tool · Live Audit",
    ogLine: "Check technical SEO, structured data, llms.txt, and AI crawler access on any URL in seconds.",
    badge: "Live URL Audit + AI Fix Plan",
    category: "SEO & AI Search",
    tagline: "Score any website on technical SEO, structured data, and AI search readiness (GEO).",
    summary:
      "Paste any public URL to run a live server-side check of response speed, title and meta tag lengths, H1 hierarchy, Open Graph cards, JSON-LD structured data, sitemap.xml, llms.txt, and whether robots.txt allows ChatGPT, Claude, and Perplexity crawlers.",
    highlights: [
      "Live HTTP fetch with latency, HTTPS, and security headers",
      "Checks GPTBot, ClaudeBot, PerplexityBot, and llms.txt",
      "Parses every JSON-LD Schema.org block automatically",
      "Optional AI Fix Plan tailored to your failing checks",
    ],
    ctaNote: "Want these issues fixed in code with a full mobile Core Web Vitals report?",
    ctaHref: "/pricing",
    ctaLabel: "BOOK $150 SPEED & SEO AUDIT",
    faqs: [
      {
        q: "What is GEO (Generative Engine Optimization) and why does it matter?",
        a: "GEO is the practice of structuring your website so AI search engines like ChatGPT Search, Perplexity, Claude, and Google AI Overviews can accurately crawl, understand, and cite your brand. It combines clean technical SEO, valid JSON-LD structured data, an accessible robots.txt for AI bots, and a plain-text llms.txt summary.",
      },
      {
        q: "What does this free SEO and GEO checker actually test?",
        a: "When you enter a URL, our server fetches the live page HTML alongside /robots.txt, /sitemap.xml, and /llms.txt. It evaluates title and meta description lengths, canonical URLs, H1 count, image alt coverage, Open Graph and Twitter card tags, valid JSON-LD schema types, HTTPS, and AI bot permissions.",
      },
      {
        q: "Is my website URL stored or shared when I run an audit?",
        a: "No. Audits run on demand in real time and are not stored in a database or shared with third parties. You can also share a report with your team using the ?url= query parameter.",
      },
      {
        q: "Why does my site fail the llms.txt or AI crawler check?",
        a: "Most websites never create an /llms.txt file or accidentally block AI search bots in robots.txt via default firewall rules. You can generate a ready-to-deploy llms.txt and robots.txt in under two minutes with our free llms.txt Generator tool.",
      },
    ],
  },
  {
    slug: "og-preview",
    name: "Open Graph & Social Share Card Previewer",
    shortName: "OG & Meta Previewer",
    seoTitle: "Free Open Graph & Social Card Previewer",
    seoDescription:
      "Preview how any URL looks on Google Search, LinkedIn, X/Twitter, and WhatsApp. Test OG images, rewrite meta tags with AI, and copy Next.js code.",
    ogKicker: "Free Tool · Social Meta",
    ogLine: "Inspect and test Google SERP, LinkedIn, X, and WhatsApp link previews with one-click Next.js tags.",
    badge: "Google · LinkedIn · X · WhatsApp",
    category: "Social & Meta",
    tagline: "See exactly how your link renders on Google, LinkedIn, X, and WhatsApp before you ship.",
    summary:
      "Fetch live Open Graph and Twitter Card tags from any website or draft new copy in real time. Catch truncated titles, missing og:image tags, and awkward descriptions before posting your launch link, then copy clean HTML or Next.js metadata code.",
    highlights: [
      "Live previews for Google SERP, LinkedIn, X, and WhatsApp",
      "Fetch live meta tags from any URL or edit in real time",
      "AI CTR Rewriter keeps titles under 60 and descriptions under 155 chars",
      "One-click export for Next.js Metadata API and raw HTML",
    ],
    ctaNote: "Need dynamic per-page OG images and technical SEO built into your Next.js site?",
    ctaHref: "/services",
    ctaLabel: "EXPLORE NEXT.JS & SEO SERVICES",
    faqs: [
      {
        q: "What is the best Open Graph image size for LinkedIn, X, and WhatsApp?",
        a: "Use 1200 by 630 pixels (1.91:1 aspect ratio) in PNG or JPG format under 1 MB. Keep key text centered inside a safe margin so platforms that crop slightly on mobile never cut off your headline.",
      },
      {
        q: "Why is my updated OG image not showing on LinkedIn or X?",
        a: "Social platforms aggressively cache Open Graph tags. After deploying updated tags, test your URL here first to confirm the live HTML is updated, then clear the cache using LinkedIn Post Inspector or append a version query parameter to your image URL.",
      },
      {
        q: "What title and meta description lengths avoid truncation?",
        a: "Keep page titles between 30 and 60 characters and meta descriptions between 120 and 155 characters. Going longer causes Google and LinkedIn to clip the end of your sentence with an ellipsis.",
      },
      {
        q: "Does this tool generate code for Next.js App Router?",
        a: "Yes. Every edit automatically updates both a ready-to-paste Next.js App Router export const metadata snippet and standard HTML <meta> tags.",
      },
    ],
  },
  {
    slug: "llms-txt-generator",
    name: "llms.txt, JSON-LD Schema & robots.txt Generator",
    shortName: "llms.txt & Schema",
    seoTitle: "Free llms.txt & JSON-LD Schema Generator",
    seoDescription:
      "Generate a spec-ready llms.txt, valid Schema.org JSON-LD structured data, and AI-friendly robots.txt for Next.js, SaaS, and business websites.",
    ogKicker: "Free Tool · AI Search",
    ogLine: "Generate clean llms.txt, valid Schema.org JSON-LD, and AI-ready robots.txt in one click.",
    badge: "llms.txt + JSON-LD + robots.txt",
    category: "AI & Schema",
    tagline: "Ship clean AI-search files and valid Schema.org JSON-LD without writing boilerplate by hand.",
    summary:
      "Fill in your brand details (or auto-fill from your live URL) to generate three production-ready files at once: a clean llms.txt for AI assistants, validated JSON-LD structured data for Google Rich Results, and an AI-crawler-friendly robots.txt.",
    highlights: [
      "Spec-compliant /llms.txt Markdown summary for AI search engines",
      "Valid Organization, Person, WebSite, and FAQPage JSON-LD",
      "Explicit GPTBot, ClaudeBot, and PerplexityBot robots.txt rules",
      "Auto-fill from any live URL plus AI copy polish",
    ],
    ctaNote: "Want automated llms.txt, dynamic JSON-LD, and RAG search wired into your codebase?",
    ctaHref: "/pricing",
    ctaLabel: "SEE AI & SEO PACKAGES",
    faqs: [
      {
        q: "Where do I put llms.txt in a Next.js or static website?",
        a: "Drop the downloaded llms.txt file directly into your public/ folder (so it serves at yourdomain.com/llms.txt), or create a Next.js Route Handler at src/app/llms.txt/route.ts if you want it generated dynamically from your data.",
      },
      {
        q: "What is the difference between llms.txt and robots.txt?",
        a: "robots.txt tells crawlers which paths they are allowed to access and where your sitemap lives. llms.txt is a concise, structured Markdown guide written specifically for large language models and AI agents so they can cite accurate facts, pricing, and links without scraping noisy HTML.",
      },
      {
        q: "How do I validate the generated JSON-LD structured data?",
        a: "Paste the generated <script type=\"application/ld+json\"> block into your site's <head> or root layout, deploy, and test the live URL with Google's Rich Results Test or Schema.org Validator.",
      },
      {
        q: "Should I allow GPTBot, ClaudeBot, and PerplexityBot in robots.txt?",
        a: "If you want founders, buyers, and users asking ChatGPT, Claude, or Perplexity for recommendations to discover and cite your business, allowing those search crawlers explicitly in robots.txt is recommended.",
      },
    ],
  },
  {
    slug: "mvp-estimator",
    name: "SaaS MVP Cost & AI Automation ROI Calculator",
    shortName: "MVP & ROI Estimator",
    seoTitle: "SaaS MVP Cost & AI Automation ROI Calculator",
    seoDescription:
      "Estimate fixed build cost, timeline, and tech stack for a Next.js website, SaaS MVP, or mobile app—or calculate annual ROI from AI workflow automation.",
    ogKicker: "Free Tool · Scope & ROI",
    ogLine: "Calculate realistic build scope, week-by-week timeline, and AI automation payback in seconds.",
    badge: "Scope Builder + ROI Math",
    category: "Scope & ROI",
    tagline: "Estimate your website or SaaS MVP timeline and calculate real dollar ROI from AI automation.",
    summary:
      "Switch between two interactive planning calculators: scope out a custom Next.js website, SaaS MVP, or React Native mobile app with realistic timelines and recommended architecture, or calculate exact hours saved and payback period before investing in AI workflow automation.",
    highlights: [
      "Transparent scope breakdown aligned with real fixed packages",
      "Auto-generated week-by-week milestone plan and tech stack",
      "AI Automation ROI calculator with payback-in-weeks math",
      "One-click copy brief or send directly to Umer for a fixed quote",
    ],
    ctaNote: "Ready to lock in a fixed scope and start shipping this week?",
    ctaHref: "/contact",
    ctaLabel: "GET AN EXACT FIXED QUOTE",
    faqs: [
      {
        q: "How accurate is this SaaS MVP and website cost estimator?",
        a: "The ranges are grounded in real fixed-scope builds shipped for startups and agencies—starting from $450 for business sites, $800 for AI automations, and $1,500 for full-stack SaaS MVPs. Final pricing is locked as one fixed quote after a short scope chat.",
      },
      {
        q: "What factors change a SaaS MVP timeline the most?",
        a: "Custom third-party integrations, multi-role billing and permissions, AI/RAG pipelines with evaluation guardrails, and native mobile apps have the biggest impact. Starting with a tight v1 scope gets you live with real users in 2 to 4 weeks.",
      },
      {
        q: "How is AI workflow automation ROI calculated?",
        a: "We multiply weekly manual hours saved by your team's blended hourly rate across 52 weeks, subtract estimated monthly LLM API costs, and divide the one-time automation build cost by weekly net savings to show your exact payback period in weeks.",
      },
      {
        q: "Do I own 100% of the source code and accounts after launch?",
        a: "Yes. Every repository, database, deployment account, and automation workflow is handed over to your GitHub and cloud accounts with documentation.",
      },
    ],
  },
];

export function getToolBySlug(slug: string): FreeTool | undefined {
  return freeTools.find((t) => t.slug === slug);
}
