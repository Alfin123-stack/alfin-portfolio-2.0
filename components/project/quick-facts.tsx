import type { Project } from "@/content/projects";
import { AnimatedStat } from "@/components/ui/animated-stat";
import { Reveal } from "@/components/motion/reveal";

/** Type / context / counts strip under the hero. */
export function QuickFacts({ project }: { project: Project }) {
  return (
    <Reveal
      as="dl"
      stagger={0.1}
      className="mt-14 grid grid-cols-2 gap-6 border-y-2 border-dashed border-line py-8 md:grid-cols-4"
    >
      <div>
        <dt className="eyebrow">Type</dt>
        <dd className="mt-2 font-display text-xl font-extrabold leading-tight tracking-tight">
          {project.type}
        </dd>
      </div>
      <div>
        <dt className="eyebrow">Context</dt>
        <dd className="mt-2 font-display text-xl font-extrabold leading-tight tracking-tight">
          {project.category === "internship" ? "Internship project" : "Personal project"}
        </dd>
      </div>
      <div>
        <dt className="eyebrow">Technologies</dt>
        <dd className="mt-2">
          <AnimatedStat value={`${project.stack.length}`} />
        </dd>
      </div>
      <div>
        <dt className="eyebrow">{project.flow ? "Steps in the flow" : "Key features"}</dt>
        <dd className="mt-2">
          <AnimatedStat value={`${project.flow?.length ?? project.keyFeatures?.length ?? 0}`} />
        </dd>
      </div>
    </Reveal>
  );
}
