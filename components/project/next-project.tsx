import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ClipReveal } from "../motion/clip-reveal";
import { ScrollText } from "../motion/scroll-text";

/** Big "next project" card + back link at the bottom of a case study. */
export function NextProject({ next }: { next: Project }) {
  return (
    <section className="mt-28 sm:mt-36">
      <Link
        href={`/projects/${next.slug}`}
        data-cursor="Open"
        className="group grid gap-8 rounded-[2rem] border-2 border-dashed border-muted/40 bg-paper p-6 transition-colors duration-300 hover:bg-surface sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center"
      >
        <div>
          <p className="eyebrow">Next project / {next.no}</p>
          <ScrollText
            as="h2"
            mode="words"
            className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-black leading-[0.98] tracking-[-0.04em]"
          >
            {next.title}
          </ScrollText>
          <p className="mt-4 text-muted">{next.type}</p>
          <span className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={22} aria-hidden />
          </span>
        </div>
        <ClipReveal className="aspect-[16/10] rounded-2xl bg-surface">
          <Image
            src={next.image}
            alt={`${next.title} — ${next.type} (screenshot)`}
            fill
            sizes="(min-width: 1024px) 500px, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </ClipReveal>
      </Link>
      <div className="mt-6 text-center">
        <Link
          href="/projects"
          className="tap inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
        >
          Back to all projects <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
