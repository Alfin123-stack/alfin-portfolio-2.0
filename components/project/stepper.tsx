"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnim } from "../motion/use-anim";

export type Step = { title: string; text: string };

/** "How it works": numbered steps joined by a line that fills as you scroll; each node lights up when reached. */
export function Stepper({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;
    const bar = el.querySelector(desktop ? "[data-bar-x]" : "[data-bar-y]");
    gsap.fromTo(bar, desktop ? { scaleX: 0 } : { scaleY: 0 }, {
      ...(desktop ? { scaleX: 1 } : { scaleY: 1 }),
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: desktop ? "top 75%" : "top 70%",
        end: desktop ? "bottom 60%" : "bottom 70%",
        scrub: 0.5,
      },
    });
    gsap.utils.toArray<HTMLElement>("[data-step]", el).forEach((step, i) => {
      gsap.fromTo(
        step.querySelector("[data-body]"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "expo.out",
          delay: desktop ? i * 0.08 : 0,
          scrollTrigger: { trigger: step, start: "top 82%", once: true },
        },
      );
      gsap.to(step.querySelector("[data-dot]"), {
        scrollTrigger: {
          trigger: step,
          start: desktop ? "top 75%" : "top 70%",
          toggleClass: { targets: step.querySelector("[data-dot]"), className: "is-on" },
          once: true,
        },
      });
    });
  });

  return (
    <div ref={root} className="relative">
      {/* vertical line (mobile) */}
      <span aria-hidden className="absolute bottom-4 left-5 top-4 w-0.5 bg-line lg:hidden" />
      <span
        aria-hidden
        data-bar-y
        className="absolute bottom-4 left-5 top-4 w-0.5 origin-top bg-accent lg:hidden"
      />
      {/* horizontal line (desktop) */}
      <span aria-hidden className="absolute left-5 right-5 top-5 hidden h-0.5 bg-line lg:block" />
      <span
        aria-hidden
        data-bar-x
        className="absolute left-5 right-5 top-5 hidden h-0.5 origin-left bg-accent lg:block"
      />
      <ol
        className="relative grid gap-10 lg:gap-6 lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
        style={{ "--cols": steps.length } as React.CSSProperties}
      >
        {steps.map((s, i) => (
          <li key={s.title} data-step className="relative flex gap-5 lg:block">
            <span
              data-dot
              className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-line bg-paper font-mono text-sm text-ink transition-colors duration-300 [&.is-on]:border-accent [&.is-on]:bg-accent [&.is-on]:text-accent-ink"
            >
              {i + 1}
            </span>
            <div data-body data-gsap className="lg:mt-6">
              <h3 className="font-display text-lg font-extrabold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
