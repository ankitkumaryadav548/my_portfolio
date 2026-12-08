import { ImageResponse } from "next/og";
import { portfolioContent } from "@/data/content";

export const alt = `${portfolioContent.profile.name} – ${portfolioContent.profile.targetRole} | ${portfolioContent.profile.college}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Open Graph preview card for Recruiter Mode (/recruiter).
 */
export default function RecruiterOpenGraphImage() {
  const { name, targetRole, college } = portfolioContent.profile;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          backgroundColor: "#fdf8ee",
          border: "12px solid #e9dfc9",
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
              fontSize: 22,
              padding: "8px 18px",
              border: "2px solid #24211d",
              borderRadius: 10,
              backgroundColor: "#f4d35e",
              fontWeight: 700,
            }}
          >
            Recruiter Summary
          </span>
          <span style={{ fontSize: 22, color: "#564f46" }}>{college}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.08 }}>
            {name}
          </div>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 700, color: "#2d5a88" }}>
            {targetRole}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #7b7267",
            paddingTop: 22,
            fontSize: 22,
            color: "#564f46",
          }}
        >
          <span>Summary · Skills · Projects · Training · Certifications</span>
          <span style={{ color: "#c84b31", fontWeight: 700 }}>/recruiter</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
