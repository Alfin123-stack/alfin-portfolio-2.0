"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useAnim } from "../motion/use-anim";

/** Screenshot in a browser chrome: tilts flat + scales up as it scrolls in, image drifts inside. */
export function BrowserFrame({
  src,
  alt,
  url,
  live,
}: {
  src: string;
  alt: string;
  url?: string;
  live?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const drift = useRef<HTMLDivElement>(null);
  const sticker = useRef<HTMLSpanElement>(null);

  useAnim(root, ({ desktop }) => {
    gsap.fromTo(
      frame.current,
      {
        scale: desktop ? 0.86 : 0.95,
        rotateX: desktop ? 12 : 0,
        y: 60,
        transformPerspective: 1400,
        transformOrigin: "50% 0%",
      },
      {
        scale: 1,
        rotateX: 0,
        y: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: 0.6 },
      },
    );
    gsap.fromTo(
      drift.current,
      { yPercent: -2.8 },
      {
        yPercent: 2.8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
    if (sticker.current) {
      gsap.fromTo(
        sticker.current,
        { scale: 0, rotate: -30 },
        {
          scale: 1,
          rotate: 6,
          duration: 0.7,
          ease: "back.out(2.2)",
          scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
        },
      );
    }
  });

  return (
    <div ref={root} className="relative">
      <div
        ref={frame}
        className="overflow-hidden rounded-3xl border-2 border-line bg-surface shadow-[0_30px_80px_-40px_rgba(22,27,58,0.45)]"
      >
        <div className="flex items-center gap-3 border-b-2 border-line px-4 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-3 w-3 rounded-full bg-pink" />
            <i className="h-3 w-3 rounded-full bg-accent-soft" />
            <i className="h-3 w-3 rounded-full bg-mint" />
          </span>
          <span className="mx-auto max-w-[60%] truncate rounded-full bg-paper px-4 py-1 font-mono text-[11px] text-muted ring-1 ring-line">
            {url ?? "localhost:3000"}
          </span>
          <span className="w-12" aria-hidden />
        </div>
        <div className="relative aspect-[16/9] overflow-hidden bg-paper">
          <div ref={drift} className="absolute inset-x-0 -top-[3%] h-[106%]">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(min-width: 1280px) 1240px, 100vw"
              className="object-cover object-[30%_0%]"
            />
          </div>
        </div>
      </div>
      {live && (
        <span
          ref={sticker}
          aria-hidden
          className="absolute -right-2 -top-5 rotate-6 rounded-xl bg-accent px-3 py-1.5 font-hand text-xl text-accent-ink shadow-lg sm:-right-4"
        >
          this one&apos;s live!
        </span>
      )}
    </div>
  );
}
