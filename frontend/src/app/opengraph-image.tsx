import { ImageResponse } from "next/og";

export const alt = "Astro Gyani — Understand Your Stars. Understand Yourself.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0c1220",
          color: "#f6f1e7",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            color: "#d4bc8a",
            textTransform: "uppercase",
          }}
        >
          Astro Gyani
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.05 }}>
          <span>Understand Your Stars.</span>
          <span style={{ color: "#d4bc8a" }}>Understand Yourself.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#d9d0c2" }}>
          Personalized Vedic astrology consultations
        </div>
      </div>
    ),
    { ...size },
  );
}
