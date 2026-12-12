import type { Expertise } from "@/content/expertise";
import { DoodleDatabase, DoodleLayout, DoodleServer, DoodleSpark } from "@/components/ui/doodle-icons";
import { TechIcon } from "@/components/ui/tech-icon";

const icons = {
  layout: DoodleLayout,
  server: DoodleServer,
  database: DoodleDatabase,
  sparkles: DoodleSpark,
};

/** One skill-area card (`data-card`, `data-icon`, `data-chip` are animated by Expertise). */
export function ExpertiseCard({ item }: { item: Expertise }) {
  const Icon = icons[item.icon];
  return (
    <article
      data-card
      data-gsap
      className="group flex h-full min-h-[360px] flex-col rounded-2xl border-2 border-dashed border-muted/40 bg-paper p-6 transition-colors duration-300 hover:bg-surface"
    >
      <span
        data-icon
        className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper"
      >
        <Icon />
      </span>
      <div className="mt-auto pt-16">
        <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {item.items.map((t) => (
            <li key={t.name} data-chip className="chip flex items-center gap-1.5">
              <TechIcon icon={t.icon} size={12} />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
