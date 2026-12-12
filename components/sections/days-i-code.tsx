"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { gsap } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { useTheme } from "@/lib/theme";

const GITHUB_USERNAME = "Alfin123-stack";

// Contribution scales that follow the notebook palette (blue ink / mint chalk).
const calendarTheme = {
  light: ["#E3E8F4", "#C9D6FF", "#93AEFF", "#5B7FFF", "#2F55FF"],
  dark: ["#24352F", "#2F5C47", "#3F8A68", "#5DBE92", "#7FE0B0"],
};

// Client-only: the calendar measures its own width on mount, which would
// otherwise trip React's hydration check.
const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => <div className="h-[140px] animate-pulse rounded-xl bg-surface" />,
  }
);

export function DaysICode() {
  const box = useRef<HTMLDivElement>(null);
  const scheme = useTheme();
  // Don't fetch/hydrate the calendar until the section is close to the viewport.
  const near = useInView(box, { once: true, margin: "800px 0px" });

  // Once the calendar's cells exist, ripple them in as a wave.
  useEffect(() => {
    const el = box.current;
    if (!el || !window.matchMedia(MQ.ok).matches) return;
    let done = false;
    let tween: gsap.core.Tween | null = null;
    const run = () => {
      const cells = el.querySelectorAll("svg rect");
      if (done || cells.length < 50) return;
      done = true;
      obs.disconnect();
      tween = gsap.fromTo(
        cells,
        { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(2)",
          stagger: { each: 0.006, from: "start" },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    };
    const obs = new MutationObserver(run);
    obs.observe(el, { childList: true, subtree: true });
    run();
    return () => {
      obs.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return (
    <section id="activity" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-page">
        <SectionHeader
          no="05"
          label="activity"
          title="Days I code"
          mode="chars"
          lead={
            <>
              Daily commit history, pulled live from{" "}
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-ink underline underline-offset-4"
              >
                @{GITHUB_USERNAME}
              </a>
              .
            </>
          }
        />

        <Reveal delay={0.1} className="mt-12 overflow-x-auto rounded-3xl bg-surface p-6 sm:p-8">
          <div ref={box} className="min-h-[200px] min-w-[720px] text-ink">
            {near ? (
            <GitHubCalendar
              username={GITHUB_USERNAME}
              colorScheme={scheme}
              theme={calendarTheme}
              blockSize={12}
              blockMargin={4}
              fontSize={12}
              showWeekdayLabels
              errorMessage="Contribution data couldn't be loaded — check your connection and that the GitHub username is public."
              labels={{ totalCount: "{{count}} contributions in the last year" }}
            />
            ) : (
              <div className="h-[140px] rounded-xl bg-surface" />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
