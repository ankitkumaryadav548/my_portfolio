"use client";

import React, { useEffect, useState } from "react";
import { setSoundEnabled } from "@/lib/sound";

/**
 * Hand-drawn speaker/music toggle button (off by default).
 * Toggles gentle synthesized cozy chimes and page-turn SFX.
 */
export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    return () => {
      setSoundEnabled(false);
    };
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={
        enabled
          ? "music: on — mute cozy notebook audio"
          : "music: off — play cozy notebook audio"
      }
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-transform active:translate-y-0.5 sketch-border-soft cursor-pointer ${
        enabled
          ? "bg-[#cdeac0] text-[#24211d] sketch-shadow-sm"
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
          d="M4 9.5 H8.5 L14 5 V19 L8.5 14.5 H4 Z"
          fill={enabled ? "#f4d35e" : "none"}
          stroke="#24211d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {enabled ? (
          <>
            <path
              d="M17 8.5 C18.8 10.2 18.8 13.8 17 15.5"
              stroke="#24211d"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M19.8 6.5 C22.5 9.5 22.5 14.5 19.8 17.5"
              stroke="#24211d"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M17 9 L21.5 15 M21.5 9 L17 15"
            stroke="#c84b31"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}
      </svg>
      <span>{enabled ? "music: on" : "music: off"}</span>
    </button>
  );
}
