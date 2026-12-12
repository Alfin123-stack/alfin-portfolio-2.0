import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { clip, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { abs } from "@/lib/seo";
import { ScrollText } from "@/components/motion/scroll-text";
import { Reveal } from "@/components/motion/reveal";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";

export const metadata: Metadata = pageMeta({
  title: "Projects — AI-Powered Web Apps & Case Studies",
  description: clip(
    `${projects.length} projects by Muhammad Alfin Alfarizi: AI-powered web apps like RecruitAI and AI-Gen-App, plus civic, fintech and e-commerce builds with Next.js, React, Node.js and Supabase.`
  ),
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Projects",
        url: abs("/projects"),
        isPartOf: { "@id": `${abs("/")}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: abs(`/projects/${p.slug}`),
            name: p.title,
          })),
        },
      }}
    />
    <main className="on-dark chalk-dots rounded-b-section bg-board px-5 pb-24 pt-36 text-ink sm:px-8 sm:pb-32 sm:pt-44">
      <div className="mx-auto max-w-page">
        <ScrollText
          as="h1"
          mode="chars"
          className="font-display text-[clamp(3rem,11vw,10rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          All Projects
        </ScrollText>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/60">
            {projects.length} projects across internships and personal builds — from AI platforms
            to small tools I made while learning.
          </p>
        </Reveal>
        <div className="mt-14">
          <ProjectsExplorer projects={projects} />
        </div>
      </div>
    </main>
    </>
  );
}
