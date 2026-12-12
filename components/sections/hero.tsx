"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText } from "@/lib/gsap";
import { whenIntroReady } from "@/lib/motion";
import { site } from "@/content/site";
import { useAnim } from "@/components/motion/use-anim";
import { HeroDoodles } from "@/components/sections/hero/hero-doodles";

// Each letter drifts upward by a different amount as you scroll away.
const SCATTER = [80, 190, 50, 230, 120, 160];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;
    const h1 = el.querySelector<HTMLElement>("[data-h1]")!;
    const word = el.querySelector<HTMLElement>("[data-wordmark]")!;
    const photo = el.querySelector<HTMLElement>("[data-photo]")!;
    const photoIn = el.querySelector<HTMLElement>("[data-photo-in]")!;
    const intro = el.querySelectorAll<HTMLElement>("[data-intro]");
    const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
    const arrow = el.querySelector<HTMLElement>("[data-arrow]");
    const strokes = el.querySelectorAll<SVGGeometryElement>("[data-draw]");

    const split = SplitText.create(word, { type: "chars" });

    // Start state (revealed by the intro timeline once the preloader lifts).
    gsap.set(h1, { opacity: 1, clipPath: "inset(-25% -6% -4% -6%)" });
    gsap.set(split.chars, { yPercent: 118 });
    gsap.set(photoIn, { yPercent: 14, opacity: 0, scale: 1.08, transformOrigin: "50% 100%" });
    gsap.set(intro, { opacity: 0, y: 24 });
    gsap.set(strokes, { drawSVG: "0%" });

    let intro_tl: gsap.core.Timeline | null = null;
    const cancelWait = whenIntroReady(() => {
      intro_tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          gsap.set(h1, { clearProps: "clipPath" });
        },
      });
      intro_tl
        .to(split.chars, { yPercent: 0, duration: 1.5, stagger: 0.07 }, 0)
        .to(photoIn, { yPercent: 0, opacity: 1, scale: 1, duration: 1.7 }, 0.3)
        .to(intro, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.8)
        .to(strokes, { drawSVG: "100%", duration: 1.3, ease: "power2.inOut", stagger: 0.25 }, 1.4);
    });

    // Scroll-away: wordmark scatters, portrait pushes in, copy fades.
    const scrub = {
      trigger: el,
      start: "top top",
      end: desktop ? "+=100%" : "bottom top",
      scrub: 0.6,
      ...(desktop ? { pin: true, pinSpacing: false, anticipatePin: 1 } : {}),
    };
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrub });
    tl.to(split.chars, { y: (i: number) => -SCATTER[i % SCATTER.length] * (desktop ? 1 : 0.4) }, 0)
      .to(h1, { yPercent: desktop ? -8 : -4, scale: desktop ? 1.1 : 1.02 }, 0)
      .to(photo, { scale: desktop ? 1.12 : 1.04, yPercent: -3, transformOrigin: "50% 100%" }, 0)
      .to(fades, { opacity: 0, y: -30, stagger: 0.05, duration: 0.45 }, 0);

    const bob = arrow
      ? gsap.to(arrow, { y: 6, duration: 0.8, ease: "sine.inOut", repeat: -1, yoyo: true })
      : null;

    return () => {
      cancelWait();
      intro_tl?.kill();
      bob?.kill();
      split.revert();
    };
  });

  return (
    <section
      ref={root}
      id="top"
      className="paper-grid relative z-0 isolate overflow-hidden border-b-2 border-line bg-paper"
    >
      <div className="relative mx-auto flex h-[100svh] min-h-[680px] max-h-[1000px] w-full max-w-[1800px] flex-col px-5 pb-6 pt-24 sm:px-8 sm:pt-28 short:min-h-[380px] short:pt-16">
        {/* Notebook margin line + doodles (decorative) */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[78px] hidden w-[2px] bg-pink/60 lg:block" />
        <svg
          aria-hidden
          viewBox="0 0 640 40"
          className="pointer-events-none absolute left-[26%] top-[46%] z-0 hidden h-10 w-[48%] sm:block short:hidden"
        >
          <path
            d="M4 22 C 90 6 160 34 250 18 S 420 8 520 24 S 610 14 636 18"
            fill="none"
            className="stroke-mint"
            strokeWidth="12"
            strokeLinecap="round"
            opacity=".8"
          />
        </svg>

        {/* Wordmark — sits BEHIND the portrait */}
        <h1
          data-h1
          data-gsap
          className="relative z-0 select-none text-center font-display text-[min(27vw,44svh)] font-black leading-[0.8] tracking-[-0.045em] text-ink short:w-[58%] short:text-left short:text-[min(24vw,52svh)]"
        >
          <span data-wordmark aria-hidden className="inline-block">
            {site.shortName}
          </span>
          <span className="sr-only">
            {site.name} — {site.role}
          </span>
        </h1>

        {/* Portrait cut-out — overlaps the wordmark */}
        <div
          data-photo
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[62%] justify-center sm:h-[58%] lg:h-[80%] short:inset-x-auto short:right-[3%] short:h-[90%] short:w-[38%]"
        >
          <div data-photo-in data-gsap className="h-full">
            <Image
              src={site.avatarCutout}
              alt={`Portrait of ${site.name}`}
              width={1400}
              height={1738}
              priority
              sizes="(min-width: 640px) 560px, 80vw"
              className="h-full w-auto object-contain object-bottom"
            />
          </div>
        </div>

        <HeroDoodles />

        {/* Intro copy */}
        <div
          data-fade
          className="relative z-20 mt-6 flex items-start justify-between gap-8 sm:mt-10 short:mt-4 short:w-[56%]"
        >
          <p
            data-intro
            data-gsap
            className="max-w-[280px] text-sm leading-relaxed text-ink/80 sm:text-[15px] short:max-w-none short:text-[13px]"
          >
            {site.heroIntro}
          </p>
          <p
            data-intro
            data-gsap
            className="hidden max-w-[260px] text-right text-[15px] leading-relaxed text-ink/80 lg:block short:hidden"
          >
            {site.heroSide}
          </p>
        </div>

        {/* Bottom row */}
        <div
          data-fade
          className="relative z-20 mt-auto hidden items-end justify-between font-mono text-xs uppercase tracking-[0.1em] text-ink/80 sm:flex short:w-[56%]"
        >
          <p data-intro data-gsap>
            ● {site.shortName} {new Date().getFullYear()}
          </p>
          <p data-intro data-gsap className="flex items-center gap-2">
            Scroll <span data-arrow aria-hidden>↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
