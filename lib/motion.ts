/** Media queries shared by every animation. */
export const MQ = {
  ok: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  fine: "(hover: hover) and (pointer: fine)",
};

type IntroWindow = Window & { __introReady?: boolean };

/** Called by the preloader (or immediately when there is none). */
export function markIntroReady() {
  const w = window as IntroWindow;
  w.__introReady = true;
  window.dispatchEvent(new Event("intro:ready"));
}

/** Run `cb` once the preloader curtain starts lifting (or right away). */
export function whenIntroReady(cb: () => void) {
  const w = window as IntroWindow;
  if (w.__introReady) {
    cb();
    return () => {};
  }
  window.addEventListener("intro:ready", cb, { once: true });
  return () => window.removeEventListener("intro:ready", cb);
}
