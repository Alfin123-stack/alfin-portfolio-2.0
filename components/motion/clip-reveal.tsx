"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useAnim } from "./use-anim";

/**
 * Image/box that unmasks from the bottom, settles from a zoomed-in scale, and
 * (optionally) drifts inside its frame while scrolling. Children should fill
 * the box (e.g. next/image with `fill`).
 */
export function ClipReveal({
  children,
  className,
  parallax = true,
}: {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drift = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);

  useAnim(ref, () => {
    const trigger = { trigger: ref.current, start: "top 88%", once: true };
    gsap.fromTo(
      ref.current,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out", scrollTrigger: trigger }
    );
    gsap.fromTo(
      zoom.current,
      { scale: 1.3 },
      { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: trigger }
    );
    if (parallax) {
      gsap.fromTo(
        drift.current,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }
  });

  return (
    <div ref={ref} data-clip className={cn("relative overflow-hidden", className)}>
      <div ref={drift} className="absolute inset-x-0 -top-[9%] h-[118%]">
        <div ref={zoom} className="relative h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
