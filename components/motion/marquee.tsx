"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useAnim } from "./use-anim";
import { TechIcon } from "@/components/ui/tech-icon";

export type MarqueeItem = { label: string; icon?: string };

/**
 * Infinite marquee whose speed reacts to scroll velocity, flips direction when
 * you scroll up, and skews slightly while moving fast.
 */
export function Marquee({
  items,
  speed = 70,
  reverse = false,
  outline = false,
  className,
}: {
  items: MarqueeItem[];
  /** px per second at rest */
  speed?: number;
  reverse?: boolean;
  outline?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useAnim(wrap, () => {
    const el = track.current;
    const w = wrap.current;
    if (!el || !w) return;

    const half = () => el.scrollWidth / 2;
    const loop = gsap.fromTo(
      el,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, ease: "none", repeat: -1, duration: half() / speed }
    );

    let dir = 1;
    let ts = 1;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        dir = self.direction || dir;
      },
    });
    const skewTo = gsap.quickSetter(w, "skewX", "deg");

    const tick = () => {
      const v = st.getVelocity();
      const target = dir * (1 + Math.min(Math.abs(v) / 220, 9));
      ts += (target - ts) * 0.08;
      loop.timeScale(ts);
      skewTo(gsap.utils.clamp(-7, 7, -v / 350));
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      loop.kill();
    };
  });

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <span
          key={`${hidden}-${it.label}`}
          className={cn(
            "flex items-center gap-4 pr-10 font-display text-5xl font-semibold tracking-tight sm:text-7xl",
            outline && "text-transparent [-webkit-text-stroke:1.5px_rgb(var(--ink))]"
          )}
        >
          {it.icon && !outline && <TechIcon icon={it.icon} size={44} />}
          {it.label}
          <span className="ml-6 h-3 w-3 rounded-full bg-accent ring-1 ring-ink/20" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={wrap} className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div ref={track} className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
