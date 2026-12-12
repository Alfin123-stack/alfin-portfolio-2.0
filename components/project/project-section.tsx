import type { ReactNode } from "react";
import { SectionHead } from "./section-head";

/** Numbered case-study section: spacing + header + content. */
export function ProjectSection({
  no,
  label,
  title,
  lead,
  children,
}: {
  no: string;
  label: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-28 sm:mt-36">
      <SectionHead no={no} label={label} title={title} lead={lead} />
      {children}
    </section>
  );
}
