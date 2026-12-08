"use client";

import React from "react";
import { Float } from "@/components/motion/Float";
import { WashiTape } from "./WashiTape";

interface PaperCardProps {
  children: React.ReactNode;
  tapeColor?: "yellow" | "peach" | "mint" | "lavender" | "kraft";
  showTapeCorners?: boolean;
  floatTape?: boolean;
  className?: string;
}

/**
 * Reusable hand-drawn index card with organic border, ink shadow,
 * and optional masking-tape corners.
 */
export function PaperCard({
  children,
  tapeColor = "yellow",
  showTapeCorners = false,
  floatTape = false,
  className = "",
}: PaperCardProps) {
  const leftTape = (
    <WashiTape color={tapeColor} rotate={-28} className="h-5 w-16" />
  );
  const rightTape = (
    <WashiTape color={tapeColor} rotate={26} className="h-5 w-16" />
  );

  return (
    <div
      className={`relative dot-grid-paper sketch-border sketch-shadow p-5 sm:p-6 ${className}`}
    >
      {showTapeCorners && (
        <>
          <div className="absolute -left-5 -top-3 z-10">
            {floatTape ? (
              <Float amplitude={2.5} duration={4.8} rotate={1.2}>
                {leftTape}
              </Float>
            ) : (
              leftTape
            )}
          </div>
          <div className="absolute -right-5 -top-3 z-10">
            {floatTape ? (
              <Float amplitude={2.5} duration={5.3} rotate={1.2}>
                {rightTape}
              </Float>
            ) : (
              rightTape
            )}
          </div>
        </>
      )}
      {children}
    </div>
  );
}
