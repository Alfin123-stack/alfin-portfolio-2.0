"use client";

import { useCallback, type RefObject } from "react";
import { flushSync } from "react-dom";
import { Flip, ScrollTrigger, gsap } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

/**
 * Animates a filtered grid with GSAP Flip. Returns `run(update)`: call it with
 * the state setter that changes which `[data-flip]` items are visible.
 * Falls back to a plain update when the visitor prefers reduced motion.
 */
export function useFlipFilter(grid: RefObject<HTMLElement | null>) {
  return useCallback(
    (update: () => void) => {
      const el = grid.current;
      if (!el || !window.matchMedia(MQ.ok).matches) {
        update();
        return;
      }
      const items = gsap.utils.toArray<HTMLElement>("[data-flip]", el);
      const state = Flip.getState(items);
      flushSync(update);
      Flip.from(state, {
        absolute: true,
        duration: 0.7,
        ease: "power3.inOut",
        stagger: 0.04,
        nested: false,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.4 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    [grid],
  );
}
