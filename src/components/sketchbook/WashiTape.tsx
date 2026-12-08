import React from "react";

interface WashiTapeProps {
  color?: "yellow" | "peach" | "mint" | "lavender" | "kraft";
  rotate?: number;
  className?: string;
}

const TAPE_COLORS: Record<NonNullable<WashiTapeProps["color"]>, string> = {
  yellow: "bg-[#f4d35e]/75",
  peach: "bg-[#f5b995]/75",
  mint: "bg-[#b8e0d2]/75",
  lavender: "bg-[#d6cdea]/75",
  kraft: "bg-[#e3cfa9]/80",
};

/**
 * Translucent masking / washi tape strip with torn-edge SVG teeth
 * that decorates card corners and sticky notes.
 */
export function WashiTape({
  color = "kraft",
  rotate = -3,
  className = "",
}: WashiTapeProps) {
  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none relative h-6 w-24 select-none border-y border-[#24211d]/20 backdrop-blur-[1px] shadow-xs ${TAPE_COLORS[color]} ${className}`}
    >
      {/* Subtle diagonal masking-tape stripes */}
      <div
        className="h-full w-full opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 6px, #24211d 6px, #24211d 7px)",
        }}
      />
    </div>
  );
}
