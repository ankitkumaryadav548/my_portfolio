import React from "react";
import type { DoodleKind } from "@/types/portfolio";

interface DoodleProps {
  className?: string;
  color?: string;
}

/**
 * Original inline SVG hand-drawn star doodle for accents and bullet markers.
 */
export function StarDoodle({
  className = "w-6 h-6",
  color = "#f4d35e",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 3.5 L21.6 13.2 L31.8 13.6 L23.8 19.8 L26.6 29.8 L18 24.1 L9.4 29.8 L12.2 19.8 L4.2 13.6 L14.4 13.2 Z"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG hand-drawn heart doodle.
 */
export function HeartDoodle({
  className = "w-6 h-6",
  color = "#f5b995",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 30.5 C11 25.2 4.5 19.8 4.8 13 C5 8.5 8.8 5.5 13 6.2 C15.6 6.6 17.2 8.4 18 10.2 C18.8 8.4 20.4 6.6 23 6.2 C27.2 5.5 31 8.5 31.2 13 C31.5 19.8 25 25.2 18 30.5 Z"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG curved hand-drawn arrow pointing right/down.
 */
export function ArrowDoodle({
  className = "w-14 h-8",
  color = "#c84b31",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 24 C22 10 46 10 68 21"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M59 12 L70 21.5 L57 27"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG wavy pen squiggle for underlines and page flourishes.
 */
export function SquiggleDoodle({
  className = "w-28 h-4",
  color = "#2d5a88",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 140 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10 Q13 3 23 10 T43 10 T63 10 T83 10 T103 10 T123 10 T137 9"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG notebook spiral coil used along the top/left spine.
 */
export function SpiralCoil({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Paper punch hole */}
      <circle
        cx="22"
        cy="16"
        r="4.5"
        fill="#d8ccb4"
        stroke="#24211d"
        strokeWidth="1.8"
      />
      {/* Metallic wire loop */}
      <path
        d="M4 11 C4 5 22 6 22 15.5 C22 22 9 23 4 19"
        stroke="#3e3a35"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG paperclip doodle for pinning notes.
 */
export function PaperclipDoodle({
  className = "w-7 h-12",
  color = "#564f46",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 28 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19 15 V37 C19 43 9 43 9 37 V11 C9 4 21 4 21 11 V33 C21 37 13 37 13 33 V15"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG code bracket doodle `< />` for the Projects page.
 */
export function CodeBracketDoodle({
  className = "w-8 h-6",
  color = "#2d5a88",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M15 7 L5 16 L15 25 M33 7 L43 16 L33 25 M27 5 L21 27"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG paper plane doodle for the Contact page.
 */
export function PaperPlaneDoodle({
  className = "w-8 h-7",
  color = "#b8e0d2",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 44 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 17 L39 5 L28 31 L19 22 L4 17 Z"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M39 5 L19 22 L19 30 L24 25"
        stroke="#24211d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG little compass / map-pin doodle for Training.
 */
export function CompassDoodle({
  className = "w-7 h-7",
  color = "#d6cdea",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="18"
        cy="18"
        r="13"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.1"
      />
      <path
        d="M22 14 L19.5 19.5 L14 22 L16.5 16.5 Z"
        fill="#c84b31"
        stroke="#24211d"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG aquarium bubble doodle for the Skills tank.
 */
export function BubbleDoodle({
  className = "w-6 h-6",
  color = "#a8dadc",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="11"
        fill={color}
        fillOpacity="0.6"
        stroke="#24211d"
        strokeWidth="2"
      />
      <path
        d="M11 12 C12 9.5 14 8.5 16.5 8.5"
        stroke="#fdf8ee"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG stamped ribbon / trophy badge doodle for Certifications.
 */
export function TrophyStarDoodle({
  className = "w-7 h-7",
  color = "#fce181",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="18"
        cy="14"
        r="9.5"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.1"
      />
      <path
        d="M14 22 L11 32 L18 28 L25 32 L22 22"
        fill="#f5b995"
        stroke="#24211d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Original inline SVG graduation-cap doodle for Training providers.
 */
export function GradCapDoodle({
  className = "w-6 h-5",
  color = "#2d5a88",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 40 30"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 4 L3 12 L20 20 L37 12 Z"
        fill={color}
        stroke="#24211d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M10 16 V23 C10 25.5 30 25.5 30 23 V16"
        fill="#f4d35e"
        stroke="#24211d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M34 13 V22"
        stroke="#c84b31"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="34" cy="23.5" r="2" fill="#c84b31" />
    </svg>
  );
}

/**
 * Original inline SVG gold medal & ribbon doodle for the Achievements shelf.
 */
export function MedalDoodle({
  className = "w-7 h-7",
  color = "#f4d35e",
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Top ribbon V-straps */}
      <path
        d="M11 4 L15 14 M25 4 L21 14 M11 4 H25"
        stroke="#c84b31"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Medal coin */}
      <circle
        cx="18"
        cy="22"
        r="10"
        fill={color}
        stroke="#24211d"
        strokeWidth="2.2"
      />
      {/* Tiny inner star */}
      <path
        d="M18 16.5 L19.6 20 L23.4 20.3 L20.5 22.8 L21.4 26.5 L18 24.5 L14.6 26.5 L15.5 22.8 L12.6 20.3 L16.4 20 Z"
        fill="#fdf8ee"
        stroke="#24211d"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Renders any named doodle type from content.ts for background layers.
 */
export function RenderDoodle({
  kind,
  className,
  color,
}: {
  kind: DoodleKind;
  className?: string;
  color?: string;
}) {
  switch (kind) {
    case "star":
      return <StarDoodle className={className} color={color} />;
    case "heart":
      return <HeartDoodle className={className} color={color} />;
    case "arrow":
      return <ArrowDoodle className={className} color={color} />;
    case "squiggle":
      return <SquiggleDoodle className={className} color={color} />;
    case "paperclip":
      return <PaperclipDoodle className={className} color={color} />;
    case "codeBracket":
      return <CodeBracketDoodle className={className} color={color} />;
    case "paperPlane":
      return <PaperPlaneDoodle className={className} color={color} />;
    case "compass":
      return <CompassDoodle className={className} color={color} />;
    case "bubble":
      return <BubbleDoodle className={className} color={color} />;
    case "trophyStar":
      return <TrophyStarDoodle className={className} color={color} />;
  }
}

/**
 * Ambient scattered doodles placed gently around the active page corners.
 */
export function PageCornerDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <StarDoodle
        className="absolute right-6 top-6 h-6 w-6 rotate-12 opacity-75"
        color="#f4d35e"
      />
      <SquiggleDoodle
        className="absolute bottom-5 right-8 h-4 w-24 -rotate-3 opacity-55"
        color="#2d5a88"
      />
      <HeartDoodle
        className="hidden sm:block absolute bottom-7 left-10 h-5 w-5 -rotate-12 opacity-65"
        color="#f5b995"
      />
    </div>
  );
}
