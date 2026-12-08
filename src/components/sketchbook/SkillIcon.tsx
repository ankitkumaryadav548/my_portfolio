"use client";

import React from "react";
import type { IconType } from "react-icons";
import { DiJava } from "react-icons/di";
import {
  SiAxios,
  SiChartdotjs,
  SiCloudinary,
  SiCplusplus,
  SiExpress,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLeaflet,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiSpringboot,
  SiTailwindcss,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";

interface SkillIconProps {
  /** Key mapped in content.ts (e.g. "react", "mongodb", "dijkstra") */
  icon?: string;
  /** Skill name used for the fallback initial bubble */
  name: string;
  /** Highlights the brand color when the skill is selected/tapped */
  active?: boolean;
  className?: string;
}

interface BrandIconEntry {
  Component: IconType;
  brandColor: string;
}

/**
 * Single icon lookup table mapping skill keys from content.ts
 * to bundled react-icons components and readable brand colors.
 */
const BRAND_ICON_MAP: Record<string, BrandIconEntry> = {
  javascript: { Component: SiJavascript, brandColor: "#b58900" },
  java: { Component: DiJava, brandColor: "#d97706" },
  cplusplus: { Component: SiCplusplus, brandColor: "#00599c" },
  htmlcss: { Component: SiHtml5, brandColor: "#e34f26" },
  python: { Component: SiPython, brandColor: "#3776ab" },
  react: { Component: SiReact, brandColor: "#0284c7" },
  nextjs: { Component: SiNextdotjs, brandColor: "#0f172a" },
  tailwindcss: { Component: SiTailwindcss, brandColor: "#06b6d4" },
  framermotion: { Component: SiFramer, brandColor: "#7c3aed" },
  vite: { Component: SiVite, brandColor: "#646cff" },
  nodejs: { Component: SiNodedotjs, brandColor: "#339933" },
  express: { Component: SiExpress, brandColor: "#334155" },
  springboot: { Component: SiSpringboot, brandColor: "#5b9a2f" },
  socketio: { Component: SiSocketdotio, brandColor: "#1f2937" },
  jwt: { Component: SiJsonwebtokens, brandColor: "#c026d3" },
  mongodb: { Component: SiMongodb, brandColor: "#3f9142" },
  mongoose: { Component: SiMongoose, brandColor: "#880000" },
  postgresql: { Component: SiPostgresql, brandColor: "#336791" },
  leaflet: { Component: SiLeaflet, brandColor: "#199900" },
  chartjs: { Component: SiChartdotjs, brandColor: "#e11d48" },
  cloudinary: { Component: SiCloudinary, brandColor: "#3448c5" },
  axios: { Component: SiAxios, brandColor: "#5a29e4" },
  zod: { Component: SiZod, brandColor: "#3e67b1" },
  git: { Component: SiGit, brandColor: "#f05032" },
  github: { Component: SiGithub, brandColor: "#6e5494" },
  vercel: { Component: SiVercel, brandColor: "#0f172a" },
  postman: { Component: SiPostman, brandColor: "#ff6c37" },
};

const DOODLE_BRAND_COLORS: Record<string, string> = {
  restapi: "#2d5a88",
  nextauth: "#7c3aed",
  recharts: "#0284c7",
  dsa: "#3c6e47",
  dijkstra: "#c84b31",
  astar: "#2d5a88",
  kruskal: "#3c6e47",
  dp: "#9a6700",
  complexity: "#c84b31",
};

/**
 * Renders a skill logo (or hand-drawn CS doodle) inside a small paper-colored
 * circle with a sketchy border. Uses calm ink by default and switches to brand
 * color on hover, keyboard focus, or tap. Decorative only (aria-hidden).
 */
export function SkillIcon({
  icon,
  name,
  active = false,
  className = "h-7 w-7 sm:h-8 sm:w-8",
}: SkillIconProps) {
  const key = icon?.trim().toLowerCase() ?? "";
  const brandEntry = BRAND_ICON_MAP[key];
  const doodleColor = DOODLE_BRAND_COLORS[key];
  const brandColor = brandEntry?.brandColor ?? doodleColor ?? "#2d5a88";

  return (
    <span
      aria-hidden="true"
      data-active={active ? "true" : "false"}
      style={{ "--brand-color": brandColor } as React.CSSProperties}
      className={`skill-logo-color inline-flex shrink-0 items-center justify-center rounded-full border-[1.75px] border-[#24211d] bg-[#fdf8ee] shadow-[1px_1.5px_0px_#24211d] ${className}`}
    >
      {brandEntry ? (
        <brandEntry.Component className="h-[17px] w-[17px] sm:h-[19px] sm:w-[19px]" />
      ) : doodleColor ? (
        <CoreDoodle kind={key} />
      ) : (
        /* Fallback hand-drawn initial if icon key is missing or unknown */
        <span className="font-[family-name:var(--font-heading)] text-lg font-bold leading-none">
          {name.trim().charAt(0).toUpperCase() || "?"}
        </span>
      )}
    </span>
  );
}

/**
 * Original hand-drawn SVG doodles for CS algorithms & tools without brand logos.
 */
function CoreDoodle({ kind }: { kind: string }) {
  switch (kind) {
    case "dsa":
      // Binary tree nodes doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M12 7 L6.5 16 M12 7 L17.5 16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="6" r="2.6" fill="#f4d35e" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="6" cy="17" r="2.6" fill="#b8e0d2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="17" r="2.6" fill="#b8e0d2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "dijkstra":
      // Shortest-path weighted graph doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M5 17 L11 7 L19 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 17 L19 14" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="5" cy="17" r="2.4" fill="#f5b995" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="11" cy="7" r="2.4" fill="#f4d35e" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="19" cy="14" r="2.4" fill="#cdeac0" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "astar":
      // Heuristic map route with target star
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M4 18 Q9 16 11 11 T18 6" stroke="currentColor" strokeWidth="1.9" strokeDasharray="2.5 2.5" strokeLinecap="round" />
          <circle cx="4.5" cy="18" r="2.2" fill="#a8dadc" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 3.5 L19 6 L21.5 6.5 L19.5 8 L20 10.5 L18 9 L16 10.5 L16.5 8 L14.5 6.5 L17 6 Z" fill="#f4d35e" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "kruskal":
      // Minimum spanning tree connected nodes
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M6 6 L12 12 L18 6 M12 12 V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="6" cy="6" r="2.2" fill="#d6cdea" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="18" cy="6" r="2.2" fill="#d6cdea" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.2" fill="#f4d35e" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="19" r="2.2" fill="#b8e0d2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "dp":
      // Memoization DP grid doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <rect x="4" y="5" width="16" height="14" rx="2" fill="#fff2a6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 10 H20 M4 14.5 H20 M9.5 5 V19 M14.5 5 V19" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "complexity":
      // Stopwatch / Big-O clock doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M10 3 H14 M12 3 V5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="13" r="7" fill="#ffd9c2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 9.5 V13 L15 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "restapi":
      // Endpoint arrows `< >` doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M9 8 L4.5 12 L9 16 M15 8 L19.5 12 L15 16 M13 6 L11 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "nextauth":
      // Auth shield doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M12 4 L19 6.8 V12 C19 16.2 15.8 19.3 12 20.5 C8.2 19.3 5 16.2 5 12 V6.8 Z" fill="#e8e2f6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="11.5" r="2" fill="currentColor" />
          <path d="M12 13.5 V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "recharts":
      // Mini bar chart doodle
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
          <path d="M4 19 H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="6" y="12" width="3" height="7" fill="#a8dadc" stroke="currentColor" strokeWidth="1.4" />
          <rect x="10.5" y="7" width="3" height="12" fill="#f4d35e" stroke="currentColor" strokeWidth="1.4" />
          <rect x="15" y="10" width="3" height="9" fill="#f5b995" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return null;
  }
}
