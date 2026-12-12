import { cn } from "@/lib/utils";

export type FilterOption<T extends string> = { id: T; label: string; count?: number };

/** Pill tab-list used to filter a grid. */
export function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: FilterOption<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-accent text-accent-ink"
                : "border border-ink/25 text-ink/80 hover:border-ink hover:text-ink",
            )}
          >
            {o.label}
            {o.count !== undefined && <span className="opacity-60"> ({o.count})</span>}
          </button>
        );
      })}
    </div>
  );
}
