export type ExpertiseItem = { name: string; icon?: string };

export type Expertise = {
  title: string;
  description: string;
  icon: "layout" | "server" | "database" | "sparkles";
  items: ExpertiseItem[];
};

export const expertise: Expertise[] = [
  {
    title: "Frontend Development",
    description:
      "Responsive, accessible, mobile-first interfaces built with React, Next.js, and Tailwind CSS.",
    icon: "layout",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "Clean, validated, rate-limited REST APIs and server logic with Node.js, Express, and Hapi.",
    icon: "server",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "Hapi.js", icon: "hapi" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    title: "Database & Auth",
    description:
      "Relational and document data models, Supabase Auth, and Row Level Security that protects user data.",
    icon: "database",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    title: "AI Integration",
    description:
      "Gemini-powered resume scoring and generative features, shipped with cost controls and validation.",
    icon: "sparkles",
    items: [
      { name: "Gemini API" },
      { name: "Zod" },
      { name: "Upstash" },
      { name: "Stripe" },
    ],
  },
];
