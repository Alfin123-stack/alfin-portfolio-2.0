"use client";

import { createElement, useRef, type ElementType } from "react";
import { gsap } from "@/lib/gsap";
import { useAnim } from "@/components/motion/use-anim";

/**
 * Fade + rise once when scrolled into view.
 * With `stagger`, the wrapper itself stays put and its direct children
 * animate one after another instead.
 */
export function Reveal({
  as = "div",
  children,
  delay = 0,
  className,
  stagger,
  y = 36,
}: {
  as?: ElementType;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useAnim(ref, () => {
    const el = ref.current;
    if (!el) return;
    const targets = stagger !== undefined ? Array.from(el.children) : el;
    gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay,
        stagger: stagger ?? 0,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });

  const attr = stagger !== undefined ? { "data-gsap-children": "" } : { "data-gsap": "" };
  return createElement(as, { ref, className, ...attr }, children);
}
