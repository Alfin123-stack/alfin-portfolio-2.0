"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
export type ThemePref = Theme | "system";

const KEY = "theme-pref";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

export function applyPref(pref: ThemePref) {
  const t = pref === "system" ? systemTheme() : pref;
  document.documentElement.dataset.theme = t;
  try {
    if (pref === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {}
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/** The theme currently applied to <html>. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"),
    () => "light"
  );
}

/** The saved preference (light / dark / system) + a setter that applies it. */
export function useThemePref(): [ThemePref | null, (pref: ThemePref) => void] {
  const [pref, setPref] = useState<ThemePref | null>(null);

  useEffect(() => {
    setPref(getPref());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => getPref() === "system" && applyPref("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const choose = (next: ThemePref) => {
    setPref(next);
    applyPref(next);
  };
  return [pref, choose];
}
