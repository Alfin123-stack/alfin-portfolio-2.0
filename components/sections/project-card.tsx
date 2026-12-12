import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ClipReveal } from "@/components/motion/clip-reveal";
import { Reveal } from "@/components/motion/reveal";

export function ProjectCard({ project, tone = "dark" }: { project: Project; tone?: "dark" | "light" }) {
  return (
    <Link href={`/projects/${project.slug}`} data-cursor="View" className="group block">
      <div className={cn("rounded-2xl p-2.5", tone === "dark" ? "bg-chalk" : "bg-surface")}>
        <div className="relative">
          <ClipReveal className="aspect-[16/10] rounded-xl bg-paper">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.type} (screenshot)`}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
          </ClipReveal>
          {/* Soft bottom fade — hides OS watermarks/scrollbars in raw screenshots */}
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-10 rounded-b-xl bg-gradient-to-t to-transparent",
              tone === "dark" ? "from-chalk" : "from-surface",
            )}
          />
          <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-accent text-accent-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight size={16} aria-hidden />
          </span>
        </div>
      </div>
      <Reveal delay={0.15} y={22}>
        <h3 className={cn("mt-4 text-lg font-semibold tracking-tight", "text-ink")}>{project.title}</h3>
        <p className={cn("mt-0.5 text-sm", "text-muted")}>{project.type}</p>
      </Reveal>
    </Link>
  );
}
