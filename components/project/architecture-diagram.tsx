"use client";

import { Fragment, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useAnim } from "@/components/motion/use-anim";

export type ArchLayer = {
  label: string;
  sublabel?: string;
  desc?: string;
};

/**
 * "Under the hood" flow: layers pop in one by one, the dashed connectors draw,
 * then small packets travel along them in a loop to show the direction of data.
 */
export function ArchitectureDiagram({ layers }: { layers: ArchLayer[] }) {
  const root = useRef<HTMLDivElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", el);
    const links = gsap.utils.toArray<HTMLElement>("[data-link]", el);
    const dots = gsap.utils.toArray<HTMLElement>("[data-pkt]", el);

    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%", once: true } });
    nodes.forEach((n, i) => {
      tl.fromTo(
        n,
        { opacity: 0, y: 40, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.6)" },
        i * 0.35
      );
      if (links[i]) {
        tl.fromTo(
          links[i],
          desktop ? { scaleX: 0, transformOrigin: "0 50%" } : { scaleY: 0, transformOrigin: "50% 0" },
          { scaleX: 1, scaleY: 1, duration: 0.35, ease: "none" },
          i * 0.35 + 0.45
        );
      }
    });
    tl.add(() => {
      dots.forEach((d, i) => {
        gsap.set(d, { opacity: 1 });
        gsap.fromTo(
          d,
          desktop ? { left: "0%", top: "50%" } : { top: "0%", left: "50%" },
          {
            ...(desktop ? { left: "100%" } : { top: "100%" }),
            duration: 1.3,
            ease: "none",
            repeat: -1,
            repeatDelay: 0.5,
            delay: i * 0.45,
          }
        );
      });
    });
  });

  return (
    <div ref={root} className="rounded-3xl border-2 border-dashed border-muted/40 bg-paper p-5 sm:p-8">
      <ol className="flex flex-col items-stretch lg:flex-row lg:items-stretch">
        {layers.map((layer, i) => (
          <Fragment key={layer.label}>
            <li
              data-node
              data-gsap
              className="flex-1 rounded-2xl bg-surface p-5 text-center ring-1 ring-line"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Layer {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-display text-lg font-extrabold tracking-tight">{layer.label}</p>
              {layer.sublabel && (
                <p className="mt-0.5 font-mono text-[11px] text-accent">{layer.sublabel}</p>
              )}
              {layer.desc && <p className="mt-3 text-sm leading-relaxed text-muted">{layer.desc}</p>}
            </li>
            {i < layers.length - 1 && (
              <li aria-hidden className="relative mx-auto h-12 w-0 shrink-0 lg:mx-0 lg:h-auto lg:w-14 lg:self-center">
                <span
                  data-link
                  className="absolute inset-0 border-l-2 border-dashed border-ink/35 lg:inset-x-0 lg:top-1/2 lg:h-0 lg:border-l-0 lg:border-t-2"
                />
                <span
                  data-pkt
                  className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-0"
                />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
