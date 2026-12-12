export type TechGroup = "Frontend" | "Backend" | "Data" | "Services" | "Tooling";
export const TECH_GROUPS: TechGroup[] = ["Frontend", "Backend", "Data", "Services", "Tooling"];

type Info = { group: TechGroup; role: string; icon?: string };

const T: Record<string, Info> = {
  "next.js": { group: "Frontend", role: "Framework for routing, rendering and server code", icon: "nextjs" },
  react: { group: "Frontend", role: "Builds the interface from reusable components", icon: "react" },
  typescript: { group: "Frontend", role: "Typed JavaScript that catches bugs early", icon: "typescript" },
  javascript: { group: "Frontend", role: "Plain language, no framework", icon: "javascript" },
  "tailwind css": { group: "Frontend", role: "Utility classes for a responsive UI", icon: "tailwindcss" },
  "redux toolkit": { group: "Frontend", role: "Predictable global state", icon: "redux" },
  "tanstack query": { group: "Frontend", role: "Caches and syncs server data", icon: "reactquery" },
  "react hooks": { group: "Frontend", role: "State and side effects, plus custom hooks", icon: "react" },
  "react toastify": { group: "Frontend", role: "Toast notifications for instant feedback" },
  "maplibre gl": { group: "Frontend", role: "Interactive vector map with custom layers, clusters and routes" },
  maptiler: { group: "Services", role: "Vector map tiles (basemap) that follow the theme" },
  serwist: { group: "Tooling", role: "Service worker for offline support" },
  "google books api": { group: "Services", role: "Main source of book data, covers and ratings" },
  "framer motion": { group: "Frontend", role: "Smooth page and element animations" },
  "better auth": { group: "Backend", role: "Email and password accounts with sessions" },
  inngest: { group: "Backend", role: "Background jobs and the daily schedule" },
  tradingview: { group: "Services", role: "Embedded charts, heatmaps and market data" },
  lexical: { group: "Frontend", role: "Extensible rich-text editor framework" },
  liveblocks: { group: "Services", role: "Real-time sync, presence, comments and version history" },
  "auth.js": { group: "Backend", role: "Credentials sign-in, roles and sessions" },
  "styled components": { group: "Frontend", role: "Component-scoped styling" },
  "vercel ai sdk": { group: "Services", role: "Calls Gemini or Groq with typed, validated output" },
  "tmdb api": { group: "Services", role: "Movie and TV data, posters and where-to-watch" },
  leaflet: { group: "Frontend", role: "Interactive maps" },
  "date-fns": { group: "Frontend", role: "Date formatting and calculations" },
  axios: { group: "Frontend", role: "HTTP client for API calls" },
  dom: { group: "Frontend", role: "Direct page manipulation" },
  pwa: { group: "Frontend", role: "Installable app that works offline" },
  crud: { group: "Frontend", role: "Create, read, update, delete pattern" },
  "node.js": { group: "Backend", role: "JavaScript runtime on the server", icon: "nodejs" },
  "express.js": { group: "Backend", role: "REST API server with the business logic", icon: "express" },
  zod: { group: "Backend", role: "Validates every incoming payload" },
  "passport.js": { group: "Backend", role: "Session-based authentication" },
  "json server": { group: "Backend", role: "Mock REST API from a JSON file" },
  "rest api": { group: "Backend", role: "External data consumed over HTTP" },
  supabase: { group: "Data", role: "Postgres database, auth and row-level security", icon: "supabase" },
  mongodb: { group: "Data", role: "Document database for app data", icon: "mongodb" },
  indexeddb: { group: "Data", role: "On-device database for offline data" },
  "web storage": { group: "Data", role: "Keeps data in the browser between visits" },
  "gemini api": { group: "Services", role: "Google's generative AI for scoring and content" },
  "upstash redis": { group: "Data", role: "Serverless Redis for the question bank, history and rate limits" },
  groq: { group: "Services", role: "Fast backup AI model when Gemini fails" },
  joi: { group: "Backend", role: "Validates every API request" },
  upstash: { group: "Services", role: "Rate limiting to control AI cost" },
  clerk: { group: "Services", role: "Sign-up, login and user management" },
  stripe: { group: "Services", role: "Subscriptions and payments" },
  cloudinary: { group: "Services", role: "Image upload and hosting" },
  figma: { group: "Tooling", role: "UI design and prototyping", icon: "figma" },
  vite: { group: "Tooling", role: "Fast dev server and build" },
  workbox: { group: "Tooling", role: "Service-worker caching strategies" },
  "testing library": { group: "Tooling", role: "Tests that mimic real user behavior" },
  "pdf report": { group: "Tooling", role: "Generates downloadable PDF reports" },
};

/** Looks a stack label up, ignoring trailing version numbers ("Next.js 15" → "next.js"). */
export function techInfo(name: string): Info & { name: string } {
  const key = name.toLowerCase().replace(/\s+\d+(\.\d+)*$/, "");
  return { name, ...(T[key] ?? { group: "Tooling" as TechGroup, role: "Used in this project" }) };
}
