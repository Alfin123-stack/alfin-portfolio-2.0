"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToY } from "@/lib/lenis";
import { useAnim } from "@/components/motion/use-anim";
import { useEventListener } from "./use-event-listener";

/**
 * Horizontal card carousel behaviour.
 *  - Desktop (tall enough): the section PINS and vertical scroll drives the
 *    cards sideways; the focused card scales up, the others dim.
 *  - Mobile / reduced motion: native scroll-snap track.
 * Returns the refs to attach, the arrow state and a `go(dir)` for the arrows.
 */
export function usePinnedCarousel() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const thumbEl = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const pinCtl = useRef<{ go: (dir: 1 | -1) => void } | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const setThumb = (left: number, width: number) => {
    const t = thumbEl.current;
    if (!t) return;
    t.style.left = `${left}%`;
    t.style.width = `${width}%`;
  };

  // Native (non-pinned) carousel state.
  const updateNative = useCallback(() => {
    const el = track.current;
    if (!el || sec.current?.dataset.pinned === "true") return;
    const max = el.scrollWidth - el.clientWidth;
    const width = Math.min(1, el.clientWidth / el.scrollWidth) * 100;
    setThumb(max > 0 ? (el.scrollLeft / max) * (100 - width) : 0, width);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(max <= 2 || el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => updateNative(), [updateNative]);
  useEventListener("scroll", updateNative, track, { passive: true });
  useEventListener("resize", updateNative);

  useAnim(sec, ({ desktop }) => {
    const s = sec.current;
    const t = track.current;
    if (!s || !t || !desktop || window.innerHeight < 560) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", t);
    if (!cards.length) return;

    s.dataset.pinned = "true";
    t.scrollLeft = 0;
    const bg = s.querySelector<HTMLElement>("[data-bg]");
    const total = String(cards.length).padStart(2, "0");

    // Fit cards into short viewports: measure natural height, scale down if needed.
    let fit = 1;
    const measure = () => {
      gsap.set(cards, { clearProps: "height" });
      t.style.height = "";
      const H = Math.max(...cards.map((c) => c.offsetHeight));
      const content = inner.current?.offsetHeight ?? 0;
      const avail = window.innerHeight - 110;
      fit = content > avail ? Math.max(0.55, (H - (content - avail)) / H) : 1;
      if (fit < 1) {
        gsap.set(cards, { height: H, transformOrigin: "50% 0%" });
        t.style.height = `${Math.round(H * fit)}px`;
      }
    };
    measure();

    const dist = () => Math.max(0, t.scrollWidth - t.clientWidth);
    const stops = () => {
      const d = dist();
      return Array.from(new Set(cards.map((c) => Math.round(Math.min(c.offsetLeft, d)))));
    };

    const tl = gsap.timeline({ defaults: { ease: "none" } });
    tl.to(t, { x: () => -dist(), duration: 1 }, 0).to({}, { duration: 0.18 }, 1);
    if (bg) tl.fromTo(bg, { xPercent: 6 }, { xPercent: -32, duration: 1.18 }, 0);

    let activeIdx = 0;
    const update = () => {
      const vw = window.innerWidth;
      const p = Math.min(1, st.progress / (1 / 1.18));
      const ref = vw * (0.28 + 0.44 * p);
      let best = 0;
      let bestT = -1;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const k = Math.max(0, 1 - Math.abs(r.left + r.width / 2 - ref) / (vw * 0.5));
        gsap.set(c, { scale: (0.9 + 0.1 * k) * fit, opacity: 0.45 + 0.55 * k });
        if (k > bestT) {
          bestT = k;
          best = i;
        }
      });
      cards.forEach((c, i) => (c.dataset.active = i === best ? "true" : "false"));
      if (best !== activeIdx || counter.current?.textContent === "") {
        activeIdx = best;
        if (counter.current) counter.current.textContent = `${String(best + 1).padStart(2, "0")} / ${total}`;
      }
      const w = Math.min(1, t.clientWidth / t.scrollWidth) * 100;
      setThumb(st.progress ? Math.min(1, p) * (100 - w) : 0, w);
      setAtStart(p < 0.01);
      setAtEnd(p > 0.985);
    };

    const st = ScrollTrigger.create({
      trigger: s,
      start: "top top",
      end: () => "+=" + (dist() + window.innerHeight * 0.25),
      pin: true,
      pinType: "transform",
      scrub: 0.8,
      invalidateOnRefresh: true,
      animation: tl,
      onRefreshInit: measure,
      onUpdate: update,
      onRefresh: update,
    });

    const toStop = (x: number) => {
      const d = dist();
      const p = d ? x / d / 1.18 : 0;
      scrollToY(st.start + p * (st.end - st.start), { duration: 1.2 });
    };
    pinCtl.current = {
      go(dir) {
        const cur = -(gsap.getProperty(t, "x") as number);
        const list = stops();
        const target =
          dir === 1 ? list.find((x) => x > cur + 4) : [...list].reverse().find((x) => x < cur - 4);
        if (target !== undefined) toStop(target);
        else if (dir === -1) toStop(0);
      },
    };

    const onFocus = (e: FocusEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
      if (c) toStop(Math.min(c.offsetLeft, dist()));
    };
    t.addEventListener("focusin", onFocus);
    update();

    return () => {
      t.removeEventListener("focusin", onFocus);
      pinCtl.current = null;
      delete s.dataset.pinned;
      cards.forEach((c) => {
        gsap.set(c, { clearProps: "scale,opacity,height,transformOrigin" });
        c.dataset.active = "true";
      });
      gsap.set(t, { clearProps: "transform" });
      t.style.height = "";
      requestAnimationFrame(updateNative);
    };
  });

  function go(dir: 1 | -1) {
    if (pinCtl.current) return pinCtl.current.go(dir);
    const el = track.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return { sec, track, inner, thumbEl, counter, atStart, atEnd, go };
}
