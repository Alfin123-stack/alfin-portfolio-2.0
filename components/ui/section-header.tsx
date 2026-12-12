import { ScrollText } from "../motion/scroll-text";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Mode = "words" | "chars" | "fill";

/** "02 / skills" eyebrow + animated <h2>. */
export function SectionTitle({
  no,
  label,
  title,
  mode = "words",
  className,
}: {
  no: string;
  label: string;
  title: string;
  mode?: Mode;
  className?: string;
}) {
  return (
    <>
      <p className="eyebrow">
        {no} / {label}
      </p>
      <ScrollText as="h2" mode={mode} className={cn("section-title mt-4", className)}>
        {title}
      </ScrollText>
    </>
  );
}

/** Two-column section header: title on the left, short lead on the right. */
export function SectionHeader({
  no,
  label,
  title,
  mode,
  lead,
  titleClassName,
  className,
}: {
  no: string;
  label: string;
  title: string;
  mode?: Mode;
  lead?: React.ReactNode;
  titleClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 md:items-end", className)}>
      <div>
        <SectionTitle no={no} label={label} title={title} mode={mode} className={titleClassName} />
      </div>
      {lead && (
        <Reveal delay={0.1} className="max-w-sm md:ml-auto">
          <p className="text-[15px] leading-relaxed text-muted">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
