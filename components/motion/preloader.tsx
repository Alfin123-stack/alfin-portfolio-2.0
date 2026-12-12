"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroReady } from "@/lib/motion";
import { site } from "@/content/site";

/**
 * First-visit intro (once per browser session). The inline script in
 * layout.tsx adds `html.preload` before first paint, so returning visitors
 * never see a flash of it.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      if (!root.classList.contains("preload")) {
        markIntroReady();
        return;
      }

      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem("pl", "1");
          } catch {}
          root.classList.remove("preload");
        },
      });

      tl.fromTo("[data-pl-in]", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.08 }, 0.05)
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              if (numRef.current)
                numRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .to(ref.current, { yPercent: -100, duration: 1.05, ease: "expo.inOut" }, "+=0.2")
        .add(markIntroReady, "<+0.5");

      return () => {
        tl.kill();
      };
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="preloader fixed inset-0 z-[200] on-dark rounded-b-section bg-board p-6 text-ink sm:p-10"
    >
      <div className="flex items-start justify-between text-sm text-ink/60">
        <span className="block overflow-hidden">
          <span data-pl-in className="block">
            Portfolio — {new Date().getFullYear()}
          </span>
        </span>
        <span className="block overflow-hidden">
          <span data-pl-in className="block">
            {site.location}
          </span>
        </span>
      </div>
      <div>
        <span className="block overflow-hidden">
          <span data-pl-in className="block text-lg text-ink/80 sm:text-2xl">
            {site.name}
          </span>
        </span>
        <span
          ref={numRef}
          className="mt-2 block font-display text-[30vw] font-extrabold leading-[0.8] tracking-[-0.05em] tabular-nums sm:text-[22vw]"
        >
          000
        </span>
      </div>
    </div>
  );
}
