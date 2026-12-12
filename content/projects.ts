import type { ArchLayer } from "@/components/project/architecture-diagram";
import { extras, type FlowStep } from "./project-extras";

export type ProjectCategory = "internship" | "personal";

export type Project = {
  no: string;
  slug: string;
  title: string;
  /** Short kind label shown under the title, e.g. "AI Platform · Web App" */
  type: string;
  description: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  keyFeatures?: string[];
  archLayers?: ArchLayer[];
  /** Step-by-step user journey ("How it works"). */
  flow?: FlowStep[];
  stack: string[];
  image: string;
  /** Phone screenshots shown next to the desktop one (optional). */
  mobileShots?: { src: string; alt: string }[];
  ghLink: string;
  demoLink?: string;
  featured: boolean;
  category: ProjectCategory;
};

const base: Project[] = [
  {
    no: "001",
    slug: "recruitai",
    title: "RecruitAI",
    type: "AI Platform · Hiring Web App",
    description:
      "An AI recruitment platform with two dashboards. Candidates analyse their CV, see matching jobs, apply and track their status; HR runs the whole process from shortlist to onboarding. AI scores are suggestions, never decisions.",
    problem:
      "Companies needed a faster, more objective way to screen incoming resumes than manual review, and applicants had no way to know how well their CV matched a role before applying or where their application stood afterwards.",
    approach:
      "Built during the Winnicode internship as a Next.js 16 frontend with Supabase Auth and a self-built Express backend in a separate repo that runs the AI and business logic. The frontend only displays data and sends requests with the user's session token, and a proxy guards every route by role.",
    outcome:
      "A platform where candidates get an ATS score, suggestions and matching jobs, and HR manages jobs, applicants, interviews, offers and onboarding in one place, with a role-protected, accessible and SEO-ready interface.",
    keyFeatures: [
      "Two roles with their own dashboards: candidates and HR, chosen at sign-up with email or Google",
      "AI CV analysis from a PDF: ATS score and suggestions, for accounts with a verified email",
      "Matching jobs with a CV-to-job score, applications with status history, and manual review requests for rejected ones",
      "Candidate calendar for interviews, including picking from slots offered by HR",
      "HR job management, applicant table that becomes cards on small screens, status changes, CSV export, bulk actions, tags and notes",
      "Talent pool, interview scheduling with a rich-text editor, calendar and analytics charts",
      "Offer letters and onboarding documents generated as PDF and sent by email, with candidates accepting through a tokenised link with no login",
      "HR chatbot that sends aliases, not real names, to the AI provider",
      "Public job board, company profiles and blog, with canonical URLs, sitemap, JSON-LD and noindex on private pages",
      "Light and dark themes with automatically checked contrast, responsive from phone to desktop",
    ],
    archLayers: [
      { label: "Next.js 16 Client", sublabel: "candidate & HR dashboards" },
      { label: "Express API", sublabel: "separate backend repo" },
      { label: "AI analysis", sublabel: "CV score & matching" },
      { label: "Supabase", sublabel: "auth & data" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Express.js", "Zod", "Recharts"],
    image: "/projects/recruitai-home.webp",
    mobileShots: [
      {
        src: "/projects/recruitai-mobile-1.webp",
        alt: "RecruitAI on a phone: AI scores, people decide, with cards for CV analysis, job matching and HR tools",
      },
      {
        src: "/projects/recruitai-mobile-2.webp",
        alt: "RecruitAI on a phone: the job board with search, type filters, sorting and a Frontend Developer opening with Details and Apply Now buttons",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/Frontend-Recruit-ai",
    demoLink: "https://frontend-recruit-ai.vercel.app/",
    featured: true,
    category: "internship",
  },
  {
    no: "002",
    slug: "rwconnect",
    title: "RWConnect",
    type: "Civic Platform · Web App",
    description:
      "One app for a whole neighbourhood (RW): announcements, events, resident aspirations, polls, cash records and incident reports. Built with Next.js 16, React 19 and Supabase, with row-level security and optional AI suggestions.",
    problem:
      "Neighbourhood information was scattered across WhatsApp groups and paper notices, so residents missed announcements and had no clear way to raise issues, vote or follow what the committee did.",
    approach:
      "Next.js Server Actions validate every input with Zod and talk to Supabase, where Row Level Security enforces who may do what — not just the interface. Database triggers create notifications, an email outbox with retries delivers them, and optional AI only suggests, never changes anything.",
    outcome:
      "A role-based platform for residents, RT heads, RW officers and admins where every announcement, poll and aspiration reaches the right people, and authority is limited to each RT.",
    keyFeatures: [
      "Sign-up with approval: new residents wait for the RT head or RW officers, and rejected accounts cannot log in",
      "Announcements with photos for the whole RW or a single RT, with notifications and optional email",
      "Event calendar with automatic change and cancellation notices, always in WIB",
      "Aspirations: residents post issues, support each other and track status; RT heads can escalate to the RW",
      "Anonymous polls whose results appear only after you vote or the poll ends",
      "Cash records per RT and for the RW, plus incident reports (births, deaths, newcomers, moves) visible only to the reporter, RT head and officers",
      "Statistics for officers and optional AI helpers: summaries, categories, draft replies and an Ask Assistant for residents, with personal data masked first",
      "Email outbox with retries and unsubscribe links, light and dark themes, tested with Vitest",
    ],
    archLayers: [
      { label: "Next.js 16", sublabel: "Server Components" },
      { label: "Server Actions", sublabel: "Zod validation" },
      { label: "Supabase", sublabel: "Postgres + RLS + Auth" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Zod", "Vitest"],
    image: "/projects/rwconnect-home.webp",
    mobileShots: [
      {
        src: "/projects/rwconnect-mobile-1.webp",
        alt: "RWConnect on a phone: the hero reading Satu tempat untuk seluruh warga, with Daftar gratis and Masuk buttons",
      },
      {
        src: "/projects/rwconnect-mobile-2.webp",
        alt: "RWConnect on a phone: the aspirations list with status filters, three reports and a chart of aspirations per category",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/RW-Connect-2.0",
    demoLink: "https://rw-connect-2-0.vercel.app/",
    featured: true,
    category: "internship",
  },
  {
    no: "003",
    slug: "learncheck",
    title: "LearnCheck!",
    type: "EdTech · AI Quiz Platform",
    description:
      "A mini learning site where students read short lessons, take AI-written formative quizzes and practise the concepts they got wrong. Built for the Asah programme, led by Dicoding with Accenture.",
    problem:
      "Learners finish a lesson without knowing what they actually understood, and generic quizzes either repeat the same questions or cost too much to generate with AI for every attempt.",
    approach:
      "A React 19 + Vite client talks to an Express 5 API. Lessons are Markdown files whose headings are the concepts being tested. Gemini writes validated questions, falls back to a backup model and then Groq, and every question lands in a shared Upstash Redis bank so users get unseen ones and AI cost stays low.",
    outcome:
      "A learning platform that tracks weak concepts per learner, points back to the exact section to re-read, schedules spaced reviews and can be embedded in another site. It was the capstone I finished as Top Graduate with 95/100.",
    keyFeatures: [
      "Three levels (Easy, Medium, Hard) with 3 questions per attempt, single and multiple answer with partial credit",
      "Feedback on every option and up to 2 adaptive hints per question that never reveal the answer",
      "Weak-concept detection, a Practice level and Leitner spaced review after 1, 3, 7, 14 and 30 days",
      "Ask AI about a single question, and report bad questions: 3 different reporters quarantine one",
      "Notes to quiz: paste your own notes (600 to 12,000 characters) and get a quiz from them",
      "AI fallback chain (Gemini, backup Gemini, Groq) with validated output and retries",
      "Shared question bank so each learner sees unseen questions and AI cost stays down",
      "Embeddable with embed.js and a versioned postMessage protocol that auto-resizes the iframe",
      "Light and dark themes, adjustable text, read-aloud, Redis rate limits, Joi validation and axe-core accessibility tests",
    ],
    stack: ["React 19", "Vite", "Redux Toolkit", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js", "Upstash Redis", "Gemini API", "Groq", "Joi"],
    image: "/projects/learncheck-home.webp",
    mobileShots: [
      {
        src: "/projects/learncheck-mobile-1.webp",
        alt: "LearnCheck! on a phone in dark mode: the Dasar Web class page with a code illustration and a class progress card showing 13%",
      },
      {
        src: "/projects/learncheck-mobile-2.webp",
        alt: "LearnCheck! on a phone in dark mode: question 1 of 3 about HTML attributes with a multiple-answer choice list",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack",
    featured: true,
    category: "internship",
  },
  {
    no: "004",
    slug: "ai-gen-app",
    title: "AIGen",
    type: "Generative AI · SaaS",
    description:
      "An AI writer for everyday content: blog posts, Instagram captions, email replies, product descriptions and code help. Pick a tool, type a few words, get a finished draft. Built with Next.js, React, MongoDB, Clerk and Stripe.",
    problem:
      "People who write a little every day — bloggers, shop owners, social media managers, freelancers — often get stuck on a blank page, and prompting an AI well is a skill of its own.",
    approach:
      "Every tool is a single short form with a built-in instruction behind it, sent to Google Gemini through a Next.js route handler. Drafts land in an editor and a searchable history in MongoDB, Clerk handles sign-in, and Stripe powers the Pro plan.",
    outcome:
      "A bilingual (EN/ID) SaaS with 18 ready-made tools, a no-account playground, a free word quota and a Pro plan without limits.",
    keyFeatures: [
      "18 ready-made tools: blog, Instagram, email and SMS replies, product copy, grammar check and code help",
      "No-account playground to try it in seconds",
      "Editor and history: edit a draft before copying, then search, reopen or delete it later",
      "English (/) and Indonesian (/id) on separate URLs so both versions can be indexed",
      "Free and Pro plans with Stripe checkout and customer portal",
      "Public tool pages with SEO: metadata, hreflang, structured data, sitemap and dynamic Open Graph images",
      "Light and dark themes, responsive from 360px, respects reduced motion",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Clerk", "Stripe", "Gemini API"],
    image: "/projects/aigen-home.webp",
    mobileShots: [
      {
        src: "/projects/aigen-mobile-1.webp",
        alt: "AIGen on a phone: the hero with a prompt box for a new blog post and a draft being written below it",
      },
      {
        src: "/projects/aigen-mobile-2.webp",
        alt: "AIGen on a phone: the Blog Content tool with a title field, a Write it button and an editable draft area",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/AI-Gen-App-2.0",
    demoLink: "https://ai-gen-app-2-0.vercel.app/",
    featured: true,
    category: "personal",
  },
  {
    no: "005",
    slug: "ai-mock-interview",
    title: "AI Mock Interview",
    type: "Generative AI · Voice App",
    description:
      "Practice job interviews out loud with an AI interviewer. Upload a resume or paste a job description, answer by voice or text, and get scored from the transcript of what you actually said. Built with Next.js 16, Supabase and the Vercel AI SDK.",
    problem:
      "Job seekers and fresh graduates get nervous before real interviews and have no safe place to practise with questions tailored to their own resume.",
    approach:
      "The server reads the resume, masks personal data and asks the AI for tailored questions plus ideal answers. An interviewer called Alex speaks each question with browser voice, every turn is saved in Supabase under row-level security, and feedback is scored from that real transcript with Zod-validated output and an automatic Gemini/Groq fallback.",
    outcome:
      "A bilingual practice loop where you speak, get follow-up questions, and finish with 1–10 scores for four skills and advice you can act on, all based on the real transcript.",
    keyFeatures: [
      "Questions from a resume (PDF or DOCX) or a pasted job description, in English or Bahasa Indonesia, with 5, 8 or 10 questions and three difficulty levels",
      "Alex, a spoken AI interviewer with a 2D avatar whose mouth moves, asking short follow-up questions",
      "Answer by voice (browser speech recognition with a Groq Whisper fallback) or by typing",
      "Feedback scored from the real transcript: technical knowledge, communication, problem solving and relevance, with a radar chart and per-question breakdown",
      "Practice again with the same questions in a new session, keeping earlier scores for comparison",
      "Privacy by design: emails, phone numbers and links are masked before reaching the AI, resumes stay in a private bucket, and every table is protected by row-level security",
      "Automatic AI provider fallback, per-user rate limits and Zod-validated AI output",
      "Animated landing page, SEO, English/Indonesian and light/dark themes without flicker, covered by Vitest tests",
    ],
    archLayers: [
      { label: "Next.js 16", sublabel: "Server Components · voice UI" },
      { label: "Route Handlers", sublabel: "auth · rate limit · Zod" },
      { label: "Supabase + AI SDK", sublabel: "Postgres RLS · Gemini/Groq" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Vercel AI SDK", "Zod", "Vitest"],
    image: "/projects/mockinterview-home.webp",
    mobileShots: [
      {
        src: "/projects/mockinterview-mobile-1.webp",
        alt: "AI Mock Interview on a phone: Upload a resume, get your questions, with sample question cards for introduction, technical and behavioral topics",
      },
      {
        src: "/projects/mockinterview-mobile-2.webp",
        alt: "AI Mock Interview on a phone: the AI interviewer avatar in a live session showing the current question and an answers 3 of 8 counter",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/AI-Mock-interview-2.0",
    demoLink: "https://ai-mock-interview-20.vercel.app/",
    featured: true,
    category: "personal",
  },

  {
    no: "006",
    slug: "real-time-stock-market-app",
    title: "RTStock",
    type: "Fintech · Market Dashboard",
    description:
      "Follow stocks, crypto and forex in one place: live prices, interactive charts, market news and a daily email brief. Built with Next.js, React, MongoDB, Better Auth and Inngest.",
    problem:
      "Following the market usually means juggling five tabs for prices, charts, news and a watchlist, with no summary of what matters to you.",
    approach:
      "TradingView widgets draw the charts and heatmaps, Finnhub supplies symbol search, company profiles and news, and Better Auth with MongoDB keeps accounts and watchlists. Inngest jobs ask Gemini to write personal welcome and daily-brief emails, sent through Nodemailer.",
    outcome:
      "One calm, terminal-style screen for prices, charts and news, plus a daily email about the companies you follow.",
    keyFeatures: [
      "Sign-up with Better Auth that captures investment goals, risk tolerance and favourite industries",
      "Dashboard with a scrolling ticker, sector heatmap, global market summary and popular stocks",
      "A page for every symbol: candlestick chart, technical analysis, company profile and fundamentals",
      "Symbol search with debounce and keyboard shortcuts, powered by Finnhub",
      "Watchlist that also decides which news goes into your daily email",
      "Market news timeline and a 24-hour crypto screener and heatmap",
      "Automated emails: a personalised welcome and a daily news summary written with Gemini via Inngest",
      "Dark and light themes, reduced-motion support, plus SEO with JSON-LD, sitemap and Open Graph images",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Better Auth", "Inngest", "Gemini API"],
    image: "/projects/rtstock-home.webp",
    mobileShots: [
      {
        src: "/projects/rtstock-mobile-1.webp",
        alt: "RTStock on a phone: the hero reading Watch the market move in real time, with Get started and Explore markets buttons",
      },
      {
        src: "/projects/rtstock-mobile-2.webp",
        alt: "RTStock on a phone: a market ticker above an interactive Apple Inc. price chart and the stock heatmap",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/Rt-Stock-2.0",
    demoLink: "https://rt-stock-2-0.vercel.app/",
    featured: true,
    category: "personal",
  },
  {
    no: "007",
    slug: "the-wild-oasis",
    title: "The Wild Oasis",
    type: "Internal Tool · Hotel Dashboard",
    description:
      "A staff-only dashboard for a small cabin hotel: bookings, a day-by-day timeline, check-in and check-out, cabins, guests and an optional read-only AI assistant. Built with Next.js 15, React 19 and MongoDB.",
    problem:
      "Front-desk staff needed one place to take bookings, check guests in and out and see what needs action today, without spreadsheets or manual reports.",
    approach:
      "Route handlers check the session, validate input with Zod and run every price, night count and date-conflict rule on the server. TanStack Query keeps screens in sync, Auth.js gives staff and admin roles, and the Gemini assistant can only call read-only tools.",
    outcome:
      "A warm, status-coloured dashboard where staff see late check-outs, unpaid arrivals and quiet dates at a glance, and managers control prices, staff accounts and the activity log.",
    keyFeatures: [
      "Staff accounts with admin and staff roles; no public sign-up, and deactivated users are blocked immediately",
      "Bookings: create, search, filter, cancel, delete with Undo and export to CSV, with prices and date conflicts always computed on the server",
      "Timeline of every cabin day by day, with quick actions on each booking bar",
      "Four-step check-in (guest, extras, payment, confirm) with a warning when the arrival is not today",
      "Cabins with today's status, photos, discounts, duplicate and archive, plus a searchable guest list with history",
      "Dashboard with KPIs, sales versus the previous period, today's arrivals and what needs action",
      "Optional read-only AI assistant: ask in plain words and get a short answer with the rows behind it, plus a weekly report and price suggestions",
      "Command palette (Ctrl+K), admin activity log, light and dark themes, responsive from phone to desktop",
    ],
    stack: ["Next.js 15", "React 19", "MongoDB", "Auth.js", "TanStack Query", "Zod", "Styled Components", "Cloudinary"],
    image: "/projects/oasis-home.webp",
    mobileShots: [
      {
        src: "/projects/oasis-mobile-1.webp",
        alt: "The Wild Oasis on a phone: the cabin timeline for 14 days with colour-coded booking bars and a legend",
      },
      {
        src: "/projects/oasis-mobile-2.webp",
        alt: "The Wild Oasis on a phone: a booking detail for Khadija Ahmed with Check in and Draft message buttons, a price summary and balance due",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/The-wild-oasis-Internal-2.0",
    demoLink: "https://the-wild-oasis-internal-20.vercel.app/",
    featured: true,
    category: "personal",
  },
  {
    no: "008",
    slug: "cat-thread",
    title: "Cat Thread",
    type: "Discussion Forum · Web App",
    description:
      "A web-based discussion forum app, built for the React Developer Expert certification at Dicoding Indonesia.",
    keyFeatures: [
      "User authentication using the Dicoding API",
      "Create, read, and reply to discussion threads",
      "State management with Redux Toolkit & persistence",
      "Responsive UI with Tailwind CSS",
      "Unit, integration, and E2E testing",
      "Fast build & development using Vite",
    ],
    stack: ["React", "Redux Toolkit", "Vite", "Tailwind CSS"],
    image: "/projects/cat-thread.webp",
    ghLink: "https://github.com/Alfin123-stack/cat-thread",
    demoLink: "https://forum-discussion-six.vercel.app",
    featured: true,
    category: "personal",
  },
  {
    no: "009",
    slug: "fast-react-pizza",
    title: "Fast React Pizza",
    type: "Ordering App · Web App",
    description:
      "An online pizza ordering app: pick a pizza, take off what you don't like, add what you do, and pay when it arrives. Browse a 24-pizza, 16-drink menu with search, filters, favourites and priority delivery.",
    keyFeatures: [
      "Menu of 24 pizzas and 16 drinks with search by name or ingredient, sorting and filters",
      "Grid and list views, plus favourites and a compare button on every pizza",
      "Customise any pizza from the cart: take off or add ingredients",
      "Chef's picks and sold-out badges so you know what is available",
      "Animated “belt” carousel of today's pizzas with pause and arrow controls",
      "Group ordering: build one order for the whole table",
      "Priority delivery in about 20 minutes, and pay when the pizza arrives",
      "Responsive layout from phone to desktop",
    ],
    stack: ["Next.js", "React"],
    image: "/projects/pizza-home.webp",
    mobileShots: [
      {
        src: "/projects/pizza-mobile-1.webp",
        alt: "Fast React Pizza on a phone: today's menu as a belt of pizzas with a Sold out badge and carousel controls",
      },
      {
        src: "/projects/pizza-mobile-2.webp",
        alt: "Fast React Pizza on a phone: the menu page with Pizzas and Drinks tabs, search, sorting, filters and pizza cards with prices",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/fast-pizza-next",
    demoLink: "https://fast-pizza-next.vercel.app/",
    featured: false,
    category: "personal",
  },
  {
    no: "010",
    slug: "world-wise",
    title: "World Wise",
    type: "Travel Tracker · Full-stack App",
    description:
      "A travel journal on an interactive map — click anywhere to log a city and it is grouped by country, trip and year. Built with Next.js 14, MongoDB and real authentication.",
    keyFeatures: [
      "Click anywhere on the map to save a city — name, country and flag fill in automatically",
      "Cities grouped by country, with multi-city trips and route previews on the map",
      "Stats panel (cities, countries, per-continent breakdown) and live weather for each city",
      "Real authentication: bcrypt-hashed passwords and JWT sessions in httpOnly cookies",
      "Data synced to MongoDB with optimistic updates, so the UI feels instant",
      "Dark & light themes, responsive with a swipeable bottom sheet on phones",
    ],
    stack: ["Next.js 14", "React", "MapLibre GL", "MapTiler", "MongoDB", "Tailwind CSS"],
    image: "/projects/world-wise-home.webp",
    mobileShots: [
      {
        src: "/projects/world-wise-mobile-1.webp",
        alt: "World Wise on a phone: full-screen dark map of London with a saved city pin and map controls",
      },
      {
        src: "/projects/world-wise-mobile-2.webp",
        alt: "World Wise on a phone in light mode: map on top and a bottom sheet listing saved cities",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/World-wise",
    demoLink: "https://world-wise.vercel.app",
    featured: false,
    category: "personal",
  },
  {
    no: "011",
    slug: "yelp-camp",
    title: "Yelp-Camp",
    type: "Listings · Full-stack App",
    description:
      "A full-stack campground discovery app — search and sort on an interactive map, save favorites, write reviews and list your own site, with Passport.js auth and Cloudinary image uploads.",
    keyFeatures: [
      "Search campgrounds by city or region, sort results and explore them on an interactive MapTiler map",
      "Campground pages with photos, price per night, reviews, favorites and share",
      "Full CRUD: owners create, edit and delete their own listings, with image uploads via Cloudinary",
      "Secure authentication & authorization with persistent sessions",
      "Strong security & validation (Joi, XSS & NoSQL injection protection)",
    ],
    stack: ["Node.js", "Passport.js", "Cloudinary"],
    image: "/projects/yelp-camp-home.webp",
    mobileShots: [
      {
        src: "/projects/yelp-camp-mobile-1.webp",
        alt: "Yelp-Camp on a phone: campground list with search, sort and an interactive map",
      },
      {
        src: "/projects/yelp-camp-mobile-2.webp",
        alt: "Yelp-Camp on a phone: campground detail page with photo, price and review button",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/Yelp-Camp",
    demoLink: "https://yelp-camp-puce-six.vercel.app",
    featured: false,
    category: "personal",
  },
  {
    no: "012",
    slug: "restaurant-app",
    title: "Restoo",
    type: "Restaurant Discovery · Full-stack PWA",
    description:
      "A pixel-flavoured restaurant discovery app — find what is open right now, spin the gacha when you cannot decide, and keep your favorites even offline. Built with Next.js 16, MongoDB and an optional AI assistant.",
    keyFeatures: [
      "Search and filters (open now, price, rating, halal, Wi-Fi…) kept in the URL so results can be shared",
      "MapLibre map with clusters, plus a near-me search using MongoDB $geoNear",
      "Live open / closed status computed from opening hours, and a gacha that picks a random place",
      "Reviews without login, protected by Zod validation, HTML sanitizing, a honeypot and a rate limit",
      "Favorites and collections stored on-device in IndexedDB — synced between tabs and usable offline",
      "Optional AI (Gemini): turn “cheap halal place open now” into filters; always works in keyword mode",
      "Installable PWA with light and dark pixel-art themes, accessible by default",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "MapLibre GL", "IndexedDB", "PWA"],
    image: "/projects/restoo-home.webp",
    mobileShots: [
      {
        src: "/projects/restoo-mobile-1.webp",
        alt: "Restoo on a phone: pixel-art night scene with the headline and buttons to show what is open now or roll the gacha",
      },
      {
        src: "/projects/restoo-mobile-2.webp",
        alt: "Restoo on a phone: foods page with a grid of pixel-styled recipe photos",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/restoo",
    demoLink: "https://restoo-2-0.vercel.app/",
    featured: false,
    category: "personal",
  },
  {
    no: "013",
    slug: "use-popcorn",
    title: "Popcorn",
    type: "Movies & TV · Next.js App",
    description:
      "Search movies and TV series, check age ratings, seasons and runtimes, rate what you watch and keep a personal list. Built with Next.js 16, TypeScript, Tailwind CSS and the TMDB API, in English and Indonesian.",
    keyFeatures: [
      "Combined movie and TV search with live suggestions, keyboard navigation and All / Movies / TV tabs",
      "Browse with age-group and genre filters, sorting and pagination — every filter is a real, crawlable link",
      "Detail pages with age rating (Kids / Teens / Adults), runtime, cast, trailer, where to watch and recommendations",
      "TV seasons with episodes loaded on demand, 20 per page with episode-range chips",
      "Personal “My list” with your ratings and stats, stored in the browser",
      "English and Indonesian on separate URLs (hreflang), plus light, dark and system themes with no flash",
      "SEO built in: per-page metadata, JSON-LD, sitemap and dynamic Open Graph images",
    ],
    stack: ["Next.js 16", "React", "TypeScript", "Tailwind CSS", "TMDB API"],
    image: "/projects/popcorn-home.webp",
    mobileShots: [
      {
        src: "/projects/popcorn-mobile-1.webp",
        alt: "Popcorn on a phone in dark mode: rails of popular movies and TV series with a floating navigation bar",
      },
      {
        src: "/projects/popcorn-mobile-2.webp",
        alt: "Popcorn on a phone: Godzilla Minus One detail page with rating, age badge, runtime and synopsis",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/pop-corn-2.0",
    demoLink: "https://pop-corn-2-0.vercel.app/",
    featured: false,
    category: "personal",
  },
  {
    no: "014",
    slug: "alinea",
    title: "Alinea",
    type: "Book Discovery · Full-stack App",
    description:
      "Found a book on TikTok or Instagram? Check its synopsis, genre and rating on Alinea before you commit. Built with Next.js 16, MongoDB, and Google Books with an Open Library fallback.",
    keyFeatures: [
      "Search and browse with genre tabs, curated collections and free-text queries",
      "Book detail pages with synopsis, author, publisher, page count, rating and related books",
      "Mood tags derived automatically from categories, plus a reading-time estimate from page count",
      "Real reader ratings from Hardcover, falling back to Google Books ratings",
      "Automatic data fallback to Open Library when Google Books fails (quota, 429/403, network)",
      "Command palette (Ctrl/⌘ + K) with debounce and keyboard navigation",
      "Custom authentication: bcrypt-hashed passwords and JWT sessions in httpOnly cookies",
      "Light, dark and system themes, Indonesian and English, fully responsive",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Google Books API", "Framer Motion"],
    image: "/projects/alinea-home.webp",
    mobileShots: [
      {
        src: "/projects/alinea-mobile-1.webp",
        alt: "Alinea on a phone: a grid of book covers with ratings and mood tags under the floating navigation pill",
      },
      {
        src: "/projects/alinea-mobile-2.webp",
        alt: "Alinea on a phone: The Atomic Habits Workbook detail page with cover, author, mood tags and categories",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/alinea",
    demoLink: "https://alinea-theta.vercel.app/",
    featured: false,
    category: "personal",
  },
  {
    no: "015",
    slug: "livedocs",
    title: "LiveDocs",
    type: "Collaborative Editor · Full-stack App",
    description:
      "A self-hostable mini Google Docs: write together in real time, comment in threads, restore versions and share by email. Built with Next.js 16, Lexical, Liveblocks, Auth.js and MongoDB, with its own design system.",
    problem:
      "Teams editing a document take turns, lose track of who changed what, and rely on tools that tie sharing to accounts and vendors.",
    approach:
      "Lexical and Liveblocks (Yjs) power the live editor, presence and threaded comments, while MongoDB holds accounts and per-user preferences. Auth.js with Argon2id replaces Clerk, and access is checked by email in every Server Action rather than only in middleware.",
    outcome:
      "A real-time editor where you see every cursor, comment right where the idea is, and decide exactly who can edit or only read.",
    keyFeatures: [
      "Real-time collaborative editing with live presence and coloured cursors",
      "Threaded comments anchored to text, with replies and resolve",
      "Version history to restore earlier versions of a document",
      "Access by email as editor or viewer, so anyone can be invited without an account first",
      "Dashboard with search, filters, grid and list views, stars, duplicate and a trash that purges after 30 days",
      "Rich editor: floating toolbar, slash commands, outline, export, templates and keyboard shortcuts",
      "Layered security: email verification, NIST password policy with HIBP check, lockout and revocable sessions",
      "English and Indonesian, light and dark themes, optional Gemini writing assistant",
    ],
    archLayers: [
      { label: "Next.js 16", sublabel: "App Router · next-intl" },
      { label: "Liveblocks + Lexical", sublabel: "Yjs · presence · comments" },
      { label: "MongoDB + Auth.js", sublabel: "accounts & preferences" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Lexical", "Liveblocks", "Auth.js", "MongoDB", "Zod"],
    image: "/projects/livedocs-home.webp",
    mobileShots: [
      {
        src: "/projects/livedocs-mobile-1.webp",
        alt: "LiveDocs on a phone: the hero Write together, not in turns, with an editor preview of a Q4 product brief and a collaborator cursor",
      },
      {
        src: "/projects/livedocs-mobile-2.webp",
        alt: "LiveDocs on a phone: the dashboard section with document cards showing collaborators and last edited time",
      },
    ],
    ghLink: "https://github.com/Alfin123-stack/my-live-docs-2.0",
    demoLink: "https://my-live-docs-20.vercel.app/en",
    featured: false,
    category: "personal",
  },
];

/** Base entries + plain-language extras (story, flow, layers) from project-extras.ts. */
export const projects: Project[] = base.map((p) => {
  const x = extras[p.slug];
  if (!x) return p;
  return {
    ...p,
    problem: p.problem ?? x.problem,
    approach: p.approach ?? x.approach,
    outcome: p.outcome ?? x.outcome,
    keyFeatures: p.keyFeatures ?? x.keyFeatures,
    archLayers: x.layers ?? p.archLayers,
    flow: x.flow,
  };
});

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
