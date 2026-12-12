import type Lenis from "lenis";

// Module-level handle so any component can lock/scroll the page.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Scroll the page (smoothly through Lenis when active). */
export function scrollToY(y: number, opts: { immediate?: boolean; duration?: number } = {}) {
  if (instance) {
    instance.scrollTo(y, { immediate: opts.immediate, duration: opts.duration ?? 1.4, force: true });
  } else {
    window.scrollTo({ top: y, behavior: opts.immediate ? "auto" : "smooth" });
  }
}
