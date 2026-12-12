import { SectionHeader } from "../ui/section-header";

/** Detail-page section header (kept as a thin adapter over the shared one). */
export function SectionHead({
  no,
  label,
  title,
  lead,
}: {
  no: string;
  label: string;
  title: string;
  lead?: string;
}) {
  return (
    <SectionHeader
      no={no}
      label={label}
      title={title}
      lead={lead}
      titleClassName="mt-3 max-w-lg"
      className="mb-12 gap-4"
    />
  );
}
