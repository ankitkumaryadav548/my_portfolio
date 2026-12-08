import { ImageResponse } from "next/og";
import { portfolioContent } from "@/data/content";

export const alt = `${portfolioContent.profile.name} — CSE student at LPU | ${portfolioContent.profile.targetRole}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Dynamically generates the Open Graph social preview card
 * matching the cream-paper sketchbook aesthetic.
 */
export default function OpenGraphImage() {
  const { name, tagline, targetRole } = portfolioContent.profile;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          backgroundColor: "#fdf8ee",
          border: "14px solid #e9dfc9",
          color: "#24211d",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 24,
              padding: "8px 18px",
              border: "3px solid #24211d",
              borderRadius: 14,
              backgroundColor: "#f4d35e",
              fontWeight: 700,
            }}
          >
            {targetRole}
          </span>
          <span style={{ fontSize: 22, color: "#564f46" }}>
            CSE student at LPU (2024–2028)
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>
            {`hello, I'm ${name}`}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#564f46", maxWidth: "85%" }}>
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px dashed #7b7267",
            paddingTop: 22,
            fontSize: 22,
            color: "#c84b31",
          }}
        >
          <span>Hand-drawn Sketchbook Portfolio</span>
          <span>Projects · Training · Skills · Contact</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
