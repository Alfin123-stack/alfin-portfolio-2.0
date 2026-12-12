"use client";

import { useRef } from "react";
import { expertise } from "@/content/expertise";
import { gsap } from "@/lib/gsap";
import { ExpertiseCard } from "@/components/sections/expertise-card";
import { SectionHeader } from "@/components/ui/section-header";
import { useAnim } from "@/components/motion/use-anim";

export function Expertise() {
  const grid = useRef<HTMLDivElement>(null);

  useAnim(grid, ({ desktop }) => {
    const root = grid.current;
    if (!root) return;
    const cols = gsap.utils.toArray<HTMLElement>("[data-col]", root);

    cols.forEach((col, i) => {
      const card = col.querySelector<HTMLElement>("[data-card]")!;
      const icon = col.querySelector<HTMLElement>("[data-icon]")!;
      const chips = col.querySelectorAll<HTMLElement>("[data-chip]");

      gsap
        .timeline({
          scrollTrigger: { trigger: col, start: "top 88%", once: true },
          delay: (i % 4) * 0.1,
        })
        .fromTo(
          card,
          { opacity: 0, y: 90, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "expo.out" },
        )
        .fromTo(
          icon,
          { scale: 0, rotate: -120 },
          { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(1.7)" },
          "-=0.7",
        )
        .fromTo(
          chips,
          { opacity: 0, scale: 0.7, y: 10 },
          { opacity: 1, scale: 1, y: 0, stagger: 0.05, duration: 0.5, ease: "back.out(2)" },
          "-=0.5",
        );

      // Columns drift at slightly different speeds (desktop only).
      if (desktop) {
        gsap.fromTo(
          col,
          { y: i % 2 ? 50 : 0 },
          {
            y: i % 2 ? -30 : 24,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    });
  });

  return (
    <section id="expertise" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-page">
        <SectionHeader
          no="02"
          label="skills"
          title="I build the whole stack, end to end"
          titleClassName="max-w-md"
          lead="From the first pixel to the last database row, I take features from idea to a deployed, secure product — and I like owning every layer in between."
        />

        <div ref={grid} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => (
            <div key={item.title} data-col className="h-full">
              <ExpertiseCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
