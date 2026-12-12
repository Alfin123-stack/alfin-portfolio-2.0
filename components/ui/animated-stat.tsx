"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

function parseNumericValue(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, numStr, suffix] = match;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { target: parseFloat(numStr), decimals, suffix };
}

/** Counts up once when scrolled into view; non-numeric values render as-is. */
export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const parsed = useMemo(() => parseNumericValue(value), [value]);
  const [display, setDisplay] = useState(parsed ? "0" : value);

  useEffect(() => {
    if (!parsed || !isInView) return;
    const controls = animate(0, parsed.target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) {
        setDisplay(v.toFixed(parsed.decimals));
      },
    });
    return () => controls.stop();
  }, [isInView, parsed]);

  return (
    <p ref={ref} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
      {parsed ? `${display}${parsed.suffix}` : value}
    </p>
  );
}
