import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 30 30",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Hand-drawn style icons (wobbly paths) used in the Expertise cards. */
export const DoodleLayout = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8 Q 15 3 26 8 L26 22 Q 15 26 4 22Z M4 14H26" />
  </svg>
);
export const DoodleServer = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 6 Q 15 3 25 6 M5 14 Q 15 11 25 14 M5 22 Q 15 19 25 22" />
  </svg>
);
export const DoodleDatabase = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 8 Q 15 2 25 8 Q 25 22 15 27 Q 5 22 5 8Z" />
  </svg>
);
export const DoodleSpark = (p: P) => (
  <svg {...base} {...p}>
    <path d="M15 3 L18 12 L27 15 L18 18 L15 27 L12 18 L3 15 L12 12Z" />
  </svg>
);
