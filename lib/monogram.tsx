import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Bodoni KG on paper, ink and a serial-red rule. Bodoni Moda Bold, static woff (satori takes no woff2 or variable fonts).
export async function monogram(px: number) {
  const font = await readFile(join(process.cwd(), "app/fonts/BodoniModa-Bold.woff"));
  const u = px / 32;
  return new ImageResponse(
    (
      <div
        style={{
          width: px,
          height: px,
          borderRadius: 7 * u,
          background: "#dde7e1",
          border: `${1.5 * u}px solid #142640`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ color: "#142640", fontFamily: "Bodoni", fontSize: 17 * u, lineHeight: 1, letterSpacing: -0.5 * u }}>KG</span>
        <div style={{ width: 14 * u, height: 1.5 * u, background: "#b0261c", marginTop: 1.5 * u }} />
      </div>
    ),
    { width: px, height: px, fonts: [{ name: "Bodoni", data: font, weight: 700, style: "normal" }] }
  );
}
