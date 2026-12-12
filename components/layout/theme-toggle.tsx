"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useThemePref, type ThemePref } from "@/lib/theme";
import { cn } from "@/lib/utils";

const opts: { id: ThemePref; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle() {
  const [pref, choose] = useThemePref();

  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex rounded-full border-2 border-dashed border-ink/25 p-1">
      {opts.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={pref === id}
          aria-label={label}
          title={label}
          onClick={() => choose(id)}
          className={cn(
            "grid h-8 w-8 place-items-center rounded-full transition-colors",
            pref === id ? "bg-accent text-accent-ink" : "text-ink/60 hover:text-ink"
          )}
        >
          <Icon size={15} aria-hidden />
        </button>
      ))}
    </div>
  );
}
