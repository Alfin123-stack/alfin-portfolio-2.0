import { readFile } from "node:fs/promises";
import path from "node:path";

const read = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules", pkg, "files", file));

/** Brand fonts for next/og (satori needs .woff/.ttf — not woff2). */
export async function ogFonts() {
  const [display, mono] = await Promise.all([
    read("@fontsource/gabarito", "gabarito-latin-900-normal.woff"),
    read("@fontsource/fragment-mono", "fragment-mono-latin-400-normal.woff"),
  ]);
  return [
    { name: "Gabarito", data: display, weight: 900 as const, style: "normal" as const },
    { name: "Fragment Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}
