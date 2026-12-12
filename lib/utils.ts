import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Delay for a grid item's reveal animation based on its row/column position
 * rather than raw index, so the wave follows the actual visual grid (a true
 * diagonal cascade) instead of flattening out once the index-based cap is
 * hit. `columns` should match the grid's widest breakpoint.
 */
export function gridStagger(
  index: number,
  columns: number,
  { col = 0.06, row = 0.09, max = 0.6 }: { col?: number; row?: number; max?: number } = {}
) {
  const c = index % columns;
  const r = Math.floor(index / columns);
  return Math.min(c * col + r * row, max);
}
