// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Umer Ejaz",
  handle: "Umar-ejaz15",
  role: "Next.js & MERN developer",
  location: "Multan, Pakistan",
  pitch:
    "I build fast, SEO-ready websites and web apps for startups and growing businesses, so the people who find you can actually become customers.",
  now: [
    { title: "Founding Engineer, backend", org: "VieroMind", href: "https://vieromind-mood-tracking.vercel.app" },
    { title: "CTO", org: "TechEon Partners", href: "https://www.techeon.org" },
    { title: "President", org: "Data Science Society MNSUAM" },
  ],
  email: "umarejaz132@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/umerejazdev/",
    github: "https://github.com/Umar-ejaz15",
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
      "A mental-wellbeing app built for VieroMind: users log how they feel, spot patterns and triggers, and get personalised AI insights every day.",
    features: [
      "Daily mood logging with emoji scale",
      "Pattern and trigger detection",
      "Personalised AI insights",
      "Light and dark themes",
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
      "A dark, product-first e-commerce store for speed, control and hybrid mouse pads, with a 3D hero product and a full shopping flow.",
    features: [
      "3D product hero",
      "Cart, wishlist and account",
      "Category shopping and search",
      "Theme toggle",
      "State handled with Zustand stores",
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
      "Habit tracking without the guilt: one tap marks the day, and streaks plus daily, weekly, monthly and yearly insights build themselves.",
    features: [
      "One-tap daily marks",
      "Streaks and multi-range insights",
      "Printable journal summaries",
      "Try-it-here demo on the landing page",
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
      "An e-commerce store for a new Pakistani fashion label with collections, wishlist and a checkout that supports JazzCash, bank transfer and cash on delivery.",
    features: [
      "Collections and new arrivals",
      "Cart, wishlist and accounts",
      "JazzCash, bank transfer and COD checkout",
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
    role: "Founding Engineer, backend",
    org: "VieroMind Foundation, Inc.",
    when: "Oct 2025 – now",
    where: "Lahore, part-time",
    points: [
      "Backend systems serving 10,000+ API requests a day",
      "Cut response times by 40% with query optimisation",
      "REST APIs in Node.js and Express, JWT and OAuth auth",
      "Payment, email and analytics integrations",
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
      "Designed and shipped the league website, logo and branding",
      "On-page SEO, structured data and Google Search Console",
      "Pages load in under 2 seconds",
    ],
  },
  {
    role: "President (2026–27), previously Technical Head",
    org: "Data Science Society MNSUAM",
    when: "Sep 2023 – now",
    where: "Multan",
    points: [
      "Elected President for the 2026–27 term: workshops, hackathons and technical sessions",
      "As Technical Head, led the society's AI and ML projects and deployments",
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
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "REST APIs", "JWT / OAuth"] },
  { group: "Data", items: ["Python", "Pandas", "scikit-learn", "TensorFlow", "Power BI"] },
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
    body: "Our needle-free diabetes monitor GLUCO-AGRI won AgriThon at UAF, Venture Spark at MNSUAM and Entrevista at NCBA. I also became President of the Data Science Society.",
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
  "Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "Tailwind CSS",
  "GSAP", "Three.js", "Python", "Pandas", "scikit-learn", "Power BI", "Vercel", "Stripe", "SEO",
];

export const resumeUrl = "/resume/Umer-Ejaz-Resume.pdf";
