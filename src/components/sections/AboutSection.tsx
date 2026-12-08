"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import {
  HeartDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PaperCard } from "@/components/sketchbook/PaperCard";
import { StickyNote } from "@/components/sketchbook/StickyNote";

/**
 * About section ("a brain dump"):
 * Reads all copy from src/data/content.ts and arranges it like a notebook
 * brain-dump page with a story card, 4-item likes list, rough tech stack line,
 * tilted "what I'm doing now" sticky note, and an original SVG doodle.
 */
export function AboutSection() {
  const { heading, story, likesTitle, likes, stackSummary, nowTitle, nowNote } =
    portfolioContent.about;
  const { college } = portfolioContent.profile;

  return (
    <SectionWrapper>
      {/* Section Title */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 02 · about me
          </span>
          <Float amplitude={4} duration={4.6} rotate={3}>
            <HeartDoodle className="h-5 w-5" color="#f5b995" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-36" color="#2d5a88" />
      </header>

      {/* Main two-column notebook layout (stacks cleanly on mobile) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
        {/* Left column: Story + Things I like + Stack roughly */}
        <div className="space-y-6">
          {/* Handwritten story card */}
          <Float amplitude={4} duration={5.2} rotate={0.7}>
            <PaperCard showTapeCorners tapeColor="peach" className="bg-[#fdf8ee]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#7b7267]/40 pb-2">
                <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2d5a88]">
                  short story
                </span>
                <span className="rounded-full border border-[#24211d] bg-[#f6ecd7] px-2.5 py-0.5 text-xs text-[#564f46]">
                  {college}
                </span>
              </div>
              <p className="text-lg leading-relaxed text-[#24211d] sm:text-xl">
                {story}
              </p>
            </PaperCard>
          </Float>

          {/* 4-item "things I like" list */}
          <div className="space-y-3 px-1">
            <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]">
              {likesTitle}:
            </h3>
            <ul className="space-y-2.5">
              {likes.slice(0, 4).map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.06 }}
                  className="flex items-start gap-3 text-lg text-[#24211d]"
                >
                  {idx % 2 === 0 ? (
                    <StarDoodle
                      className="mt-1 h-5 w-5 shrink-0"
                      color="#f4d35e"
                    />
                  ) : (
                    <HeartDoodle
                      className="mt-1 h-5 w-5 shrink-0"
                      color="#f5b995"
                    />
                  )}
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* "stack, roughly" line */}
          <div className="rounded-xl border-2 border-[#24211d] border-l-[6px] border-l-[#2d5a88] bg-[#f6ecd7]/85 px-4 py-3 shadow-[3px_3px_0px_#24211d]">
            <p className="text-base sm:text-lg text-[#24211d]">
              <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2d5a88]">
                stack, roughly:{" "}
              </span>
              <span className="text-[#564f46]">{stackSummary}</span>
            </p>
          </div>
        </div>

        {/* Right column: Sticky note + Brain-dump lightbulb doodle */}
        <div className="flex flex-col items-center gap-7 lg:pt-2">
          <StickyNote
            title={nowTitle}
            color="yellow"
            rotate={1.8}
            className="w-full max-w-sm"
          >
            <p className="text-base leading-relaxed sm:text-lg">{nowNote}</p>
          </StickyNote>

          {/* Small hand-drawn doodle illustration tailored to the "brain dump" theme */}
          <Float amplitude={6} duration={5.2} rotate={1.5} direction="both">
            <figure className="flex flex-col items-center">
              <BrainDumpDoodle />
              <figcaption className="mt-1 font-[family-name:var(--font-heading)] text-xl text-[#564f46]">
                *brainstorming in progress*
              </figcaption>
            </figure>
          </Float>
        </div>
      </div>
    </SectionWrapper>
  );
}

/**
 * Original inline SVG doodle: a hand-drawn lightbulb surrounded by
 * thought sparkles, a curly squiggle, and tiny notebook ideas.
 */
function BrainDumpDoodle() {
  return (
    <svg
      viewBox="0 0 220 155"
      fill="none"
      role="img"
      aria-label="Hand-drawn lightbulb and idea sparkles doodle"
      className="h-36 w-52 sm:h-40 sm:w-56"
    >
      {/* Thought cloud loop behind the bulb */}
      <path
        d="M52 104 C32 102 25 82 38 70 C36 52 58 40 74 50 C86 30 124 30 136 48 C156 42 176 58 170 76 C185 88 175 110 156 108"
        stroke="#7b7267"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      {/* Light rays */}
      <path
        d="M110 12 V23 M68 28 L76 36 M152 28 L144 36 M54 64 H65 M155 64 H166"
        stroke="#f4d35e"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Lightbulb glass outline */}
      <path
        d="M110 32 C89 32 76 47 76 64 C76 77 85 85 91 95 C93 99 94 103 94 108 H126 C126 103 127 99 129 95 C135 85 144 77 144 64 C144 47 131 32 110 32 Z"
        fill="#fff2a6"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Glowing curly filament inside */}
      <path
        d="M99 107 V82 Q103 74 107 81 Q110 87 113 81 Q117 74 121 82 V107"
        stroke="#c84b31"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Screw base */}
      <rect
        x="95"
        y="108"
        width="30"
        height="16"
        rx="4"
        fill="#d8ccb4"
        stroke="#24211d"
        strokeWidth="2.4"
      />
      <path
        d="M96 114 H124 M96 119 H124"
        stroke="#24211d"
        strokeWidth="1.8"
      />
      <path
        d="M102 124 C102 130 118 130 118 124"
        fill="#7b7267"
        stroke="#24211d"
        strokeWidth="2.2"
      />

      {/* Tiny orbiting code tag & star */}
      <path
        d="M36 38 L39 45 L46 47 L39 49 L36 56 L33 49 L26 47 L33 45 Z"
        fill="#b8e0d2"
        stroke="#24211d"
        strokeWidth="1.8"
      />
      <path
        d="M178 118 L188 124 L178 130 M196 118 L206 124 L196 130"
        stroke="#2d5a88"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
