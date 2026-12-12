import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Reveal a set of elements in waves: whichever ones enter the viewport
 * together animate together with a stagger. Call inside useAnim.
 */
export function batchReveal(
  targets: Element[],
  { y = 60, scale = 0.96, stagger = 0.1 }: { y?: number; scale?: number; stagger?: number } = {}
) {
  if (!targets.length) return;
  gsap.set(targets, { opacity: 0, y, scale });
  ScrollTrigger.batch(targets, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger,
        duration: 1.1,
        ease: "expo.out",
        overwrite: true,
        clearProps: "transform",
      }),
  });
}
