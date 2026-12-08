"use client";

import React from "react";
import { Float } from "@/components/motion/Float";
import { WashiTape } from "./WashiTape";

interface StickyNoteProps {
  title?: string;
  headingAs?: "h2" | "h3";
  children: React.ReactNode;
  color?: "yellow" | "peach" | "mint" | "lavender";
  rotate?: number;
  float?: boolean;
  className?: string;
}

const NOTE_COLORS: Record<NonNullable<StickyNoteProps["color"]>, string> = {
  yellow: "bg-[#fff2a6]",
  peach: "bg-[#ffd9c2]",
  mint: "bg-[#d7f3e8]",
  lavender: "bg-[#e8e2f6]",
};

/**
 * Tactile tilted sticky note with a top tape strip and curled shadow.
 * Wrapped in <Float> by default for a subtle paper bob.
 */
export function StickyNote({
  title,
  headingAs = "h3",
  children,
  color = "yellow",
  rotate = 1.5,
  float = true,
  className = "",
}: StickyNoteProps) {
  const HeadingTag = headingAs;
  const note = (
    <aside
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`relative border-2 border-[#24211d] p-5 pt-7 shadow-[4px_5px_0px_rgba(36,33,29,0.85)] ${NOTE_COLORS[color]} ${className}`}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <WashiTape color="kraft" rotate={-2} className="h-5 w-20" />
      </div>
      {title && (
        <HeadingTag className="mb-1.5 font-[family-name:var(--font-heading)] text-2xl font-bold text-[#24211d]">
          {title}
        </HeadingTag>
      )}
      <div className="text-base leading-relaxed text-[#24211d]">{children}</div>
    </aside>
  );

  if (!float) return note;

  return (
    <Float amplitude={5} duration={5.2} rotate={1}>
      {note}
    </Float>
  );
}
