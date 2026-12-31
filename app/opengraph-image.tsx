import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Programme SAP MM avec Salama Rhilam, 13 semaines en ligne et en français";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/salama-rhilam-ontario.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#2b45e3", color: "white" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 600, flexShrink: 0, padding: 56 }}>
          <div style={{ fontSize: 30 }}>Salama Rhilam</div>
          <div style={{ fontSize: 64, lineHeight: 1.08, letterSpacing: -2 }}>Passe de débutant à futur analyste SAP MM en 13 semaines</div>
          <div style={{ fontSize: 28 }}>En ligne, en direct et en français</div>
        </div>
        <div style={{ display: "flex", width: 600, height: 630, overflow: "hidden" }}>
          <img src={`data:image/jpeg;base64,${photo}`} alt="" width={840} height={630} style={{ marginLeft: -200 }} />
        </div>
      </div>
    ),
    size,
  );
}
