import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/content/projects";
import { ScrollText } from "../motion/scroll-text";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "../ui/button-link";
import { DrawOnView } from "./draw-on-view";

/** Case-study hero: counter, "case study" doodle, big title, description, links. */
export function ProjectHero({ project, total }: { project: Project; total: number }) {
  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="eyebrow">
          Project {project.no} / {String(total).padStart(3, "0")}
        </p>
        <DrawOnView className="relative">
          <span className="font-hand text-2xl text-accent">case study</span>
          <svg
            aria-hidden
            viewBox="0 0 120 12"
            className="absolute -bottom-1 left-0 h-2.5 w-full overflow-visible"
          >
            <path
              data-draw
              d="M2 7 C 30 1 60 11 118 4"
              fill="none"
              className="stroke-accent"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </DrawOnView>
      </div>

      <ScrollText
        as="h1"
        mode="words"
        className="mt-4 font-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-black leading-[0.95] tracking-[-0.045em]"
      >
        {project.title}
      </ScrollText>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Reveal delay={0.2}>
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{project.description}</p>
        </Reveal>
        <Reveal delay={0.3} className="flex flex-wrap gap-3 lg:justify-end">
          {project.demoLink && (
            <ButtonLink
              href={project.demoLink}
              icon={<ExternalLink size={14} aria-hidden />}
              iconPosition="end"
            >
              Live demo
            </ButtonLink>
          )}
          <ButtonLink
            href={project.ghLink}
            variant="outline"
            icon={<Github size={14} aria-hidden />}
            iconPosition="end"
          >
            Source code
          </ButtonLink>
        </Reveal>
      </div>
    </>
  );
}
