import { Reveal } from "@/components/motion/reveal";

/** Numbered key-feature cards. */
export function FeatureGrid({ features }: { features: string[] }) {
  return (
    <Reveal as="ul" stagger={0.08} className="grid gap-4 md:grid-cols-2">
      {features.map((f, i) => (
        <li
          key={i}
          className="group flex gap-5 rounded-2xl border-2 border-dashed border-muted/40 bg-paper p-5 transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface sm:p-6"
        >
          <span className="font-display text-4xl font-black leading-none tracking-tight text-accent/40 transition-colors duration-300 group-hover:text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="pt-1 text-[15px] leading-relaxed">{f}</p>
        </li>
      ))}
    </Reveal>
  );
}
