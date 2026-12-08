"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import {
  PaperclipDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { WashiTape } from "@/components/sketchbook/WashiTape";

/**
 * Converts a Google Drive file `/view` link into a direct download URL,
 * or returns the local path (like `/resume.pdf`) as-is.
 */
function getResumeDownloadUrl(rawUrl: string): string {
  const driveMatch = rawUrl.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }
  return rawUrl;
}

/**
 * Resume section ("paper trail"):
 * - Shows a hand-drawn manila envelope / folder illustration.
 * - Clicking "pull me out" slides out a preview sheet with resume highlights,
 *   a "view resume" button, a "download pdf" button, and "put it back".
 */
export function ResumeSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const { name, college, targetRole, resumePath } = portfolioContent.profile;
  const { heading, subheading, previewSummary } = portfolioContent.resume;

  const isExternal = /^https?:\/\//i.test(resumePath.trim());
  const downloadHref = getResumeDownloadUrl(resumePath);

  return (
    <SectionWrapper>
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 07 · paper trail
          </span>
          <Float amplitude={4} duration={4.5} rotate={3}>
            <PaperclipDoodle className="h-7 w-5" color="#c84b31" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-36" color="#2d5a88" />
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      {/* Interactive Envelope & Pull-Out Resume Sheet */}
      <div className="mx-auto flex max-w-2xl flex-col items-center pt-1">
        {/* Sliding Resume Sheet (emerges above/out of the envelope) */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="resume-sheet"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 48, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 48, scale: 0.96 }
              }
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="relative z-10 -mb-6 w-[94%] rounded-t-xl border-2 border-[#24211d] dot-grid-paper p-5 pb-10 shadow-[5px_6px_0px_#24211d] sm:p-7 sm:pb-12"
            >
              <div className="absolute -top-3 left-8">
                <WashiTape color="mint" rotate={-3} className="h-5 w-16" />
              </div>
              <div className="hidden sm:block absolute -top-3 right-8">
                <WashiTape color="yellow" rotate={4} className="h-5 w-16" />
              </div>

              {/* Resume sheet header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-dashed border-[#7b7267]/45 pb-4">
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl">
                    {name}
                  </h3>
                  <p className="text-base font-medium text-[#2d5a88]">
                    {targetRole}
                  </p>
                  <p className="text-sm text-[#564f46]">{college}</p>
                </div>
                <span className="rounded-sm border-2 border-dashed border-[#3c6e47] bg-[#cdeac0]/70 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold uppercase text-[#3c6e47]">
                  CV · ready
                </span>
              </div>

              {/* Quick resume summary highlights */}
              <ul className="mt-4 space-y-2.5">
                {previewSummary.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-[#24211d]"
                  >
                    <StarDoodle
                      className="mt-1 h-4 w-4 shrink-0"
                      color="#f4d35e"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {/* View, Download & Put Back controls */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-[#7b7267]/40 pt-4">
                <a
                  href={resumePath}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2 bg-[#f4d35e] px-4 py-2 text-base font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181]"
                >
                  <span>view resume</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={downloadHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  download={!isExternal ? "Ankit_Kumar_Yadav_Resume.pdf" : undefined}
                  className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2 bg-[#cdeac0] px-4 py-2 text-base font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#b8e0d2]"
                >
                  <span>download pdf</span>
                  <span aria-hidden="true">↓</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="ml-auto cursor-pointer rounded-lg border-2 border-dashed border-[#7b7267] bg-[#f6ecd7] px-3 py-1.5 text-sm font-medium text-[#564f46] hover:border-[#24211d] hover:text-[#24211d]"
                >
                  put it back ↓
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hand-drawn Envelope / Folder Front */}
        <Float amplitude={isOpen ? 0 : 4} duration={5.2} rotate={0.8} className="w-full">
          <div className="relative z-20 w-full rounded-2xl border-2 border-[#24211d] bg-[#e9d5b3] p-6 shadow-[6px_7px_0px_#24211d] sm:p-8">
            <EnvelopeFlapSvg isOpen={isOpen} />

            <div className="relative z-10 flex flex-col items-center gap-4 pt-6 text-center">
              <div className="inline-flex items-center gap-2 rounded-md border-2 border-dashed border-[#c84b31] bg-[#fdf8ee] px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[#c84b31]">
                <span>dossier · {name}</span>
              </div>

              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#24211d] sm:text-3xl">
                {isOpen
                  ? "resume pulled out — grab a copy above!"
                  : "my full resume is tucked inside this folder"}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {!isOpen ? (
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="sketch-border-soft sketch-shadow-sm cursor-pointer bg-[#f4d35e] px-5 py-2 text-lg font-bold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181]"
                  >
                    pull me out ↑
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="sketch-border-soft sketch-shadow-sm cursor-pointer bg-[#ffd9c2] px-5 py-2 text-base font-bold text-[#24211d] transition-transform hover:-translate-y-0.5"
                  >
                    put it back ↓
                  </button>
                )}

                {/* Direct quick-open link even before pulling out */}
                <a
                  href={resumePath}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="text-sm font-medium text-[#2d5a88] underline decoration-dashed underline-offset-4 hover:text-[#c84b31]"
                >
                  open directly in Drive ↗
                </a>
              </div>
            </div>
          </div>
        </Float>
      </div>
    </SectionWrapper>
  );
}

/**
 * Original inline SVG envelope V-crease & wax seal accent.
 */
function EnvelopeFlapSvg({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 600 90"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 h-20 w-full"
    >
      {/* Envelope V-flap lines */}
      <path
        d="M4 4 L300 68 L596 4"
        stroke="#24211d"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeDasharray={isOpen ? "6 5" : undefined}
        strokeLinejoin="round"
      />
      {/* Red wax seal circle */}
      <circle
        cx="300"
        cy="66"
        r="13"
        fill={isOpen ? "#f5b995" : "#c84b31"}
        stroke="#24211d"
        strokeWidth="2.2"
      />
      <path
        d="M295 66 L299 70 L306 62"
        stroke="#fdf8ee"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
