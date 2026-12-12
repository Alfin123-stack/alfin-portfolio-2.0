import { TechIcon } from "@/components/ui/tech-icon";
import { Reveal } from "@/components/motion/reveal";
import { TECH_GROUPS, techInfo, type TechGroup } from "@/content/tech-info";

/** Tech stack grouped by job, each with a one-line "what it does here". */
export function TechGrid({ stack }: { stack: string[] }) {
  const items = stack.map(techInfo);
  const groups = TECH_GROUPS.map((g) => ({ g, list: items.filter((i) => i.group === g) })).filter(
    (x) => x.list.length > 0,
  ) as { g: TechGroup; list: typeof items }[];

  return (
    <div className="space-y-10">
      {groups.map(({ g, list }) => (
        <div key={g} className="grid gap-4 md:grid-cols-[160px_1fr] md:gap-8">
          <p className="eyebrow pt-2">{g}</p>
          <Reveal as="ul" stagger={0.08} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((t) => (
              <li
                key={t.name}
                className="group flex items-start gap-4 rounded-2xl border-2 border-dashed border-muted/40 bg-paper p-4 transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:rotate-12">
                  {t.icon ? (
                    <TechIcon icon={t.icon} size={18} />
                  ) : (
                    <span className="font-display text-base font-extrabold">{t.name[0]}</span>
                  )}
                </span>
                <div>
                  <p className="font-display text-base font-extrabold tracking-tight">{t.name}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">{t.role}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      ))}
    </div>
  );
}
