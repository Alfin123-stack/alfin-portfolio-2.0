"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of whichever section currently crosses the middle band of
 * the viewport. Pass `enabled = false` on pages without those sections.
 */
export function useScrollSpy(ids: string[], enabled = true, initial = ids[0] ?? ""): string {
  const [active, setActive] = useState(initial);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    // Sections can mount slightly after the nav (Suspense / pin setup).
    const timer = window.setTimeout(() => {
      key
        .split("|")
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)
        .forEach((el) => observer.observe(el));
    }, 300);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [enabled, key]);

  return active;
}
