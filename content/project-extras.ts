// Extra, plain-language detail for each project page.
//  - story:   challenge / approach / outcome (only fills what projects.ts lacks)
//  - flow:    what a user actually does, step by step
//  - layers:  how the pieces talk to each other ("under the hood")
// Everything here is derived from the project descriptions and stacks.

export type FlowStep = { title: string; text: string };
export type Layer = { label: string; sublabel?: string; desc?: string };

export type Extra = {
  problem?: string;
  approach?: string;
  outcome?: string;
  keyFeatures?: string[];
  flow?: FlowStep[];
  layers?: Layer[];
};

export const extras: Record<string, Extra> = {
  recruitai: {
    flow: [
      { title: "Sign up & pick a role", text: "Candidate or HR, with email or Google." },
      { title: "Analyse the CV", text: "Upload a PDF and get an ATS score and suggestions." },
      { title: "Match & apply", text: "See matching jobs, apply and track the status." },
      { title: "HR decides", text: "HR screens, interviews and sends the offer as a PDF." },
      { title: "Respond & onboard", text: "The candidate accepts through a tokenised link, then onboarding follows." },
    ],
    layers: [
      { label: "Next.js 16 Client", sublabel: "candidate & HR dashboards", desc: "Job board, CV report, applications and HR tools." },
      { label: "Route guard", sublabel: "proxy.ts · Supabase session", desc: "Refreshes the session and keeps each role in its own area." },
      { label: "Express API", sublabel: "separate backend repo", desc: "Runs the AI, applications, interviews and notifications." },
      { label: "Supabase", sublabel: "auth & data", desc: "Accounts, sessions and the private CV bucket." },
    ],
  },
  learncheck: {
    flow: [
      { title: "Read a short lesson", text: "Pick a class and read a lesson with a table of contents and progress bar." },
      { title: "Take an AI quiz", text: "Choose Easy, Medium or Hard: 3 questions written from the lesson." },
      { title: "Get feedback", text: "See why each option is right or wrong, with hints that never give the answer away." },
      { title: "Fix weak concepts", text: "Jump back to the exact section, or start a Practice quiz on what you missed." },
      { title: "Come back later", text: "Concepts return for review after 1, 3, 7, 14 and 30 days." },
    ],
    layers: [
      { label: "React 19 + Vite", sublabel: "classes · reader · quiz · embed", desc: "Dashboard, lesson pages, quiz screens, themes and an embeddable iframe." },
      { label: "Express 5 API", sublabel: "Joi · rate limit · Helmet", desc: "Serves lessons, generates quizzes, stores history and checks every request." },
      { label: "AI with fallback", sublabel: "Gemini → backup → Groq", desc: "Writes and validates questions, hints, summaries and answers to questions." },
      { label: "Upstash Redis", sublabel: "question bank · history", desc: "Shared question bank, per-user progress, reviews and flagged questions." },
    ],
  },
  rwconnect: {
    flow: [
      { title: "Sign up", text: "Pick your RT and wait for the RT head or RW officers to approve." },
      { title: "Stay informed", text: "Read announcements and the events calendar, with notifications." },
      { title: "Speak up", text: "Post an aspiration with a photo, and support others' ideas." },
      { title: "Vote & report", text: "Join anonymous polls and report incidents to your RT head." },
      { title: "Manage", text: "Officers respond, record cash and read the statistics." },
    ],
    layers: [
      { label: "Next.js 16", sublabel: "Server Components · themes", desc: "Pages render on the server, with light and dark modes." },
      { label: "Server Actions", sublabel: "Zod validation", desc: "Check the session, role and input before touching data." },
      { label: "Supabase", sublabel: "Postgres + RLS + Storage", desc: "Row Level Security enforces who can see and change what." },
      { label: "Email & AI", sublabel: "outbox · optional suggestions", desc: "Queued emails with retries; AI only suggests." },
    ],
  },
  "ai-mock-interview": {
    flow: [
      { title: "Add your profile", text: "Upload a PDF/DOCX resume or paste a job description." },
      { title: "Get tailored questions", text: "Pick language, difficulty and 5, 8 or 10 questions." },
      { title: "Talk to Alex", text: "Answer by voice or text; Alex asks follow-ups." },
      { title: "Get scored", text: "Four skills rated 1–10 from your real transcript." },
      { title: "Practice again", text: "Repeat the same questions and compare scores." },
    ],
    layers: [
      { label: "Next.js 16 + React 19", sublabel: "voice UI · avatar · themes", desc: "Landing, dashboard and the live interview session." },
      { label: "Route Handlers", sublabel: "login · rate limit · Zod", desc: "Every API checks the user before anything else." },
      { label: "Supabase", sublabel: "Postgres RLS · private storage", desc: "Interviews, transcripts, feedback and resumes per user." },
      { label: "Vercel AI SDK", sublabel: "Gemini / Groq fallback", desc: "Writes questions, plays Alex and scores the transcript." },
    ],
  },
  "ai-gen-app": {
    flow: [
      { title: "Pick a tool", text: "Blog, Instagram, email, product copy or code help." },
      { title: "Type a few words", text: "One short form, no prompt writing needed." },
      { title: "Get a draft", text: "Gemini writes it in seconds." },
      { title: "Edit & save", text: "Refine it in the editor; it is kept in your history." },
      { title: "Upgrade", text: "Stripe Pro removes the word limit." },
    ],
    layers: [
      { label: "Next.js 15", sublabel: "App Router · EN/ID · themes", desc: "Landing, tool pages, playground and dashboard." },
      { label: "Route handlers", sublabel: "generate · credit · history", desc: "Call Gemini with each tool's built-in instruction." },
      { label: "Clerk + Stripe", sublabel: "auth & billing", desc: "Sign-in, Pro checkout and customer portal." },
      { label: "MongoDB", sublabel: "Mongoose", desc: "Draft history, word credits and transactions." },
    ],
  },
  "real-time-stock-market-app": {
    flow: [
      { title: "Create an account", text: "Pick your goals, risk level and favourite industries." },
      { title: "Search a symbol", text: "Find any stock and open its own page." },
      { title: "Read the market", text: "Live charts, heatmaps and news in one view." },
      { title: "Build a watchlist", text: "Save the companies you follow." },
      { title: "Get the daily brief", text: "An email summarises news about your watchlist." },
    ],
    layers: [
      { label: "Next.js 15 + React 19", sublabel: "Server Components · themes", desc: "Dashboard, stock pages and landing." },
      { label: "Market data", sublabel: "TradingView · Finnhub", desc: "Charts and heatmaps, plus search, profiles and news." },
      { label: "Better Auth + MongoDB", sublabel: "accounts & watchlists", desc: "Sessions, preferences and followed symbols." },
      { label: "Inngest + Gemini", sublabel: "background jobs · email", desc: "Writes and sends the welcome and daily emails." },
    ],
  },
  "the-wild-oasis": {
    flow: [
      { title: "Sign in", text: "Staff log in; admins create the accounts." },
      { title: "See what needs action", text: "The dashboard flags late check-outs and unpaid arrivals." },
      { title: "Book a cabin", text: "Create a booking; the server checks dates and prices." },
      { title: "Check in", text: "Four steps: guest, extras, payment, confirm." },
      { title: "Review", text: "Timeline, sales and the activity log show how it went." },
    ],
    layers: [
      { label: "Next.js 15 + React 19", sublabel: "pages · TanStack Query", desc: "Dashboard, timeline and forms for staff." },
      { label: "Route handlers", sublabel: "session · Zod · booking rules", desc: "Every price and date check runs on the server." },
      { label: "MongoDB + Auth.js", sublabel: "Mongoose · roles", desc: "Bookings, cabins, guests and staff accounts." },
      { label: "Gemini assistant", sublabel: "read-only tools", desc: "Answers from real query results, never from the database directly." },
    ],
  },
  "cat-thread": {
    problem:
      "The React Developer Expert certification at Dicoding asks for a complete forum app that proves real skills in state management, testing and UX — not just a demo page.",
    approach:
      "Redux Toolkit manages global state with persistence, the Dicoding API provides auth and threads, Tailwind keeps the UI responsive, and Vite keeps builds fast. Unit, integration and E2E tests cover the critical flows.",
    outcome: "A tested, responsive forum where users sign in, start threads and reply to each other.",
    flow: [
      { title: "Log in", text: "Authenticate with the Dicoding API." },
      { title: "Browse threads", text: "Read the discussion list." },
      { title: "Start a thread", text: "Post a new topic." },
      { title: "Reply", text: "Join the conversation inside a thread." },
    ],
    layers: [
      { label: "React + Vite", sublabel: "UI", desc: "Responsive pages styled with Tailwind." },
      {
        label: "Redux Toolkit",
        sublabel: "persisted state",
        desc: "One store for auth, threads and replies.",
      },
      { label: "Dicoding API", sublabel: "backend", desc: "Provides accounts and forum data." },
    ],
  },
  "fast-react-pizza": {
    problem:
      "Ordering a pizza online is usually all-or-nothing: you cannot easily change what goes on it, compare options or order for a group.",
    approach:
      "A searchable, filterable menu lets you favourite and compare pizzas, then adjust ingredients in the cart. Ordering is built around pay-on-arrival and an optional priority delivery.",
    outcome: "A fast, friendly path from browsing the menu to a pizza baked your way.",
    flow: [
      { title: "Browse the menu", text: "Search by name or ingredient, filter and sort." },
      { title: "Pick & compare", text: "Favourite pizzas and compare them side by side." },
      { title: "Make it yours", text: "Take off or add ingredients from the cart." },
      { title: "Order", text: "Choose normal or priority delivery." },
      { title: "Pay on arrival", text: "It is baked after you order; you pay at the door." },
    ],
    layers: [
      { label: "Menu", sublabel: "pizzas & drinks", desc: "Search, filters, sorting, grid and list views." },
      { label: "Cart", sublabel: "customise & group order", desc: "Edit ingredients and build one order for the table." },
      { label: "Checkout", sublabel: "delivery options", desc: "Standard or priority delivery, pay on arrival." },
    ],
  },
  "world-wise": {
    problem:
      "Travelers want to remember where they have been, but a plain list can't show where those places are.",
    approach:
      "A Next.js 14 app draws a vector map with MapLibre GL, fills in city, country and flag from a click, and stores everything in MongoDB behind real bcrypt + JWT authentication. Updates are optimistic, so the UI never waits on the server.",
    outcome:
      "A responsive travel journal where one click logs a city, trips and stats build themselves, and your data follows your account — on desktop and phone.",
    flow: [
      { title: "Sign up & log in", text: "A real account with a hashed password and a session cookie." },
      { title: "Click the map", text: "The city, country and flag are filled in for you." },
      { title: "Organize", text: "Cities group by country; chain them into trips; see stats and weather." },
      { title: "Take it anywhere", text: "Everything is saved in MongoDB and works on a phone too." },
    ],
    layers: [
      {
        label: "Next.js UI",
        sublabel: "App Router · MapLibre GL",
        desc: "Map, sidebar and dark / light themes.",
      },
      {
        label: "API routes",
        sublabel: "auth + CRUD",
        desc: "bcrypt passwords, JWT httpOnly cookies, cities and trips endpoints.",
      },
      { label: "MongoDB", sublabel: "Mongoose", desc: "Stores users, cities and trips." },
      { label: "MapTiler", sublabel: "vector tiles", desc: "Basemap that switches with the theme." },
    ],
  },
  "yelp-camp": {
    problem:
      "Campers need one place to discover campgrounds, and owners need to manage their listings safely.",
    approach:
      "A Node.js server with Passport.js sessions handles auth, Cloudinary stores photos, MapTiler draws maps, and Joi plus XSS and NoSQL-injection protection validates every input.",
    outcome:
      "A responsive, full-stack campground site with search, a map, reviews, favorites, protected routes and image uploads — on desktop and phone.",
    flow: [
      { title: "Register & log in", text: "Passport.js keeps the session." },
      { title: "Search & explore", text: "Filter by city or region and browse the map." },
      { title: "Save & review", text: "Heart a campground, share it, or leave a review." },
      { title: "List your own site", text: "Upload images, set a price; only you can edit or delete it." },
    ],
    layers: [
      { label: "Browser", sublabel: "pages & map", desc: "Server-rendered pages with an interactive map." },
      { label: "Node.js server", sublabel: "Passport + Joi", desc: "Auth, validation and security rules." },
      { label: "Database", sublabel: "NoSQL", desc: "Stores users, campgrounds and reviews." },
      { label: "Cloudinary & MapTiler", sublabel: "media & maps", desc: "Image hosting and map tiles." },
    ],
  },
  "restaurant-app": {
    problem:
      "Deciding where to eat is slow: you do not know what is open, reviews are scattered, and guides stop working when the connection drops.",
    approach:
      "Next.js 16 fetches and caches restaurant data on the server (MongoDB, `use cache`), a MapLibre map and URL-based filters make browsing shareable, and a service worker plus IndexedDB keep pages and favorites working offline. Public reviews are guarded by Zod, sanitizing, a honeypot and a rate limit.",
    outcome:
      "An installable, offline-ready app where you find an open restaurant in seconds — or let the gacha or the AI assistant decide for you.",
    flow: [
      { title: "Search or ask", text: "Filter by what is open now, price and features — or just describe your craving." },
      { title: "Explore the map", text: "Clusters split as you zoom; near-me sorts by distance." },
      { title: "Read & review", text: "See ratings and photos, and leave a review without an account." },
      { title: "Save & go offline", text: "Favorites live on your device and still work with no internet." },
    ],
    layers: [
      { label: "Next.js 16 UI", sublabel: "App Router · MapLibre GL", desc: "Pixel-art design system, map and light / dark themes." },
      { label: "Server actions", sublabel: "Zod · sanitize · rate limit", desc: "Validated reviews, gacha and optional Gemini AI." },
      { label: "MongoDB", sublabel: "Mongoose · $geoNear", desc: "Restaurants and reviews, cached with `use cache`." },
      { label: "Serwist + IndexedDB", sublabel: "offline layer", desc: "Caches the app shell and keeps favorites on the device." },
    ],
  },
  "use-popcorn": {
    problem:
      "Finding something to watch, checking whether it suits the family and remembering what you have already seen usually takes several apps.",
    approach:
      "Next.js 16 server components read from the TMDB API (the key never reaches the browser) and cache pages for speed. Each language has its own URL for SEO, themes switch without a flash, and your rated list lives in the browser.",
    outcome:
      "A fast, accessible movie and TV guide with age ratings, seasons, trailers and a personal watched list — in English and Indonesian.",
    flow: [
      { title: "Search or browse", text: "Live suggestions, or filter by age group and genre." },
      { title: "Open a title", text: "See age rating, runtime, cast, trailer and where to watch." },
      { title: "Rate & save", text: "Give it stars and add it to My list." },
      { title: "Review your list", text: "Stats and averages, filtered by movies or TV." },
    ],
    layers: [
      { label: "Next.js UI", sublabel: "App Router · i18n · themes", desc: "Pages in English and Indonesian, light and dark." },
      { label: "Server layer", sublabel: "TMDB client · cache", desc: "Keeps the API key private and caches responses." },
      { label: "TMDB API", sublabel: "data & images", desc: "Titles, ratings, cast, seasons and where to watch." },
      { label: "Browser storage", sublabel: "localStorage", desc: "Keeps your ratings and My list on the device." },
    ],
  },
  alinea: {
    problem:
      "People find book recommendations on social media, but there is no quick place to check whether a book really suits them before buying or borrowing it.",
    approach:
      "Next.js 16 server components pull books from Google Books and switch to Open Library when it fails. Mood tags and reading time are derived from the data, and sign-in is built on MongoDB with hashed passwords and JWT cookies.",
    outcome:
      "A calm, monochrome book guide where the covers are the only colour — search a title and see its synopsis, genre, mood and rating in seconds.",
    flow: [
      { title: "Search a title", text: "Type a name, or press Ctrl/⌘ + K from any page." },
      { title: "Check the book", text: "Read the synopsis, genre, mood tags and rating." },
      { title: "Estimate the effort", text: "See roughly how long it takes to read." },
      { title: "Explore related", text: "Jump to curated collections and similar books." },
    ],
    layers: [
      { label: "Next.js UI", sublabel: "App Router · i18n · themes", desc: "Pages in Indonesian and English, light and dark." },
      { label: "Data layer", sublabel: "Google Books → Open Library", desc: "Falls back automatically when the main source fails." },
      { label: "Ratings", sublabel: "Hardcover (optional)", desc: "Real reader ratings, with Google Books as backup." },
      { label: "Auth & database", sublabel: "MongoDB · bcrypt · JWT", desc: "Own login, hashed passwords, httpOnly session cookies." },
    ],
  },
  livedocs: {
    flow: [
      { title: "Sign up & verify", text: "Create an account and confirm your email." },
      { title: "Create a document", text: "Start blank or from a template." },
      { title: "Write together", text: "See every cursor and edit at the same time." },
      { title: "Comment & share", text: "Leave threaded comments, invite by email as editor or viewer." },
      { title: "Restore if needed", text: "Roll back to an earlier version." },
    ],
    layers: [
      { label: "Next.js 16", sublabel: "App Router · EN/ID · themes", desc: "Landing, dashboard and editor pages." },
      { label: "Lexical + Liveblocks", sublabel: "Yjs · presence · comments", desc: "Holds the documents and live collaboration." },
      { label: "Server Actions", sublabel: "Zod · access checks", desc: "Verify the user and room access on every action." },
      { label: "MongoDB + Auth.js", sublabel: "Argon2id · sessions", desc: "Accounts, stars and recently opened." },
    ],
  },
};
