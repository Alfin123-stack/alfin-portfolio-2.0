import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogFonts } from "@/lib/og-fonts";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const fonts = await ogFonts();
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
        <div style={{ fontSize: 28, display: "flex", color: "#2F55FF", fontFamily: "Fragment Mono" }}>{site.role} · {site.focus}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 300, fontWeight: 900, letterSpacing: -14, lineHeight: 0.85, display: "flex" }}>
            Alfin
          </div>
          <div style={{ fontSize: 30, marginTop: 28, display: "flex" }}>{site.name}</div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
