"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioContent } from "@/data/content";
import type { SectionId } from "@/types/portfolio";
import {
  ArrowDoodle,
  PaperclipDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ProfilePolaroid } from "@/components/sketchbook/ProfilePolaroid";
import { StickyNote } from "@/components/sketchbook/StickyNote";

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
  hasProfileImage?: boolean;
  profileImageSrc?: string;
}

/**
 * Home cover page:
 * - "hello, I'm [Name]" + tagline
 * - Taped Polaroid profile picture (with SVG placeholder fallback)
 * - Original hand-drawn desk doodle & interactive quick-jump bookmarks
 */
export function HomeSection({
  onNavigate,
  hasProfileImage = false,
  profileImageSrc,
}: HomeSectionProps) {
  const { name, tagline, homeHint, targetRole, college, email, githubUrl, linkedinUrl } =
    portfolioContent.profile;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <SectionWrapper className="justify-between">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
        {/* Left column: Greeting, tagline, and navigation prompt */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
              page 01 · cover sketch
            </span>
            <Float amplitude={4} duration={4.4} rotate={3}>
              <StarDoodle className="h-5 w-5" color="#f4d35e" />
            </Float>
          </div>

          <div className="space-y-2">
            <h1 className="font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.05] text-[#24211d] sm:text-6xl">
              hello, I&apos;m {name}
            </h1>
            <SquiggleDoodle className="h-4 w-44" color="#2d5a88" />
          </div>

          <p className="max-w-xl text-xl leading-relaxed text-[#564f46] sm:text-2xl">
            {tagline}
          </p>

          <p className="text-base text-[#7b7267]">
            {targetRole} · {college}
          </p>

          {/* Click-a-section hint + quick bookmark buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2.5 text-lg text-[#2d5a88]">
              <ArrowDoodle className="h-7 w-12 -rotate-6 shrink-0" color="#c84b31" />
              <span>{homeHint}</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {(
                [
                  { id: "about", label: "read my brain dump", bg: "#ffd9c2" },
                  { id: "projects", label: "see things I've built", bg: "#d7f3e8" },
                  { id: "contact", label: "write me a letter", bg: "#cdeac0" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  style={{ backgroundColor: item.bg }}
                  className="sketch-border-soft sketch-shadow-sm cursor-pointer px-4 py-1.5 text-base font-medium text-[#24211d] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {item.label} →
                </button>
              ))}
            </div>

            {/* Clickable GitHub, LinkedIn & Gmail stamp links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border-2 border-dashed border-[#24211d] bg-[#fdf8ee] px-3 py-1 text-sm font-semibold text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#e8e2f6]"
              >
                <FaGithub aria-hidden="true" className="h-4 w-4 text-[#24211d]" />
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border-2 border-dashed border-[#24211d] bg-[#fdf8ee] px-3 py-1 text-sm font-semibold text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#a8dadc]"
              >
                <FaLinkedin aria-hidden="true" className="h-4 w-4 text-[#2d5a88]" />
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border-2 border-dashed border-[#24211d] bg-[#fdf8ee] px-3 py-1 text-sm font-semibold text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fff2a6]"
              >
                <FaEnvelope aria-hidden="true" className="h-4 w-4 text-[#c84b31]" />
                <span>Gmail</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Taped Polaroid profile photo (centered smaller on mobile) */}
        <div className="flex justify-center lg:justify-end">
          <Float amplitude={6} duration={5.4} rotate={1.2} className="w-full max-w-[235px] sm:max-w-[270px] lg:max-w-[300px]">
            <ProfilePolaroid
              hasImage={hasProfileImage}
              imageSrc={profileImageSrc}
            />
          </Float>
        </div>
      </div>

      {/* Bottom cozy desk doodle + field guide */}
      <div className="grid gap-5 pt-2 sm:grid-cols-2 sm:items-center">
        <StickyNote title="quick field guide" headingAs="h2" color="mint" rotate={-1}>
          <p>
            Flip through the colored notebook tabs — or click{" "}
            <strong>{portfolioContent.mascot.name}</strong> the little robot
            wandering along the bottom of your screen!
          </p>
        </StickyNote>

        <div className="relative flex items-center gap-3 rounded-xl border-2 border-dashed border-[#7b7267] bg-[#f6ecd7]/65 p-3.5">
          <PaperclipDoodle className="h-9 w-5 shrink-0" color="#c84b31" />
          <div className="w-28 shrink-0">
            <DeskSketchIllustration />
          </div>
          <div className="text-sm text-[#564f46]">
            <p className="font-medium text-[#24211d]">
              psst: pet or poke {portfolioContent.mascot.name}!
            </p>
            <p>Or toggle cozy chimes up top.</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/**
 * Original inline SVG illustration: an open sketchbook, laptop doodle,
 * steaming coffee mug, and pencil on a desk.
 */
function DeskSketchIllustration() {
  return (
    <motion.svg
      viewBox="0 0 320 220"
      fill="none"
      role="img"
      aria-label="Hand-drawn desk illustration with a laptop, steaming mug, open sketchpad, and pencil"
      className="h-auto w-full"
      initial={{ opacity: 0.9, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Desk horizon line */}
      <path
        d="M16 184 Q160 180 304 185"
        stroke="#24211d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Decorative background sparkles */}
      <path
        d="M46 34 L48 41 L55 43 L48 45 L46 52 L44 45 L37 43 L44 41 Z"
        fill="#f4d35e"
        stroke="#24211d"
        strokeWidth="1.6"
      />
      <path
        d="M276 46 L278 52 L284 54 L278 56 L276 62 L274 56 L268 54 L274 52 Z"
        fill="#f5b995"
        stroke="#24211d"
        strokeWidth="1.6"
      />

      {/* Laptop sketch */}
      <path
        d="M78 62 C78 56 202 56 202 62 L205 140 L75 140 Z"
        fill="#fdf8ee"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Laptop screen */}
      <rect
        x="87"
        y="68"
        width="106"
        height="62"
        rx="4"
        fill="#d7f3e8"
        stroke="#24211d"
        strokeWidth="2"
      />
      {/* Doodle code lines on screen */}
      <path
        d="M97 82 H132 M97 92 H166 M97 102 H148 M97 112 H122"
        stroke="#2d5a88"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="174" cy="82" r="5" fill="#f4d35e" stroke="#24211d" strokeWidth="1.8" />
      {/* Laptop keyboard base */}
      <path
        d="M66 140 H214 L224 166 C224 170 56 170 56 166 Z"
        fill="#e9dfc9"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M116 156 H164" stroke="#564f46" strokeWidth="2.2" strokeLinecap="round" />

      {/* Steaming Coffee / Chai Mug */}
      <path
        d="M236 125 H276 L273 176 C273 181 239 181 239 176 Z"
        fill="#ffd9c2"
        stroke="#24211d"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Mug handle */}
      <path
        d="M276 134 C290 134 290 160 274 160"
        stroke="#24211d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Mug heart badge */}
      <path
        d="M256 157 C251 153 248 148 252 145 C254 143 256 145 256 147 C256 145 258 143 260 145 C264 148 261 153 256 157 Z"
        fill="#c84b31"
      />
      {/* Rising steam squiggles */}
      <path
        d="M248 117 Q244 109 249 102 T247 89"
        stroke="#7b7267"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M262 115 Q266 107 261 100 T263 87"
        stroke="#7b7267"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Tiny Potted Sprout on the left */}
      <path
        d="M26 146 H54 L50 179 C50 182 30 182 30 179 Z"
        fill="#f5b995"
        stroke="#24211d"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M40 146 V125"
        stroke="#3c6e47"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M40 132 C30 130 27 120 36 118 C40 117 41 125 40 132 Z"
        fill="#b8e0d2"
        stroke="#24211d"
        strokeWidth="2"
      />
      <path
        d="M40 128 C50 124 55 114 45 113 C40 112 39 121 40 128 Z"
        fill="#cdeac0"
        stroke="#24211d"
        strokeWidth="2"
      />

      {/* Diagonal pencil resting near bottom */}
      <g transform="translate(86, 186) rotate(-4)">
        <rect
          x="0"
          y="0"
          width="96"
          height="10"
          rx="2"
          fill="#f4d35e"
          stroke="#24211d"
          strokeWidth="2"
        />
        <polygon
          points="96,0 110,5 96,10"
          fill="#fdf8ee"
          stroke="#24211d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="105,3.2 110,5 105,6.8" fill="#24211d" />
        <rect
          x="-10"
          y="0"
          width="10"
          height="10"
          rx="2"
          fill="#f7cad0"
          stroke="#24211d"
          strokeWidth="2"
        />
      </g>
    </motion.svg>
  );
}
