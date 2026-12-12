"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

export type AnimEnv = { desktop: boolean; fine: boolean };

/**
 * Runs `build` inside a scoped GSAP context + matchMedia.
 *  - Skipped entirely when the user prefers reduced motion.
 *  - Re-built automatically when the viewport crosses the desktop breakpoint.
 *  - Everything created in `build` (tweens, ScrollTriggers, SplitText) is
 *    reverted on unmount, so React Strict Mode double-mounts stay clean.
 */
export function useAnim(
  scope: RefObject<Element | null>,
  build: (env: AnimEnv) => void | (() => void)
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: MQ.ok, desktop: MQ.desktop, fine: MQ.fine }, (ctx) => {
        const c = ctx.conditions as Record<string, boolean>;
        if (!c.ok) return;
        return build({ desktop: !!c.desktop, fine: !!c.fine });
      });
      return () => mm.revert();
    },
    { scope }
  );
}
