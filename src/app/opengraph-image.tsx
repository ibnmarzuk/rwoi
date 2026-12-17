import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [font, icon] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/Fraunces-SemiBold.ttf")),
    readFile(join(process.cwd(), "src/app/icon.svg")),
  ]);
  const iconSrc = `data:image/svg+xml;base64,${icon.toString("base64")}`;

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
          background: "linear-gradient(135deg, #0f3a2b 0%, #14513b 100%)",
          color: "#fff",
          fontFamily: "Fraunces",
          border: "12px solid #c9a24a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={iconSrc} width={96} height={96} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 44, color: "#fff" }}>ROWI</span>
            <span style={{ fontSize: 24, color: "#c9a24a" }}>{site.name}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.1 }}>
          <span>Extending Mercy.</span>
          <span>Restoring Hope.</span>
          <span style={{ color: "#c9a24a" }}>Transforming Lives.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          Supporting orphans and vulnerable widows with dignity and accountability
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: font, weight: 600, style: "normal" }] },
  );
}
