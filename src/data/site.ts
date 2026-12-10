// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Umer Ejaz",
  handle: "Umar-ejaz15",
  role: "Next.js & MERN developer",
  location: "Multan, Pakistan",
  pitch:
    "I build fast, SEO-ready websites and web apps for startups and growing businesses, so the people who find you can actually become customers.",
  now: [
    { title: "Founding Engineer", org: "VieroMind", href: "https://vieromind.com" },
    { title: "CTO", org: "TechEon Partners", href: "https://www.techeon.org" },
    { title: "Technical Head", org: "Data Science Society MNSUAM" },
  ],
  email: "umarejaz132@gmail.com",
  links: {
    website: "https://www.umerejaz.com",
    linkedin: "https://www.linkedin.com/in/umerejazdev/",
    github: "https://github.com/Umar-ejaz15",
    contra: "https://contra.com/umerejazdev",
    wellfound: "https://wellfound.com/u/umar-ejaz-2",
    peerlist: "https://peerlist.io/umerejazdev",
    guru: "https://www.guru.com/freelancers/umer-ejaz-dev",
    arc: "https://arc.dev/@umerejaz",
    upwork: "https://www.upwork.com/freelancers/~014294207fbabf4838",
    oldPortfolio: "https://umarmernstack.vercel.app",
  },
  followers: "10,400+",
  education: {
    school: "MNS University of Agriculture, Multan",
    degree: "BS Data Science",
    years: "2023 – 2027",
  },
};

export type Category = "Client work" | "SaaS" | "Data & AI" | "Commerce";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  year: string;
  url: string;
  repo?: string;
  image: string;
  featured: boolean;
  client?: string;
  summary: string;
  features: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "zp-battle-zone",
    name: "ZP Battle Zone",
    tagline: "Free Fire tournament platform for YouTuber ZindabadPlays",
    category: "Client work",
    year: "2025",
    url: "https://www.zpbattlezone.com",
    image: "/projects/zp-battle-zone/cover.jpg",
    featured: true,
    client: "ZindabadPlays (YouTube gaming creator)",
    summary:
      "A full-scale esports platform built end to end for the ZindabadPlays community. Players sign up, join Solo, Duo and Squad tournaments, and climb a public leaderboard, while admins run every match from their own dashboards.",
    features: [
      "Real-time tournament management for Solo, Duo and Squad formats",
      "Secure in-app wallet with deposits and withdrawals",
      "Automated match notifications and reminders",
      "Role-based authentication for players and admins",
      "Admin dashboards for results, payouts and players",
      "Blog, FAQ and SEO pages that bring in new players",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js", "Auth", "Payments"],
  },
  {
    slug: "vieromind",
    name: "VieroMind",
    tagline: "Privacy-first mental health platform for Pakistan and MENA",
    category: "SaaS",
    year: "2026",
    url: "https://vieromind.com",
    image: "/projects/vieromind/cover.jpg",
    featured: true,
    client: "VieroMind Foundation, Inc. (founding engineer)",
    summary:
      "VieroMind connects people with credential-reviewed therapists, guided journaling and self-reflection tools, built for the realities of Pakistan and MENA. As a founding engineer I built the secure journal system, the backend APIs behind the platform, the payment integration and the React Native mobile app, and I run QA on web and mobile before each release.",
    features: [
      "Secure journal system for guided, private self-reflection",
      "REST APIs in Node.js and Express on PostgreSQL, 10,000+ requests a day",
      "Payment integration and checkout for paid plans",
      "React Native mobile app on the same backend as the web",
      "QA across web and mobile before every release",
      "Design and reliability work on Ravius, VieroMind's tool for leaders",
    ],
    stack: ["Next.js", "React Native", "Node.js", "Express", "PostgreSQL", "Payments"],
  },
  {
    slug: "eplie",
    name: "Eplie",
    tagline: "AI LinkedIn comment assistant: Chrome extension, web app and site",
    category: "SaaS",
    year: "2026",
    url: "https://eplie.com",
    image: "/projects/eplie/cover.jpg",
    featured: true,
    client: "My own product, built with Zain Ul Abdin",
    summary:
      "Eplie reads the LinkedIn post you pick and drafts a comment in your own words, which you review and post yourself. I build it together with Zain Ul Abdin: I rebuilt the public site, made the web dashboard that shares the extension's account, set up the AI chain that switches models when one stalls, and own CI, deploys and QA.",
    features: [
      "Chrome extension that drafts comments and replies in your voice",
      "Web app at eplie.com/app, signed in with the extension's account",
      "AI model chain with automatic fallback when a model hangs",
      "26 free social media tools, 12 comparison pages and 8 feature pages",
      "Blog from Sanity and consent-first Google Analytics",
      "Checks on every push and automatic Cloudflare deploys",
    ],
    stack: ["React", "TypeScript", "Chrome Extension", "Hono", "Cloudflare", "Sanity"],
  },
  {
    slug: "datok",
    name: "Datok",
    tagline: "Ask Datok: a RAG chat over a company's own marketing data",
    category: "Data & AI",
    year: "2026",
    url: "https://www.datok.com",
    image: "/projects/datok/cover.jpg",
    featured: true,
    client: "Datok, executive marketing intelligence",
    summary:
      "Datok brings a business's marketing and performance data, from Google Analytics 4, Search Console and more, into one governed model and reports spend, revenue, ROAS and channel performance. I built Ask Datok, the RAG chat system that lets leaders ask questions in plain language and get answers grounded in their own synced data, not the model's guesses.",
    features: [
      "Retrieves the relevant records from the workspace before it answers",
      "Answers grounded in the company's own synced data",
      "Plain-language questions about spend, revenue, ROAS and channels",
      "Chat built into the reporting dashboard",
    ],
    stack: ["RAG", "LLM APIs", "Embeddings", "Next.js"],
  },
  {
    slug: "leagun",
    name: "Leagun Technologies",
    tagline: "Lead-generation site for US tree service and landscaping businesses",
    category: "Client work",
    year: "2025",
    url: "https://leagun.com",
    image: "/projects/leagun/cover.jpg",
    featured: true,
    client: "Leagun Technologies LLC, where I work as website developer",
    summary:
      "Leagun Technologies helps tree service, landscaping and lawn care companies across the US book more jobs. As their website developer I took the site from concept to launch: brand and logo, every page, the Growth Estimator and the lead form, with on-page SEO, structured data and Search Console set up from day one.",
    features: [
      "Growth Estimator: ad budget and job size in, projected jobs and revenue out",
      "Lead form with SMS consent wording",
      "Campaign case studies and the founder's story",
      "On-page SEO, structured data and Google Search Console",
      "Pages load in under 2 seconds",
    ],
    stack: ["Next.js", "React", "SEO", "Search Console", "Vercel"],
  },
  {
    slug: "noor-ul-quran",
    name: "Noor ul Quran",
    tagline: "Read, search and listen to the Holy Quran",
    category: "SaaS",
    year: "2026",
    url: "https://www.noorulquraan.com",
    repo: "https://github.com/Umar-ejaz15/quran-app",
    image: "/projects/noor-ul-quran/cover.jpg",
    featured: true,
    summary:
      "A calm, fast reading experience for the Quran on its own domain. Every navigation mode a reader expects is there, with translations and audio recitation on each verse.",
    features: [
      "Browse by Surah (114), Juz (30), Page and Sajda",
      "Multiple translations and audio recitations",
      "Instant search across every verse",
      "Light and dark reading modes",
      "Font loading tuned for Arabic script performance",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Quran API"],
  },
  {
    slug: "mnsuam-research-portal",
    name: "MNSUAM Research Portal",
    tagline: "Faculty and research management for a university",
    category: "Data & AI",
    year: "2026",
    url: "https://university-management-beige.vercel.app",
    repo: "https://github.com/Umar-ejaz15/university-management",
    image: "/projects/mnsuam-research-portal/cover.jpg",
    featured: true,
    client: "MNS University of Agriculture, Multan",
    summary:
      "A peer-review dashboard for MNSUAM that brings 153 faculty members, their projects and publications into one searchable portal with research analytics for ORIC and central labs.",
    features: [
      "Faculty, department and people search",
      "Key metrics for faculty, projects, publications and supervision",
      "Research analytics by department and six-year trends",
      "Sections for ORIC and Central Labs",
      "Role-based login for faculty and admins",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Charts"],
  },
  {
    slug: "slidy",
    name: "Slidy",
    tagline: "Turn any link into TikTok slideshows and presentations",
    category: "SaaS",
    year: "2026",
    url: "https://webslides-ruddy.vercel.app",
    repo: "https://github.com/Umar-ejaz15/webslides",
    image: "/projects/slidy/cover.jpg",
    featured: true,
    summary:
      "An AI SaaS that reads a website and turns it into faceless TikTok slideshows built on viral formats, plus designed presentations, carousels and stories from any page.",
    features: [
      "Paste a link, get slides in under a minute",
      "Canvas-style editor for every slide",
      "AI rewrite for hooks and copy",
      "One-click export",
      "Pricing, onboarding and free first slideshow",
    ],
    stack: ["Next.js", "TypeScript", "AI APIs", "Canvas editor"],
  },
  {
    slug: "commenty",
    name: "Commenty.ai",
    tagline: "AI comment suggestions for LinkedIn growth",
    category: "SaaS",
    year: "2026",
    url: "https://commenty.vercel.app",
    repo: "https://github.com/Umar-ejaz15/commenty",
    image: "/projects/commenty/cover.jpg",
    featured: true,
    summary:
      "A LinkedIn engagement tool that writes context-aware comments in the user's own voice, with a tone picker, so building a personal brand takes minutes instead of hours.",
    features: [
      "Tone selector: excited, supportive, polite, respectfully opposed and more",
      "AI-generated comments with regenerate",
      "User authentication and dashboard",
      "Pricing, blog and free tools for SEO",
    ],
    stack: ["Next.js", "TypeScript", "AI APIs", "Auth"],
  },
  {
    slug: "nearcast",
    name: "Nearcast",
    tagline: "One message, delivered to every student on Microsoft Teams",
    category: "SaaS",
    year: "2026",
    url: "https://near-cast-six.vercel.app",
    repo: "https://github.com/Umar-ejaz15/near-cast",
    image: "/projects/nearcast/cover.jpg",
    featured: true,
    summary:
      "Teachers write once and every student receives it as a personal Microsoft Teams chat instead of a group broadcast, which pushes open rates close to 100%.",
    features: [
      "Microsoft 365 sign-in",
      "Personal Teams chat delivery to each student",
      "Pricing and a free plan for K-12 schools",
      "FAQ, sign-in flow and school onboarding pages",
    ],
    stack: ["Next.js", "Microsoft Graph", "TypeScript"],
  },
  {
    slug: "moodflow",
    name: "MoodFlow",
    tagline: "AI mood tracking for VieroMind",
    category: "Data & AI",
    year: "2026",
    url: "https://vieromind-mood-tracking.vercel.app",
    repo: "https://github.com/Umar-ejaz15/vieromind-mood-tracking",
    image: "/projects/moodflow/cover.jpg",
    featured: true,
    client: "VieroMind",
    summary:
      "A mental-wellbeing app built for VieroMind: users log how they feel in seconds, review recurring emotional patterns and triggers across days and weeks, and receive personalised AI reflections backed by PostgreSQL and Prisma.",
    features: [
      "Daily mood logging with emoji scale and quick notes",
      "Pattern and trigger detection over weekly and monthly history",
      "Personalised AI reflections grounded in logged entries",
      "Light and dark themes with responsive mobile layout",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "AI APIs"],
  },
  {
    slug: "redline",
    name: "REDLINE",
    tagline: "Store for gaming mouse pads and desk pads",
    category: "Commerce",
    year: "2026",
    url: "https://redline-six-virid.vercel.app",
    repo: "https://github.com/Umar-ejaz15/redline",
    image: "/projects/redline/cover.jpg",
    featured: true,
    summary:
      "A dark, product-first e-commerce store for speed, control and hybrid gaming mouse pads, featuring an interactive Three.js 3D desk-pad hero, instant category filtering, persistent Zustand cart state, and a complete checkout flow.",
    features: [
      "Interactive 3D product hero built with Three.js",
      "Persistent shopping cart, wishlist and customer account views",
      "Category shopping, surface filters and instant search",
      "Theme toggle with smooth dark and light presentation",
      "Lightweight client state handled with Zustand stores",
    ],
    stack: ["Next.js", "React", "Zustand", "Three.js", "Tailwind CSS"],
  },
  {
    slug: "cfews",
    name: "CFEWS",
    tagline: "Crop Failure Early Warning System",
    category: "Data & AI",
    year: "2025",
    url: "https://crop-failure-early-warning-system.vercel.app",
    repo: "https://github.com/Umar-ejaz15/crop-failure-early-warning-system",
    image: "/projects/cfews/cover.jpg",
    featured: true,
    summary:
      "An agritech tool that helps farmers catch crop failure early with simple weekly check-ins and risk scoring, without buying expensive sensors. Built in English and Urdu.",
    features: [
      "Weekly manual crop check-ins",
      "Intelligent risk assessment",
      "Urdu and English interface",
      "AI chat assistant for farmers",
    ],
    stack: ["Next.js", "TypeScript", "AI APIs", "i18n"],
  },
  {
    slug: "census-dashboard",
    name: "Pakistan Census 2023 Dashboard",
    tagline: "Interactive data dashboard for 241.5M people",
    category: "Data & AI",
    year: "2025",
    url: "https://data-sandbox-sooty.vercel.app",
    repo: "https://github.com/Umar-ejaz15/data-sandbox",
    image: "/projects/census-dashboard/cover.jpg",
    featured: true,
    summary:
      "The 2023 census made explorable: national metrics, an interactive map and views for demographics, education, urbanisation, disability and infrastructure, plus forecasts and region comparison.",
    features: [
      "Interactive map of Pakistan",
      "Demographics, literacy, housing and infrastructure views",
      "Growth trends and forecasts",
      "Compare any two regions",
      "AI chat over the data",
    ],
    stack: ["Next.js", "TypeScript", "Recharts", "Data analysis"],
  },
  {
    slug: "zain-ameen",
    name: "Zain Ul Abdin",
    tagline: "Website for a SaaS growth marketer",
    category: "Client work",
    year: "2026",
    url: "https://www.zainameen.com",
    image: "/projects/zain-ameen/cover.jpg",
    featured: true,
    client: "Zain Ul Abdin",
    summary:
      "A content-heavy personal brand site for a SaaS growth marketer, with case studies, pricing, a free SEO tools directory and an editorial blog, tuned for mobile speed.",
    features: [
      "Services, case studies and pricing",
      "Free tools directory",
      "Editorial blog with sticky outline and reading progress",
      "Self-hosted fonts and deferred analytics for mobile speed",
    ],
    stack: ["Next.js", "Vercel Blob", "SEO", "Analytics"],
  },
  {
    slug: "techeon",
    name: "Techeon",
    tagline: "Company platform for a growth systems agency",
    category: "Client work",
    year: "2025",
    url: "https://www.techeon.org",
    image: "/projects/techeon/cover.jpg",
    featured: true,
    client: "TechEon Partners (I'm the CTO)",
    summary:
      "The main platform for TechEon Partners, built from scratch: services, solutions, industries, case work and insights, designed to convert visitors into strategy calls.",
    features: [
      "Fully responsive, conversion-focused pages",
      "On-page SEO and structured content",
      "Scalable architecture for new service pages",
      "Deployment and hosting owned end to end",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "SEO", "Vercel"],
  },
  {
    slug: "sprig",
    name: "Sprig",
    tagline: "A digital bullet journal for habits",
    category: "SaaS",
    year: "2026",
    url: "https://spring-habbit-tracking.vercel.app",
    repo: "https://github.com/Umar-ejaz15/Spring-Habbit-tracking",
    image: "/projects/sprig/cover.jpg",
    featured: true,
    summary:
      "Habit tracking designed without guilt or clutter: one tap marks the day complete, while streaks and daily, weekly, monthly and yearly consistency insights update automatically in a calm digital bullet-journal interface.",
    features: [
      "One-tap daily habit marks with instant visual feedback",
      "Streaks and multi-range daily, weekly, monthly and yearly insights",
      "Clean printable journal summaries for offline review",
      "Interactive try-it-here demo right on the landing page",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "mala-by-kashmala",
    name: "Mala by Kashmala",
    tagline: "Ready-to-wear Pakistani fashion store",
    category: "Commerce",
    year: "2026",
    url: "https://malastore.vercel.app",
    image: "/projects/mala-by-kashmala/cover.jpg",
    featured: true,
    client: "Mala by Kashmala",
    summary:
      "A custom e-commerce storefront for a ready-to-wear Pakistani fashion label featuring seasonal collections, fast product galleries, persistent wishlist and cart flows, and a local-friendly checkout supporting JazzCash, bank transfer and cash on delivery.",
    features: [
      "Seasonal collections, product variants and new arrivals",
      "Persistent shopping cart, wishlist and customer accounts",
      "Local checkout with JazzCash, bank transfer and COD support",
      "Responsive mobile-first product pages tuned for fast browsing",
    ],
    stack: ["Next.js", "Tailwind CSS", "E-commerce"],
  },
  {
    slug: "redditagency",
    name: "redditagency",
    tagline: "Reddit growth agency website",
    category: "Client work",
    year: "2026",
    url: "https://reddit-agency-weld.vercel.app",
    repo: "https://github.com/Umar-ejaz15/reddit-agency",
    image: "/projects/redditagency/cover.jpg",
    featured: true,
    summary:
      "A site for an agency that turns Reddit conversations into research and growth, led by an animated conversation map that shows the service in one picture.",
    features: [
      "Animated live conversation map",
      "Services, evidence, process and pricing",
      "Audit booking flow",
    ],
    stack: ["Next.js", "SVG animation", "Tailwind CSS"],
  },
  {
    slug: "linkedin-ai-toolkit",
    name: "LinkedIn AI Toolkit",
    tagline: "Headline, About, post and hashtag generators",
    category: "SaaS",
    year: "2026",
    url: "https://linkedin-profile-optimizer.vercel.app",
    repo: "https://github.com/Umar-ejaz15/linkedin-profile-optimizer",
    image: "/projects/linkedin-ai-toolkit/cover.jpg",
    featured: false,
    summary: "Five AI writers for LinkedIn profiles and posts, each with tone control.",
    features: ["Headline, About and experience writers", "Post and hashtag generators", "Tone selection"],
    stack: ["Next.js", "TypeScript", "AI APIs"],
  },
  {
    slug: "ravius",
    name: "Ravius",
    tagline: "Organizational intelligence for CEOs, from VieroMind",
    category: "Client work",
    year: "2026",
    url: "https://www.ravius.com/en",
    image: "/projects/ravius/cover.jpg",
    featured: false,
    client: "VieroMind",
    summary:
      "Ravius turns alignment checks, team surveys and feedback into a clear view of capacity, wellbeing and risk for leaders. As part of my work on the VieroMind ecosystem I improved its design and fixed how key parts of it worked.",
    features: ["Design improvements across the site", "Fixes to how key parts of the product work"],
    stack: ["Next.js", "React"],
  },
  {
    slug: "mnsuam-conferences",
    name: "MNSUAM Conferences",
    tagline: "Multi-page conference site",
    category: "Client work",
    year: "2026",
    url: "https://conferences-mnsuam.vercel.app",
    repo: "https://github.com/Umar-ejaz15/conferences-multipage",
    image: "/projects/mnsuam-conferences/cover.jpg",
    featured: false,
    summary: "A demo multi-page site for university conferences and symposia.",
    features: ["Featured conference carousel", "Conference listings and detail pages"],
    stack: ["Next.js", "TypeScript"],
  },
  {
    slug: "ai-code-reviewer",
    name: "AI Code Reviewer",
    tagline: "Paste code, get a review",
    category: "Data & AI",
    year: "2025",
    url: "https://deven-dusky.vercel.app",
    repo: "https://github.com/Umar-ejaz15/AI-Powered-Code-Reviewer",
    image: "/projects/ai-code-reviewer/cover.jpg",
    featured: false,
    summary: "AI code analysis that finds bugs and suggests performance and readability fixes.",
    features: ["Bug detection", "Performance suggestions", "Readability review"],
    stack: ["React", "Node.js", "Express", "Gemini API"],
  },
  {
    slug: "design-dynamo",
    name: "Design Dynamo",
    tagline: "Dark-mode portfolio for a graphic designer",
    category: "Client work",
    year: "2025",
    url: "https://design-dynamo.vercel.app",
    repo: "https://github.com/Umar-ejaz15/Abdullah-Portfolio",
    image: "/projects/design-dynamo/cover.jpg",
    featured: false,
    summary: "A bold animated portfolio with glow typography and smooth scrolling.",
    features: ["GSAP animation", "Responsive layout"],
    stack: ["React", "Vite", "GSAP"],
  },
  {
    slug: "thirtysix-studio",
    name: "Thirtysix Studio",
    tagline: "Immersive agency site recreation",
    category: "Client work",
    year: "2024",
    url: "https://thirty-six-studio.vercel.app",
    repo: "https://github.com/Umar-ejaz15/thirty-six-studio",
    image: "/projects/thirtysix-studio/cover.jpg",
    featured: false,
    summary: "Canvas image-sequence animation and oversized type, built to learn motion on the web.",
    features: ["Canvas animation", "GSAP"],
    stack: ["Next.js", "GSAP", "Canvas"],
  },
  {
    slug: "finpay",
    name: "FinPay",
    tagline: "Fintech landing page",
    category: "SaaS",
    year: "2024",
    url: "https://fin-pay-psi.vercel.app",
    repo: "https://github.com/Umar-ejaz15/fin-pay",
    image: "/projects/finpay/cover.jpg",
    featured: false,
    summary: "Landing page for small-business invoicing and cash flow.",
    features: ["Responsive landing page"],
    stack: ["Next.js", "Tailwind CSS"],
  },
];

// Wins and events, in the order they happened.
export type Win = {
  title: string;
  place: string;
  date: string;
  result: string;
  detail: string;
  image: string;
  imageAlt: string;
  highlight?: boolean;
};

export const wins: Win[] = [
  {
    title: "DataFest 2025",
    place: "Islamabad, with the Pakistan Bureau of Statistics",
    date: "2025",
    result: "Represented MNSUAM",
    detail:
      "Competed with the MNSUAM team among 4,000+ data enthusiasts at Pakistan's national data festival.",
    image: "/events/datafest-2025.jpg",
    imageAlt: "MNSUAM team at DataFest 2025 in Islamabad",
  },
  {
    title: "AgriThon 2025",
    place: "University of Agriculture, Faisalabad",
    date: "2025",
    result: "1st position",
    detail:
      "Our Diabetes Mellitus E-Health Control System took the top spot. Organised by BIC UAF with support from the Asian Development Bank and CABI.",
    image: "/events/agrithon-2025.jpg",
    imageAlt: "Umer and Muhammad Aswad presenting the diabetes monitoring device at AgriThon",
    highlight: true,
  },
  {
    title: "VieroMind hackathon",
    place: "VieroMind",
    date: "2025",
    result: "Hired",
    detail:
      "Took part in the VieroMind hackathon and joined the team from it. Later received the Founding Engineer certificate.",
    image: "/events/vieromind-founding-engineer.jpg",
    imageAlt: "Umer receiving his Founding Engineer certificate at VieroMind",
  },
  {
    title: "Venture Spark",
    place: "MNS University of Agriculture, Multan",
    date: "Feb 2026",
    result: "1st prize, PKR 100,000",
    detail:
      "The same non-invasive diabetes monitor won the Agriculture & Food Security Venture Spark competition.",
    image: "/events/venture-spark-2026.jpg",
    imageAlt: "Team holding the first prize cheque at Venture Spark",
    highlight: true,
  },
  {
    title: "Entrevista 2026",
    place: "NCBA, Multan",
    date: "Feb 2026",
    result: "1st prize",
    detail:
      "A third first place for GLUCO-AGRI, our pain-free diabetes monitoring system powered by e-health technology.",
    image: "/events/entrevista-2026.jpg",
    imageAlt: "Team with the GLUCO-AGRI poster at Entrevista 2026",
    highlight: true,
  },
];

export const experience = [
  {
    role: "Founding Engineer",
    org: "VieroMind Foundation, Inc.",
    when: "Oct 2025 – now",
    where: "Lahore, part-time",
    points: [
      "Built the secure journal system and the backend behind it",
      "Built the React Native mobile app on the same backend",
      "Payment integration, plus email and analytics",
      "REST APIs in Node.js and Express serving 10,000+ requests a day, 40% faster after query work",
      "QA on web and mobile, and design fixes on Ravius",
    ],
  },
  {
    role: "Chief Technology Officer",
    org: "TechEon Partners",
    when: "Sep 2025 – now",
    where: "Remote",
    points: [
      "Built techeon.org from scratch: responsive, SEO-ready, conversion-focused",
      "Own the full stack, deployment and hosting",
      "Set the company's engineering standards",
    ],
  },
  {
    role: "Website Developer",
    org: "Leagun Technologies",
    when: "Sep 2025 – now",
    where: "Remote, contract",
    points: [
      "Took leagun.com from concept to launch, with the logo and branding",
      "On-page SEO, structured data and Google Search Console",
      "Pages load in under 2 seconds",
    ],
  },
  {
    role: "Co-builder",
    org: "Eplie, with Zain Ul Abdin",
    when: "Oct 2026 – now",
    where: "Remote",
    points: [
      "AI LinkedIn comment assistant: Chrome extension, web app and site",
      "Rebuilt the site in React, built the dashboard and the AI fallback chain",
      "CI, Cloudflare deploys and QA",
    ],
  },
  {
    role: "Technical Head",
    org: "Data Science Society MNSUAM",
    when: "Sep 2023 – now",
    where: "Multan",
    points: [
      "Led the society's AI and ML projects and model deployments",
      "Mentor members on data science and development",
      "Python, TensorFlow, scikit-learn, Pandas",
    ],
  },
  {
    role: "Frontend Developer",
    org: "Fiverr, freelance",
    when: "May 2024 – Nov 2025",
    where: "Remote",
    points: [
      "Landing pages, business sites and UI for clients",
      "React, Tailwind CSS and GSAP animation",
    ],
  },
];

export const skills = [
  { group: "Frontend & mobile", items: ["Next.js", "React", "React Native", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "REST APIs", "JWT / OAuth"] },
  { group: "Data, AI & Automations", items: ["Python", "RAG", "LLM APIs", "Workflow Automations", "Webhooks", "Pandas", "scikit-learn", "TensorFlow", "Power BI"] },
  { group: "Shipping", items: ["SEO", "Core Web Vitals", "Vercel", "Stripe", "PayPal", "Search Console"] },
];

// Everything else, from GitHub and Vercel.
export const archive = [
  { name: "Steam Games Analytics Dashboard", note: "Power BI semester project, Data Warehousing", year: "2026" },
  { name: "GPT SMAT", note: "AI task manager with Gemini, Zustand and TanStack Query", year: "2025", href: "https://github.com/Umar-ejaz15/GPT-Task" },
  { name: "AI Resume Builder", note: "React app with a Strapi backend", year: "2025", href: "https://github.com/Umar-ejaz15/Ai-resume-builder" },
  { name: "WebLLM chat", note: "AI chat application in the browser", year: "2025", href: "https://webllm-pi.vercel.app" },
  { name: "Data Science site", note: "Next.js site for the data science society", year: "2025", href: "https://data-dcience.vercel.app" },
  { name: "Ammar Saqib portfolio", note: "Client portfolio", year: "2025", href: "https://ammar-saqib.vercel.app" },
  { name: "Syed Ghulam portfolio", note: "Client portfolio", year: "2025", href: "https://syed-ghulam.vercel.app" },
  { name: "Faique Arshad portfolio", note: "Client portfolio", year: "2025", href: "https://faique-arshad.vercel.app" },
  { name: "Yasir Shahbaz portfolio", note: "Client portfolio", year: "2025", href: "https://yasir-shahbaz.vercel.app" },
  { name: "Zain marketer site", note: "Client portfolio", year: "2025", href: "https://zainmarketer.vercel.app" },
  { name: "Significo", note: "Animated agency landing page", year: "2025", href: "https://significo-silk.vercel.app" },
  { name: "Jointdevs", note: "Agency site with a blog backend", year: "2025", href: "https://jointdevs.vercel.app" },
  { name: "Employee Management System", note: "MERN CRUD app", year: "2025", href: "https://github.com/Umar-ejaz15/employee-management-system" },
  { name: "Fitness Exercise App", note: "React app on a fitness API", year: "2025", href: "https://github.com/Umar-ejaz15/Fitness-Exercise-App" },
  { name: "Site Manager", note: "Drive-style file management system", year: "2024", href: "https://site-manger.vercel.app" },
  { name: "Propmtopia", note: "AI prompt sharing app in Next.js and TypeScript", year: "2024", href: "https://github.com/Umar-ejaz15/propmtopia" },
  { name: "Solo Leveling", note: "Next.js fan web app", year: "2024", href: "https://github.com/Umar-ejaz15/solo-leveling" },
  { name: "Animated React web app", note: "Presentation designs with motion", year: "2024", href: "https://animated-react-js-web-app.vercel.app" },
  { name: "First portfolio", note: "Where it started", year: "2024", href: "https://umarmernstack.vercel.app" },
  { name: "TypeScript and Python series", note: "20+ small practice projects, shared on LinkedIn", year: "2024–25", href: "https://github.com/Umar-ejaz15?tab=repositories" },
];

// The story, told in chapters on the home and about pages.
export const chapters = [
  {
    year: "2023",
    title: "Data Science at MNSUAM",
    body: "Started a BS in Data Science at MNS University of Agriculture, Multan. Statistics, Pandas notebooks, and my first look at what clean data can do.",
    image: "/projects/census-dashboard/cover.jpg",
  },
  {
    year: "2024",
    title: "Hello, world. Hello, client.",
    body: "Learned React through Sheryians Coding School, shared 20+ TypeScript and Python practice projects in public, then completed my first Fiverr order as a MERN developer.",
    image: "/projects/finpay/cover.jpg",
  },
  {
    year: "2025",
    title: "Building for real teams",
    body: "Got hired out of the VieroMind hackathon, became CTO at TechEon, and shipped ZP Battle Zone, a full esports platform for YouTuber ZindabadPlays.",
    image: "/projects/zp-battle-zone/cover.jpg",
  },
  {
    year: "2025–26",
    title: "Three first places",
    body: "Our needle-free diabetes monitor GLUCO-AGRI won AgriThon at UAF, Venture Spark at MNSUAM and Entrevista at NCBA, while I served as Technical Head of the Data Science Society.",
    image: "/events/agrithon-2025.jpg",
  },
  {
    year: "Next",
    title: "Your project?",
    body: "10,000+ people follow along on LinkedIn, and I'm open to freelance work, startup roles and internships. The next chapter could be the thing you need built.",
    image: "/projects/slidy/cover.jpg",
  },
];

export const numbers = [
  { value: 58, suffix: "", label: "projects deployed on Vercel" },
  { value: 125, suffix: "", label: "public repositories on GitHub" },
  { value: 3, suffix: "", label: "first places in competitions" },
  { value: 10, suffix: "K+", label: "followers on LinkedIn" },
];

// How a project runs. This is a real sequence, so it is numbered.
export const process = [
  { step: "Understand", body: "A short call about the business, the visitors and what a win looks like. I check the current site's speed and search visibility first." },
  { step: "Design", body: "Page structure and copy before pixels, then a design in the browser so you see the real thing early." },
  { step: "Build", body: "Next.js, a clean backend, auth and payments where needed. Every page is tested on a mid-range phone." },
  { step: "Ship and measure", body: "Deploy on Vercel, connect Search Console and analytics, then fix what the numbers show." },
];

export const glucoAgri = {
  name: "GLUCO-AGRI",
  what: "A non-invasive diabetes monitoring device powered by e-health technology. It checks glucose without needles, and records location and food habits so regional diet patterns can be linked to sugar levels.",
  supervisor: "Dr. Aamir Hussain, PhD",
  team: ["Umer Ejaz", "Muhammad Aswad", "Noor"],
  core: ["Attiq ur Rehman", "Gulshair", "Bilal Hussain", "Zaeem Aslam"],
};

export const stackFlat = [
  "Next.js", "React", "React Native", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Tailwind CSS",
  "GSAP", "Three.js", "Python", "Pandas", "scikit-learn", "Power BI", "Vercel", "Stripe", "SEO",
];

export const resumeUrl = "/resume/Umer-Ejaz-Resume.pdf";

export type PricingTier = {
  id: string;
  name: string;
  badge?: string;
  price: string;
  unit: string;
  timeline: string;
  summary: string;
  features: string[];
  proof: { name: string; slug: string };
  ctaLabel: string;
  highlighted?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "website",
    name: "Business Website",
    price: "$450",
    unit: "starting at",
    timeline: "5–7 days",
    summary:
      "A fast, SEO-ready site built in real code that explains what you do in one screen and turns visitors into leads.",
    features: [
      "Custom Next.js & Tailwind build (no templates)",
      "Mobile-first layout tested on real devices",
      "On-page SEO, structured data & Search Console",
      "Lead form, analytics & fast Vercel deployment",
      "100% source code ownership from day one",
    ],
    proof: { name: "Leagun Technologies", slug: "leagun" },
    ctaLabel: "BOOK A WEBSITE",
  },
  {
    id: "saas-mvp",
    name: "Web App & SaaS MVP",
    badge: "Most popular",
    price: "$1,500",
    unit: "starting at",
    timeline: "2–4 weeks",
    summary:
      "End-to-end product engineering for founders: authentication, database, payments, dashboards and production deploy.",
    features: [
      "Full-stack Next.js, Node.js & PostgreSQL / MongoDB",
      "Role-based auth, user & admin dashboards",
      "Stripe, PayPal, JazzCash or custom checkout",
      "Clean REST APIs tuned for speed & reliability",
      "14 days of post-launch fixes and handover",
    ],
    proof: { name: "VieroMind", slug: "vieromind" },
    ctaLabel: "BUILD MY MVP",
    highlighted: true,
  },
  {
    id: "ai-automation",
    name: "AI & Automations",
    price: "$800",
    unit: "starting at",
    timeline: "1–2 weeks",
    summary:
      "Custom AI workflows, RAG assistants grounded in your own data, and automations that cut repetitive manual work.",
    features: [
      "RAG chat & search over your company docs or data",
      "Automated lead, email, CRM & webhook workflows",
      "LLM integrations with fallback & guardrails",
      "Web dashboard or Chrome extension interface",
      "Full setup docs + Loom walkthrough video",
    ],
    proof: { name: "Ask Datok", slug: "datok" },
    ctaLabel: "AUTOMATE MY WORKFLOW",
  },
];

export const pricingRetainer = {
  name: "Monthly Engineering Partner",
  badge: "For teams & agencies",
  price: "$1,200",
  unit: "/ month",
  timeline: "Ongoing · cancel anytime",
  summary:
    "Dedicated weekly shipping for startups and agencies that need new features, React Native mobile work, AI integrations, or continuous speed & SEO improvements without hiring full-time.",
  features: [
    "Weekly shipped PRs across web, mobile & AI",
    "Direct async updates on Slack, WhatsApp or LinkedIn",
    "Priority bug fixes, QA & Core Web Vitals upkeep",
    "No long-term lock-in. Pause or cancel any month",
  ],
  proof: { name: "TechEon Partners", slug: "techeon" },
};

export const pricingAddons = [
  {
    name: "Speed & SEO Audit",
    price: "$150",
    timeline: "48 hours",
    note: "Core Web Vitals report on a mid-range phone, indexing & metadata check, plus a prioritized fix list (or quick fixes applied).",
  },
  {
    name: "React Native Mobile App",
    price: "From $1,200",
    timeline: "2–4 weeks",
    note: "Cross-platform iOS & Android app connected to your existing backend and auth, built on the same workflow used for VieroMind.",
  },
  {
    name: "Desktop & Internal Tools",
    price: "From $700",
    timeline: "1–2 weeks",
    note: "Custom desktop utilities, admin panels, and data dashboards that replace messy spreadsheets for your operations team.",
  },
];

export const pricingFaqs = [
  {
    q: "How do payments work?",
    a: "Fixed-scope builds are split 50% upfront to lock in your slot and 50% right before final handover and deployment. For larger builds over $2,500, we split into three clear milestones.",
  },
  {
    q: "Are these prices final or estimates?",
    a: "They are honest starting points so you know the ballpark before we talk. After a quick 15-minute chat about your scope, you get a single fixed price in writing with no surprise hourly bills.",
  },
  {
    q: "Do I own the code and accounts?",
    a: "100% yes. Everything is pushed to your GitHub repository and deployed to your own Vercel, Cloudflare, or cloud account once completed.",
  },
  {
    q: "What if I only need a small fix or aren't sure what to pick?",
    a: "Message me on LinkedIn or send an email with what you're trying to build and your rough budget. I'll tell you the simplest path, even if that's just a quick audit first.",
  },
];
