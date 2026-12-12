"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { gsap } from "@/lib/gsap";
import { ProjectCard } from "@/components/sections/project-card";
import { Reveal } from "@/components/motion/reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { useAnim } from "@/components/motion/use-anim";

export function Projects() {
  const root = useRef<HTMLElement>(null);

  useAnim(root, ({ desktop }) => {
    const el = root.current;
    if (!el) return;

    // "Curtain": the black section grows to full width as it arrives.
    gsap.fromTo(
      el,
      {
        scale: desktop ? 0.92 : 0.96,
        borderTopLeftRadius: 80,
        borderTopRightRadius: 80,
        transformOrigin: "50% 0%",
      },
      {
        scale: 1,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true },
      }
    );

    // Heading halves slide in from opposite sides and meet.
    const left = el.querySelector("[data-l]");
    const right = el.querySelector("[data-r]");
    const heading = el.querySelector("[data-heading]");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: heading, start: "top 92%", end: "top 40%", scrub: 0.6 },
    });
    tl.fromTo(left, { xPercent: -45, opacity: 0.2 }, { xPercent: 0, opacity: 1 }, 0).fromTo(
      right,
      { xPercent: 45, opacity: 0.2 },
      { xPercent: 0, opacity: 1 },
      0
    );
  });

  return (
    <section
      ref={root}
      id="work"
      className="on-dark relative z-10 chalk-dots rounded-b-section bg-board px-5 pb-24 pt-24 text-ink sm:px-8 sm:pb-32 sm:pt-32"
    >
      <div className="mx-auto max-w-page">
        <p className="eyebrow mb-4">03 / work</p>
        <h2
          data-heading
          className="font-display text-[clamp(3rem,11vw,10rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          <span data-l className="inline-block">
            Selected
          </span>{" "}
          <span data-r className="inline-block">
            Work
          </span>
        </h2>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Whether it&apos;s an AI-powered platform, a civic web app, or a real-time dashboard —
            here are the products I&apos;m proudest of, from internship work to personal builds.
          </p>
          <Magnetic>
            <Link
              href="/projects"
              className="btn-outline shrink-0 border-transparent bg-accent text-accent-ink hover:bg-ink hover:text-paper"
            >
              See all work <ArrowRight size={15} aria-hidden />
            </Link>
          </Magnetic>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
