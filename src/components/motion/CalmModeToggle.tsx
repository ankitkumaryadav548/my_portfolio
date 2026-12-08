"use client";

import React from "react";
import { useSketchMotion } from "./MotionContext";

/**
 * Small "calm mode" toggle placed next to SoundToggle.
 * Lets users pause all floating/drifting animations and remembers the choice in localStorage.
 */
export function CalmModeToggle() {
  const { calmMode, toggleCalmMode } = useSketchMotion();

  return (
    <button
      type="button"
      onClick={toggleCalmMode}
      aria-pressed={calmMode}
      aria-label={
        calmMode
          ? "Turn off calm mode (resume gentle floating)"
          : "Turn on calm mode (pause floating animations)"
      }
      className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-transform active:translate-y-0.5 sketch-border-soft ${
        calmMode
          ? "bg-[#e8e2f6] text-[#24211d] sketch-shadow-sm"
          : "bg-[#fdf8ee] text-[#564f46] hover:bg-[#f6ecd7]"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
      >
        <path
          d="M3 12 Q7.5 7 12 12 T21 12"
          stroke={calmMode ? "#7b7267" : "#2d5a88"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {calmMode && (
          <path
            d="M4 18 L20 6"
            stroke="#c84b31"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}
      </svg>
      <span>{calmMode ? "calm: on" : "calm: off"}</span>
    </button>
  );
}
