import { ImageResponse } from "next/og";

export const alt = "Caprera Pizza — Pizzeria artisanale à Saint-Martin-sur-le-Pré";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Branded, typographic share card — no photo, nothing fabricated.
 * Warm oven palette matching the site.
 */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(120% 100% at 75% 15%, #2a2417 0%, #191712 45%, #121110 100%)",
          color: "#f4ead6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#c8a24d",
            fontFamily: "Helvetica, sans-serif",
          }}
        >
          Pizzeria artisanale
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 118, lineHeight: 1, fontWeight: 600 }}>
            Caprera<span style={{ color: "#c8a24d" }}>.</span> Pizza
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 40, fontStyle: "italic", color: "#c9b79c" }}>
            Plus de goût, plus de plaisir.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 28,
            color: "#c9b79c",
            fontFamily: "Helvetica, sans-serif",
          }}
        >
          <div style={{ display: "flex" }}>2 rue des Castors · Saint-Martin-sur-le-Pré</div>
          <div style={{ display: "flex", color: "#f4ead6", fontWeight: 700 }}>03 51 15 12 43</div>
        </div>
      </div>
    ),
    size,
  );
}
