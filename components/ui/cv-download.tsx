import { Download } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";

/** One download button per CV language (files are listed in content/site.ts → resumes). */
export function CvDownload({ variant = "buttons" }: { variant?: "buttons" | "links" }) {
  if (variant === "links") {
    return (
      <span className="inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {site.resumes.map((r) => (
          <a
            key={r.lang}
            href={r.url}
            download={r.filename}
            aria-label={`Download CV in ${r.label}`}
            className="tap text-sm font-medium underline underline-offset-4"
          >
            Download CV · {r.lang}
          </a>
        ))}
      </span>
    );
  }
  return (
    <>
      {site.resumes.map((r, i) => (
        <ButtonLink
          key={r.lang}
          href={r.url}
          download
          variant={i === 0 ? "primary" : "outline"}
          icon={<Download size={15} aria-hidden />}
          aria-label={`Download CV in ${r.label}`}
        >
          CV · {r.lang}
        </ButtonLink>
      ))}
    </>
  );
}
