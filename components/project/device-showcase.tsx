"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useAnim } from "../motion/use-anim";
import { BrowserFrame } from "./browser-frame";

export type MobileShot = { src: string; alt: string };

/** Phone bezel drawn with CSS so it follows the theme and stays crisp. */
function PhoneFrame({ shot, priority }: { shot: MobileShot; priority?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[1.7rem] border-[5px] border-ink bg-ink shadow-[0_24px_50px_-20px_rgba(22,27,58,0.55)] ring-1 ring-line sm:rounded-[2rem] sm:border-[6px]">
      <span
        aria-hidden
        className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink"
      />
      <div className="relative aspect-[9/19.5] bg-paper">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 14vw, 40vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/**
 * Desktop browser frame + phone screenshots.
 *  - md and up: phones overlap the bottom-right corner of the browser frame.
 *  - below md: phones sit under the frame, side by side.
 * Without `mobileShots` it renders just the browser frame.
 */
export function DeviceShowcase({
  src,
  alt,
  url,
  live,
  mobileShots,
}: {
  src: string;
  alt: string;
  url?: string;
  live?: boolean;
  mobileShots?: MobileShot[];
}) {
  const root = useRef<HTMLDivElement>(null);
  const hasPhones = Boolean(mobileShots?.length);

  useAnim(root, ({ desktop }) => {
    const phones = gsap.utils.toArray<HTMLElement>("[data-phone]", root.current);
    if (!phones.length) return;
    phones.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: desktop ? 120 : 50, rotate: desktop ? (i % 2 ? 5 : -4) : 0 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          ease: desktop ? "none" : "power3.out",
          duration: 0.9,
          scrollTrigger: desktop
            ? { trigger: root.current, start: "top 40%", end: "top -10%", scrub: 0.7 }
            : { trigger: el, start: "top 90%", once: true },
        },
      );
    });
  });

  return (
    <div ref={root} className={hasPhones ? "md:mb-28" : undefined}>
      <div className="relative">
        <BrowserFrame src={src} alt={alt} url={url} live={live} />

        {hasPhones && (
          <div className="mx-auto mt-8 flex max-w-[26rem] items-start justify-center gap-4 sm:gap-6 md:absolute md:-bottom-24 md:right-[3%] md:mx-0 md:mt-0 md:w-[30%] md:max-w-none md:gap-4 lg:gap-5">
            {mobileShots!.map((shot, i) => (
              <div
                key={shot.src}
                data-phone
                data-gsap
                className={i % 2 ? "w-1/2 translate-y-6 md:translate-y-0" : "w-1/2 md:-translate-y-8"}
              >
                <PhoneFrame shot={shot} />
              </div>
            ))}
          </div>
        )}
      </div>
      {hasPhones && (
        <p className="mt-5 text-center font-hand text-xl text-muted md:hidden">
          …and it works great on a phone, too
        </p>
      )}
    </div>
  );
}
