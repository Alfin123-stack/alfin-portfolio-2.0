"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useAnim } from "../motion/use-anim";

export type TimelineItem = { tag: string; title: string; text: string };

/** Vertical story timeline: a line draws itself down the page as you scroll, cards slide in from alternating sides. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelector("[data-progress]"),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: 0.5 },
      },
    );
    gsap.utils.toArray<HTMLElement>("[data-item]", el).forEach((item, i) => {
      const card = item.querySelector("[data-card]");
      const node = item.querySelector("[data-node]");
      const dir = desktop ? (i % 2 === 0 ? -1 : 1) : 0;
      const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 80%", once: true } });
      tl.fromTo(
        node,
        { scale: 0, rotate: -90 },
        { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(2)" },
      ).fromTo(
        card,
        { opacity: 0, x: dir * 80, y: dir ? 0 : 40 },
        { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "expo.out" },
        "-=0.3",
      );
    });
  });

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden
        className="absolute bottom-0 left-5 top-0 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2"
      />
      <div
        data-progress
        aria-hidden
        className="absolute bottom-0 left-5 top-0 w-0.5 origin-top bg-accent md:left-1/2 md:-translate-x-1/2"
      />
      <ol className="space-y-10 md:space-y-16">
        {items.map((it, i) => (
          <li key={it.tag} data-item className="relative grid md:grid-cols-2">
            <span
              data-node
              className="absolute left-5 top-6 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-accent font-mono text-sm font-semibold text-accent-ink ring-8 ring-paper md:left-1/2"
            >
              {i + 1}
            </span>
            <div
              data-card
              data-gsap
              className={cn(
                "ml-14 rounded-2xl border-2 border-dashed border-muted/40 bg-paper p-6 sm:p-8 md:ml-0",
                i % 2 === 0 ? "md:mr-12" : "md:col-start-2 md:ml-12",
              )}
            >
              <p className="eyebrow">{it.tag}</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">{it.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
