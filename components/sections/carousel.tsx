"use client";

import { usePinnedCarousel } from "@/hooks/use-pinned-carousel";
import { CarouselControls } from "@/components/ui/carousel-controls";
import { ScrollText } from "@/components/motion/scroll-text";

/**
 * Experience carousel.
 *  - Desktop: the section PINS and vertical scroll drives the cards sideways
 *    (focused card scales up, others dim). Arrows jump between cards.
 *  - Mobile / reduced motion: native scroll-snap carousel.
 */
export function Carousel({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { sec, track, inner, thumbEl, counter, atStart, atEnd, go } = usePinnedCarousel();

  return (
    <section
      ref={sec}
      id={id}
      className="group/sec relative overflow-clip px-5 py-24 data-[pinned=true]:flex data-[pinned=true]:h-screen data-[pinned=true]:flex-col data-[pinned=true]:justify-center data-[pinned=true]:pb-0 data-[pinned=true]:pt-20 sm:px-8 sm:py-32"
    >
      <span
        data-bg
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 select-none whitespace-nowrap font-display text-[26vw] font-extrabold uppercase leading-none tracking-[-0.05em] text-ink/[0.03] group-data-[pinned=true]/sec:block"
      >
        {title}
      </span>

      <div ref={inner} className="relative mx-auto w-full max-w-page">
        <div className="flex items-end justify-between gap-6">
          <div>
            <ScrollText as="h2" mode="chars" className="section-title">
              {title}
            </ScrollText>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">{subtitle}</p>
          </div>
          <CarouselControls counterRef={counter} atStart={atStart} atEnd={atEnd} onGo={go} />
        </div>

        <div
          ref={track}
          className="no-scrollbar relative -mr-5 mt-12 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pr-5 sm:-mr-8 sm:pr-8 group-data-[pinned=true]/sec:mr-0 group-data-[pinned=true]/sec:snap-none group-data-[pinned=true]/sec:overflow-visible group-data-[pinned=true]/sec:pr-0"
        >
          {children}
        </div>

        <div className="relative mt-8 h-[3px] rounded-full bg-line" aria-hidden>
          <div
            ref={thumbEl}
            className="absolute inset-y-0 w-full rounded-full bg-ink"
            style={{ left: 0, width: "100%" }}
          />
        </div>
      </div>
    </section>
  );
}
