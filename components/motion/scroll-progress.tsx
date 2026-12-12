"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnim } from "./use-anim";

/** Thin page-progress bar at the very top. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useAnim(ref, () => {
    gsap.fromTo(
      ref.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      }
    );
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 origin-left scale-x-0 bg-accent "
    />
  );
}
