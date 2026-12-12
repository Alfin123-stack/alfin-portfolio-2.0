"use client";

import { useEffect, useRef, type RefObject } from "react";

type Target = EventTarget | RefObject<EventTarget | null> | null | undefined;

/**
 * Adds an event listener for the lifetime of the component. The handler is
 * kept in a ref, so a new function identity never re-subscribes.
 * Defaults to `window`; pass `document`, an element, or a ref to change it.
 */
export function useEventListener(
  type: string,
  handler: (event: Event) => void,
  target?: Target,
  options?: AddEventListenerOptions,
) {
  const saved = useRef(handler);
  useEffect(() => {
    saved.current = handler;
  });

  const passive = options?.passive;
  const once = options?.once;

  useEffect(() => {
    const raw = target === undefined ? window : target;
    const el = raw && "current" in raw ? raw.current : raw;
    if (!el) return;
    const fn = (e: Event) => saved.current(e);
    el.addEventListener(type, fn, { passive, once });
    return () => el.removeEventListener(type, fn);
  }, [type, target, passive, once]);
}
