import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft} from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { ArchitectureDiagram } from "@/components/project/architecture-diagram";
import { DeviceShowcase } from "@/components/project/device-showcase";
import { FeatureGrid } from "@/components/project/feature-grid";
import { NextProject } from "@/components/project/next-project";
import { ProjectHero } from "@/components/project/project-hero";
import { ProjectSection } from "@/components/project/project-section";
import { QuickFacts } from "@/components/project/quick-facts";
import { Stepper } from "@/components/project/stepper";
import { TechGrid } from "@/components/project/tech-grid";
import { Timeline } from "@/components/project/timeline";
import { JsonLd } from "@/components/seo/json-ld";
import { clip, pageMeta } from "@/lib/seo";
import { projectJsonLd } from "@/lib/structured-data";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title}: ${project.type.replace(" · ", " ")} case study`,
    description: clip(
      `${project.description} Built with ${project.stack.slice(0, 4).join(", ")} by Muhammad Alfin Alfarizi.`,
    ),
    path: `/projects/${project.slug}`,
    type: "article",
    image: false,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const story = [
    { tag: "The challenge", title: "What needed solving", text: project.problem },
    { tag: "The approach", title: "How I built it", text: project.approach },
    { tag: "The outcome", title: "What came out of it", text: project.outcome },
  ].filter((s): s is { tag: string; title: string; text: string } => Boolean(s.text));

  const host = project.demoLink?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  // Sections are numbered in the order they actually appear.
  let n = 0;
  const no = () => String(++n).padStart(2, "0");

  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <main className="px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <div className="mx-auto max-w-page">
          <Link
            href="/projects"
            className="tap inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} aria-hidden /> All projects
          </Link>

          <ProjectHero project={project} total={projects.length} />

          <QuickFacts project={project} />

          <div className="mt-16 [perspective:1400px]">
            <DeviceShowcase
              mobileShots={project.mobileShots}
              src={project.image}
              alt={`${project.title} — ${project.type} (screenshot of the live interface)`}
              url={host ?? `${project.title} · screenshot`}
              live={Boolean(project.demoLink)}
            />
          </div>

          {/* ───────── The story ───────── */}
          {story.length > 0 && (
            <ProjectSection
              no={no()}
              label="story"
              title="From problem to product"
              lead="Why it exists, how it was built, and what it delivers — in three steps."
            >
              <Timeline items={story} />
            </ProjectSection>
          )}

          {/* ───────── How it works ───────── */}
          {project.flow && (
            <ProjectSection
              no={no()}
              label="how it works"
              title="What a user actually does"
              lead="The journey from opening the app to getting the result, step by step."
            >
              <Stepper steps={project.flow} />
            </ProjectSection>
          )}

          {/* ───────── Key features ───────── */}
          {project.keyFeatures && (
            <ProjectSection no={no()} label="features" title="What it can do">
              <FeatureGrid features={project.keyFeatures} />
            </ProjectSection>
          )}

          {/* ───────── Under the hood ───────── */}
          {project.archLayers && (
            <ProjectSection
              no={no()}
              label="under the hood"
              title="How the pieces fit together"
              lead="Each layer has one job. Data flows left to right (top to bottom on mobile)."
            >
              <ArchitectureDiagram layers={project.archLayers} />
            </ProjectSection>
          )}

          {/* ───────── Tech stack ───────── */}
          <ProjectSection
            no={no()}
            label="tech stack"
            title="Tools I used, and why"
            lead="Grouped by the job each one does in this project."
          >
            <TechGrid stack={project.stack} />
          </ProjectSection>

          <NextProject next={next} />
        </div>
      </main>
    </>
  );
}
