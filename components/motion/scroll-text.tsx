"use client";

import { createElement, useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useAnim } from "./use-anim";

type Mode = "fill" | "words" | "lines" | "chars";

/**
 * Text that animates with scroll.
 *  - fill:  words light up from grey as you scroll past (scrubbed)
 *  - words: words rise out of a mask once when entering view
 *  - lines: same, per line
 *  - chars: characters rise (use for short, big headings)
 * The real text stays in the DOM, so find-in-page and screen readers work.
 */
export function ScrollText({
  as = "div",
  mode = "words",
  className,
  children,
  start,
  end,
  delay = 0,
}: {
  as?: ElementType;
  mode?: Mode;
  className?: string;
  children: ReactNode;
  start?: string;
  end?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useAnim(ref, () => {
    const el = ref.current;
    if (!el) return;

    const split = SplitText.create(el, {
      type: mode === "chars" ? "words,chars" : mode === "lines" ? "lines" : "words",
      mask: mode === "fill" ? undefined : mode === "lines" ? "lines" : "words",
      autoSplit: true,
      onSplit(self) {
        // Masks clip descenders (y, g, j) — give them breathing room.
        if (self.masks?.length) {
          gsap.set(self.masks, { paddingBottom: "0.16em", marginBottom: "-0.16em" });
        }
        gsap.set(el, { opacity: 1 });

        if (mode === "fill") {
          return gsap.fromTo(
            self.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: {
                trigger: el,
                start: start ?? "top 82%",
                end: end ?? "bottom 55%",
                scrub: 0.6,
              },
            }
          );
        }

        const targets =
          mode === "lines" ? self.lines : mode === "chars" ? self.chars : self.words;
        return gsap.fromTo(
          targets,
          { yPercent: 115 },
          {
            yPercent: 0,
            delay,
            duration: mode === "chars" ? 1 : 1.1,
            stagger: mode === "chars" ? 0.03 : mode === "lines" ? 0.1 : 0.07,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: start ?? "top 88%", once: true },
          }
        );
      },
    });

    return () => split.revert();
  });

  return createElement(as, { ref, className, "data-gsap": "" }, children);
}
