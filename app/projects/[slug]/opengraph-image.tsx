import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { ogFonts } from "@/lib/og-fonts";

export const alt = "Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Notebook-style share card: graph paper, big title, stack chips. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  const title = p?.title ?? "Project";
  const type = p?.type ?? "";
  const stack = (p?.stack ?? []).slice(0, 5);
  const fonts = await ogFonts();
  const fs = title.length > 22 ? 96 : title.length > 14 ? 120 : 150;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#FBFAF5",
          backgroundImage:
            "linear-gradient(#C9D6EC 1px, transparent 1px), linear-gradient(90deg, #C9D6EC 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          color: "#161B3A",
          fontFamily: "Gabarito",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#2F55FF", fontFamily: "Fragment Mono" }}>
          <div style={{ display: "flex" }}>Project {p?.no} · case study</div>
          <div style={{ display: "flex", color: "#161B3A" }}>{site.shortName}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: fs, fontWeight: 900, letterSpacing: -6, lineHeight: 0.95, display: "flex" }}>
            {title}
          </div>
          <div style={{ fontSize: 34, marginTop: 24, display: "flex", color: "#5A6180" }}>{type}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {stack.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                fontSize: 24,
                padding: "10px 22px",
                borderRadius: 999,
                background: "#2F55FF",
                color: "#fff",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
