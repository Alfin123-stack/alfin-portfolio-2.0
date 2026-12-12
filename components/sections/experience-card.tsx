import Image from "next/image";
import { FileText, MapPin } from "lucide-react";
import type { Experience } from "@/content/experience";
import { TagList } from "@/components/ui/tag-list";

/** One role / program card inside the Experience carousel (`data-card` is driven by the carousel). */
export function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <article
      data-card
      data-active="true"
      className="group/card flex w-[86%] shrink-0 snap-start flex-col rounded-3xl bg-surface p-6 sm:w-[420px] sm:p-7 lg:w-[460px]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">
          {exp.period}
        </span>
        {exp.location && (
          <span className="flex items-center gap-1 text-xs text-muted">
            <MapPin size={12} aria-hidden /> {exp.location}
          </span>
        )}
      </div>

      <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight">{exp.role}</h3>
      <p className="mt-1 text-sm text-muted">{exp.org}</p>

      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink/80 transition-opacity duration-500 group-data-[active=false]/card:opacity-50">
        {exp.points.map((point, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink" aria-hidden />
            {point}
          </li>
        ))}
      </ul>

      {exp.stack && <TagList items={exp.stack} className="mt-5" />}

      {(exp.proofImage || exp.certificateUrl) && (
        <div className="mt-auto pt-6">
          {exp.proofImage && (
            <div className="max-w-[280px] overflow-hidden rounded-xl ring-1 ring-line">
              <Image
                src={exp.proofImage}
                alt={exp.proofLabel ?? `${exp.org} proof`}
                width={480}
                height={150}
                className="h-auto w-full"
              />
            </div>
          )}
          {exp.certificateUrl && (
            <a
              href={exp.certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4"
            >
              {exp.certificateThumb && (
                <span className="relative block aspect-[1.41/1] w-28 shrink-0 overflow-hidden rounded-lg bg-paper ring-1 ring-line">
                  <Image
                    src={exp.certificateThumb}
                    alt={exp.certificateLabel ?? `${exp.org} certificate`}
                    fill
                    sizes="112px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm font-medium underline-offset-4 group-hover:underline">
                <FileText size={14} aria-hidden />
                {exp.certificateLabel ?? "View certificate"}
              </span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
