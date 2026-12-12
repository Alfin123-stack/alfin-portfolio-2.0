"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, scrollToY, setLenis } from "@/lib/lenis";
import { MQ } from "@/lib/motion";

function targetY(id: string) {
  if (id === "top" || id === "") return 0;
  const el = document.getElementById(id);
  if (!el) return null;
  return el.getBoundingClientRect().top + window.scrollY;
}

/** Lenis smooth scroll, kept in lock-step with ScrollTrigger. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const firstRender = useRef(true);

  // Create Lenis once.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("anim-ready");

    let tick: ((time: number) => void) | null = null;
    let lenis: Lenis | null = null;

    if (!window.matchMedia(MQ.reduce).matches) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Trigger positions depend on fonts + images — re-measure when ready.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Late layout shifts (calendar, images, fonts) -> re-measure triggers.
    let lastH = document.body.scrollHeight;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      const run = () => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) <= 2) return;
        // Refreshing while a section is pinned would un-pin and re-pin it (a visible jump and a
        // layout shift), so wait until the pin is no longer active.
        if (ScrollTrigger.getAll().some((t) => t.pin && t.isActive)) {
          timer = window.setTimeout(run, 600);
          return;
        }
        lastH = h;
        ScrollTrigger.refresh();
      };
      timer = window.setTimeout(run, 250);
    });
    ro.observe(document.body);

    // Same-page anchors scroll through Lenis instead of jumping.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      const y = targetY(decodeURIComponent(url.hash.slice(1)));
      if (y === null) return;
      e.preventDefault();
      history.pushState(null, "", url.pathname + url.hash);
      scrollToY(y);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      ro.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  // On route change: reset (or jump to hash) and re-measure all triggers.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (firstRender.current) {
      firstRender.current = false;
      if (!hash) return;
    }
    const id = window.setTimeout(() => {
      const y = hash ? targetY(decodeURIComponent(hash)) : 0;
      getLenis()?.scrollTo(y ?? 0, { immediate: true, force: true });
      if (!getLenis()) window.scrollTo(0, y ?? 0);
      ScrollTrigger.refresh();
    }, hash ? 900 : 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <>{children}</>;
}
