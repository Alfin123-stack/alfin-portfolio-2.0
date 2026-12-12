/**
 * Hand-drawn notes around the wordmark (xl screens only, decorative).
 * Hero animates the `[data-fade]`, `[data-intro]` and `[data-draw]` hooks below.
 */
export function HeroDoodles() {
  return (
    <div
      data-fade
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 hidden xl:block short:hidden"
    >
      <div className="relative mx-auto h-full max-w-[1800px]">
        <svg
          data-intro
          data-gsap
          viewBox="0 0 330 200"
          className="absolute left-[7%] top-[34%] h-auto w-[clamp(240px,23vw,330px)] overflow-visible"
        >
          <text x="0" y="40" className="fill-accent font-hand" fontSize="34" transform="rotate(-6 0 40)">
            yep, that&apos;s me!
          </text>
          <g
            fill="none"
            className="stroke-accent"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path data-draw d="M60 62 C 130 100 190 80 250 120 C 270 132 285 145 292 160" />
            <path data-draw d="M292 160 L 272 156 M292 160 L 290 138" />
          </g>
        </svg>
        <svg
          data-intro
          data-gsap
          viewBox="0 0 300 140"
          className="absolute right-[2%] top-[21%] h-auto w-[clamp(220px,21vw,300px)] overflow-visible"
        >
          <ellipse
            data-draw
            cx="150"
            cy="70"
            rx="138"
            ry="52"
            fill="none"
            className="stroke-accent"
            strokeWidth="3.4"
            strokeLinecap="round"
            transform="rotate(-4 150 70)"
          />
          <text x="46" y="82" className="fill-ink font-hand" fontSize="34" transform="rotate(-4 150 70)">
            open to work
          </text>
        </svg>
        <svg
          data-intro
          data-gsap
          viewBox="0 0 70 70"
          className="absolute bottom-[22%] right-[8%] h-[70px] w-[70px] overflow-visible"
        >
          <path
            data-draw
            d="M35 4 L42 27 L66 27 L47 41 L54 65 L35 50 L16 65 L23 41 L4 27 L28 27Z"
            fill="none"
            className="stroke-accent"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
