"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { WAVE_A2, WAVE_B2 } from "@/components/layout/footer/waves";
import { FooterCta } from "@/components/layout/footer/footer-cta";
import { FooterLinks } from "@/components/layout/footer/footer-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { batchReveal } from "@/components/motion/batch";
import { useAnim } from "@/components/motion/use-anim";

export function SiteFooter() {
  const root = useRef<HTMLElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;
    const card = el.querySelector("[data-cta]");
    const waveA = el.querySelector("[data-wave-a]");
    const waveB = el.querySelector("[data-wave-b]");
    const mark = el.querySelector("[data-mark]");

    // CTA card grows and rounds off as it comes into view.
    gsap.fromTo(
      card,
      { scale: desktop ? 0.88 : 0.94, borderRadius: 72 },
      {
        scale: 1,
        borderRadius: 24,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top 100%", end: "top 40%", scrub: true },
      }
    );

    // The black waves ripple while the card scrolls past.
    const wt = { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 };
    gsap.to(waveA, { morphSVG: WAVE_A2, ease: "none", scrollTrigger: wt });
    gsap.to(waveB, { morphSVG: WAVE_B2, ease: "none", scrollTrigger: wt });

    const cols = Array.from(el.querySelectorAll("[data-col]"));
    batchReveal(cols, { y: 40, scale: 1, stagger: 0.1 });

    if (mark) {
      gsap.fromTo(
        mark,
        { yPercent: 70 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: mark, start: "top 100%", end: "bottom 93%", scrub: true },
        }
      );
    }
  });

  return (
    <footer ref={root} id="contact" className="bg-paper pt-20 sm:pt-24">
      <div className="on-dark chalk-dots rounded-t-section bg-board px-5 pb-10 pt-6 text-ink sm:px-8 sm:pt-8">
        <div className="mx-auto max-w-page">
          <FooterCta />

          <FooterLinks />

          <div
            aria-hidden
            className="mt-16 select-none overflow-hidden pb-[0.07em] text-center font-display text-[24vw] font-black leading-[0.8] tracking-[-0.05em] text-ink/[0.07]"
          >
            <div data-mark>{site.shortName}</div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-sm text-ink/50 sm:flex-row">
            <p>{site.tagline}</p>
            <ThemeToggle />
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
