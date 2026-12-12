"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useAnim } from "../motion/use-anim";

/** Wraps hand-drawn SVG strokes (`data-draw`) and draws them once when scrolled into view. */
export function DrawOnView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useAnim(ref, () => {
    const strokes = ref.current?.querySelectorAll("[data-draw]");
    if (!strokes?.length) return;
    gsap.fromTo(
      strokes,
      { drawSVG: "0%" },
      {
        drawSVG: "100%",
        duration: 1.1,
        ease: "power2.inOut",
        stagger: 0.15,
        delay: 0.5,
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      },
    );
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
