"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Follower ring + dot. The native cursor stays visible (accessibility); the
 * ring only decorates. Elements with data-cursor="Label" show a label bubble.
 */
export function CursorRing() {
  const on = useMediaQuery(`${MQ.fine} and ${MQ.ok}`);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!on || !ring.current || !dot.current || !label.current) return;
      const r = ring.current;
      const d = dot.current;
      const l = label.current;

      gsap.set([r, d, l], { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set(l, { scale: 0 });

      const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
      const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });
      const dx = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3" });
      const dy = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3" });
      const lx = gsap.quickTo(l, "x", { duration: 0.35, ease: "power3" });
      const ly = gsap.quickTo(l, "y", { duration: 0.35, ease: "power3" });

      let visible = false;
      const show = (v: boolean) => {
        if (visible === v) return;
        visible = v;
        gsap.to([r, d], { opacity: v ? 1 : 0, duration: 0.25, overwrite: "auto" });
      };

      const move = (e: MouseEvent) => {
        show(true);
        rx(e.clientX);
        ry(e.clientY);
        dx(e.clientX);
        dy(e.clientY);
        lx(e.clientX);
        ly(e.clientY);
      };

      const over = (e: MouseEvent) => {
        const t = (e.target as Element | null)?.closest?.(
          "[data-cursor], a, button, [role='button'], input, textarea"
        ) as HTMLElement | null;
        const text = t?.dataset.cursor;
        if (text) {
          l.textContent = text;
          gsap.to(l, { scale: 1, opacity: 1, duration: 0.35, overwrite: "auto" });
          gsap.to(r, { scale: 0.4, duration: 0.3, overwrite: "auto" });
        } else {
          gsap.to(l, { scale: 0, opacity: 0, duration: 0.25, overwrite: "auto" });
          gsap.to(r, { scale: t ? 1.7 : 1, duration: 0.3, overwrite: "auto" });
        }
      };

      const leave = () => show(false);

      window.addEventListener("mousemove", move, { passive: true });
      document.addEventListener("mouseover", over, { passive: true });
      document.documentElement.addEventListener("mouseleave", leave);
      return () => {
        window.removeEventListener("mousemove", move);
        document.removeEventListener("mouseover", over);
        document.documentElement.removeEventListener("mouseleave", leave);
      };
    },
    { dependencies: [on] }
  );

  if (!on) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[150] h-10 w-10 rounded-full border border-white mix-blend-difference"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[150] h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={label}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[151] grid h-24 w-24 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-ink"
      />
    </>
  );
}
