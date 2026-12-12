import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Ref } from "react";
import { cn } from "@/lib/utils";
import { IconButton } from "./icon-button";

/** Counter (pinned mode only) + previous / next arrows. */
export function CarouselControls({
  counterRef,
  atStart,
  atEnd,
  onGo,
}: {
  counterRef: Ref<HTMLSpanElement>;
  atStart: boolean;
  atEnd: boolean;
  onGo: (dir: 1 | -1) => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <span
        ref={counterRef}
        aria-hidden
        className="mr-2 hidden text-sm tabular-nums text-muted group-data-[pinned=true]/sec:block"
      />
      <IconButton
        label="Previous"
        variant="outline"
        onClick={() => onGo(-1)}
        disabled={atStart}
        className={cn(atStart && "pointer-events-none opacity-35")}
      >
        <ArrowLeft size={16} />
      </IconButton>
      <IconButton
        label="Next"
        variant="solid"
        onClick={() => onGo(1)}
        disabled={atEnd}
        className={cn(atEnd && "pointer-events-none opacity-35")}
      >
        <ArrowRight size={16} />
      </IconButton>
    </div>
  );
}
