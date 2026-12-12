"use client";

import { useSyncExternalStore } from "react";
import { MQ } from "@/lib/motion";

/**
 * Subscribes to a CSS media query. Uses `useSyncExternalStore`, so it is
 * tear-free and returns `serverValue` during SSR / hydration.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** True when the visitor has NOT asked for reduced motion. */
export function useMotionOk(): boolean {
  return useMediaQuery(MQ.ok);
}

/** True on devices with a real hover pointer (mouse / trackpad). */
export function useFinePointer(): boolean {
  return useMediaQuery(MQ.fine);
}
