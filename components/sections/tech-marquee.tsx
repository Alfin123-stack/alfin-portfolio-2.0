import { Marquee, type MarqueeItem } from "@/components/motion/marquee";

const rowA: MarqueeItem[] = [
  { label: "React", icon: "react" },
  { label: "Next.js", icon: "nextjs" },
  { label: "TypeScript", icon: "typescript" },
  { label: "Tailwind CSS", icon: "tailwindcss" },
  { label: "Node.js", icon: "nodejs" },
  { label: "Express", icon: "express" },
  { label: "Supabase", icon: "supabase" },
];

const rowB: MarqueeItem[] = [
  { label: "PostgreSQL" },
  { label: "MongoDB" },
  { label: "Gemini API" },
  { label: "Zod" },
  { label: "Stripe" },
  { label: "Git & GitHub" },
  { label: "Vercel" },
  { label: "Figma" },
];

/** Two counter-moving rows between Expertise and Projects. */
export function TechMarquee() {
  return (
    <div aria-label="Technologies I work with" className="space-y-4 pb-24 sm:space-y-6 sm:pb-32">
      <Marquee items={rowA} speed={70} />
      <Marquee items={rowB} speed={60} reverse outline />
    </div>
  );
}
