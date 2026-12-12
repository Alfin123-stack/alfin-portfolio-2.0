"use client";

import { useEffect } from "react";
import { getLenis } from "@/lib/lenis";

/** Freezes page scrolling (native + Lenis) while `active` is true. */
export function useLockScroll(active = true) {
  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, [active]);
}
