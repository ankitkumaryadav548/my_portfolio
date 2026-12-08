"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { SkillCategory, SkillItem } from "@/types/portfolio";
import { Float } from "@/components/motion/Float";
import { useSketchMotion } from "@/components/motion/MotionContext";
import {
  BubbleDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { PaperCard } from "@/components/sketchbook/PaperCard";

interface SkillsSectionProps {
  /** Jumps to Projects tab and opens the matching project modal */
  onOpenProject: (projectId: string) => void;
}

type FilterOption = "All" | SkillCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "Core CS",
];

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Languages: "#f4d35e",
  Frontend: "#a8dadc",
  Backend: "#b8e0d2",
  Database: "#cdeac0",
  Tools: "#f5b995",
  "Core CS": "#d6cdea",
};

const MAX_FISH_IN_TANK = 16;

// Maps short project names from skills.usedIn to project IDs in content.ts
const PROJECT_ID_MAP: Record<string, string> = {
  "campus compass": "campus-compass",
  nestmate: "nestmate",
  "nestmate (hostelmatch)": "nestmate",
  "blood donation portal": "blood-donation-portal",
  scms: "scms",
  "scms (smart city management system)": "scms",
  civicconnect: "civic-connect",
};

function resolveProjectId(label: string): string | null {
  return PROJECT_ID_MAP[label.trim().toLowerCase()] ?? null;
}

/**
 * Picks up to 16 balanced skills across categories when "All" is selected,
 * or returns all skills in the chosen category.
 */
function pickTankSkills(
  items: SkillItem[],
  category: FilterOption
): SkillItem[] {
  if (category !== "All") {
    return items.filter((s) => s.category === category).slice(0, MAX_FISH_IN_TANK);
  }

  const buckets = new Map<SkillCategory, SkillItem[]>();
  for (const item of items) {
    const arr = buckets.get(item.category) ?? [];
    arr.push(item);
    buckets.set(item.category, arr);
  }

  const selected: SkillItem[] = [];
  let round = 0;
  while (selected.length < MAX_FISH_IN_TANK) {
    let addedInRound = false;
    for (const cat of Object.keys(CATEGORY_COLORS) as SkillCategory[]) {
      const list = buckets.get(cat);
      if (list && list[round]) {
        selected.push(list[round]);
        addedInRound = true;
        if (selected.length >= MAX_FISH_IN_TANK) break;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return selected;
}

// 16 well-spaced swim slots inside the aquarium so fish spread nicely
const FISH_SLOTS = [
  { top: "17%", left: "6%", travel: 70, duration: 10 },
  { top: "24%", left: "38%", travel: 75, duration: 11.5 },
  { top: "19%", left: "66%", travel: -65, duration: 9.8 },
  { top: "35%", left: "14%", travel: 80, duration: 12.2 },
  { top: "39%", left: "50%", travel: -72, duration: 10.6 },
  { top: "48%", left: "4%", travel: 76, duration: 11.1 },
  { top: "52%", left: "34%", travel: 68, duration: 9.4 },
  { top: "46%", left: "68%", travel: -70, duration: 12.6 },
  { top: "63%", left: "16%", travel: 74, duration: 10.2 },
  { top: "66%", left: "52%", travel: -66, duration: 11.8 },
  { top: "75%", left: "6%", travel: 68, duration: 12.4 },
  { top: "77%", left: "38%", travel: 64, duration: 10.8 },
  { top: "74%", left: "66%", travel: -64, duration: 9.9 },
  { top: "29%", left: "24%", travel: 62, duration: 11.4 },
  { top: "58%", left: "26%", travel: -62, duration: 12.0 },
  { top: "31%", left: "62%", travel: -60, duration: 10.5 },
];

/**
 * Skills section ("tiny superpowers"):
 * - Interactive hand-drawn SVG aquarium where skill fish drift & bob.
 * - Category filter chips above the tank.
 * - Hover/tap/Enter inspects a skill with "used in" project jump chips.
 * - Full accessible "skill shelf" below the tank listing all skills by category.
 */
export function SkillsSection({ onOpenProject }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { shouldFloat, isMobile, speedMultiplier } = useSketchMotion();
  const { heading, subheading, items } = portfolioContent.skills;

  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);

  // Close active tooltip on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSkill(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tankSkills = useMemo(
    () => pickTankSkills(items, activeCategory),
    [items, activeCategory]
  );

  // Active skill shown in tooltip: hovered or explicitly selected
  const inspectedSkill =
    items.find((s) => s.name === hoveredSkillName) ?? selectedSkill;

  // Group all skills by category for the readable Skill Shelf below
  const groupedShelf = useMemo(() => {
    const groups = new Map<SkillCategory, SkillItem[]>();
    for (const cat of Object.keys(CATEGORY_COLORS) as SkillCategory[]) {
      groups.set(cat, []);
    }
    for (const skill of items) {
      groups.get(skill.category)?.push(skill);
    }
    return groups;
  }, [items]);

  return (
    <div className="space-y-8 py-2 sm:py-4">
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 05 · skills aquarium
          </span>
          <Float amplitude={4} duration={4.5} rotate={3}>
            <BubbleDoodle className="h-6 w-6" color="#a8dadc" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-40" color="#2d5a88" />
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      {/* Category Filter Chips */}
      <div
        role="group"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const chipColor =
            category === "All" ? "#fdf8ee" : CATEGORY_COLORS[category];

          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setSelectedSkill(null);
              }}
              aria-pressed={isActive}
              style={{
                backgroundColor: isActive ? chipColor : "#f6ecd7",
              }}
              className={`cursor-pointer rounded-full border-2 border-[#24211d] px-3.5 py-1 text-sm font-medium transition-transform ${
                isActive
                  ? "-translate-y-0.5 font-bold text-[#24211d] shadow-[2px_2px_0px_#24211d]"
                  : "text-[#564f46] hover:-translate-y-0.5 hover:text-[#24211d]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Hand-drawn SVG Aquarium Tank */}
      <section aria-label="Interactive skill aquarium" className="space-y-3">
        <p className="sr-only">
          An interactive fish tank displaying up to 16 skills at once. All{" "}
          {items.length} skills are also listed in the readable Skill Shelf
          below.
        </p>

        <div className="relative min-h-[430px] w-full overflow-hidden rounded-2xl border-2 border-[#24211d] bg-[#e5f4f6] shadow-[5px_6px_0px_#24211d] sm:min-h-[390px]">
          {/* Original inline SVG aquarium scenery */}
          <AquariumBackdrop />

          {/* Swimming doodle fish */}
          <div className="relative z-10 h-[430px] w-full sm:h-[390px]">
            <AnimatePresence>
              {tankSkills.map((skill, idx) => {
                const slot = FISH_SLOTS[idx % FISH_SLOTS.length];
                const fishColor = CATEGORY_COLORS[skill.category];
                const isInspected = inspectedSkill?.name === skill.name;
                const swimActive = shouldFloat && !isInspected;
                const travelPx = isMobile ? slot.travel * 0.42 : slot.travel;
                const duration = slot.duration / Math.max(0.25, speedMultiplier);

                return (
                  <motion.div
                    key={skill.name}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: -30, scale: 0.85 }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: swimActive ? [0, travelPx, 0] : 0,
                    }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 55, scale: 0.82 }
                    }
                    transition={{
                      opacity: { duration: 0.25 },
                      scale: { duration: 0.25 },
                      x: swimActive
                        ? {
                            duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        : { duration: 0.3 },
                    }}
                    style={{
                      top: slot.top,
                      left: slot.left,
                      willChange: swimActive ? "transform" : undefined,
                    }}
                    className="absolute"
                  >
                    <Float
                      amplitude={isMobile ? 3 : 5}
                      duration={3.8 + (idx % 3) * 0.6}
                      rotate={1.8}
                    >
                      <div className="relative">
                        {/* Pop-up bubbles when hovered or selected */}
                        <AnimatePresence>
                          {isInspected && !prefersReducedMotion && (
                            <motion.div
                              aria-hidden="true"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: -18 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.35 }}
                              className="pointer-events-none absolute -top-4 left-1/2 flex -translate-x-1/2 gap-1.5"
                            >
                              <BubbleDoodle className="h-3.5 w-3.5" color="#fdf8ee" />
                              <BubbleDoodle className="h-2.5 w-2.5" color="#a8dadc" />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <motion.button
                          type="button"
                          onClick={() =>
                            setSelectedSkill((prev) =>
                              prev?.name === skill.name ? null : skill
                            )
                          }
                          onMouseEnter={() => setHoveredSkillName(skill.name)}
                          onMouseLeave={() => setHoveredSkillName(null)}
                          aria-expanded={selectedSkill?.name === skill.name}
                          aria-label={`${skill.name} (${skill.category})${
                            skill.usedIn.length > 0
                              ? `, used in ${skill.usedIn.join(", ")}`
                              : ""
                          }. Press Enter to inspect.`}
                          whileHover={
                            prefersReducedMotion ? undefined : { scale: 1.09 }
                          }
                          whileTap={
                            prefersReducedMotion ? undefined : { scale: 0.96 }
                          }
                          className={`group relative flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#24211d] px-2.5 py-1 text-xs font-semibold text-[#24211d] shadow-[2px_2px_0px_#24211d] transition-shadow sm:px-3 sm:py-1.5 sm:text-sm ${
                            isInspected
                              ? "ring-2 ring-[#c84b31] ring-offset-1"
                              : ""
                          }`}
                          style={{ backgroundColor: fishColor }}
                        >
                          {/* Flipping doodle fish tail/head indicator */}
                          <motion.span
                            aria-hidden="true"
                            animate={
                              swimActive
                                ? {
                                    scaleX:
                                      travelPx >= 0
                                        ? [1, 1, -1, -1, 1]
                                        : [-1, -1, 1, 1, -1],
                                  }
                                : { scaleX: 1 }
                            }
                            transition={
                              swimActive
                                ? {
                                    duration,
                                    times: [0, 0.48, 0.5, 0.98, 1],
                                    repeat: Infinity,
                                  }
                                : undefined
                            }
                            className="inline-flex shrink-0"
                          >
                            <FishIcon color={fishColor} />
                          </motion.span>
                          <span className="whitespace-nowrap">{skill.name}</span>
                        </motion.button>
                      </div>
                    </Float>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Hand-drawn Inspector Tooltip bar anchored cleanly at the bottom of the tank */}
          <div
            aria-live="polite"
            className="relative z-20 mx-3 mb-3 rounded-xl border-2 border-[#24211d] bg-[#fdf8ee]/95 px-4 py-2.5 shadow-[3px_3px_0px_#24211d]"
          >
            {inspectedSkill ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base">
                  <span
                    className="rounded-md border border-[#24211d] px-2 py-0.5 text-xs font-bold text-[#24211d]"
                    style={{
                      backgroundColor: CATEGORY_COLORS[inspectedSkill.category],
                    }}
                  >
                    {inspectedSkill.category}
                  </span>
                  <strong className="font-[family-name:var(--font-heading)] text-2xl text-[#24211d]">
                    {inspectedSkill.name}
                  </strong>
                  <span className="text-[#564f46]">— used in:</span>

                  {inspectedSkill.usedIn.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {inspectedSkill.usedIn.map((projName) => {
                        const targetId = resolveProjectId(projName);
                        return targetId ? (
                          <button
                            key={`${inspectedSkill.name}-${projName}`}
                            type="button"
                            onClick={() => onOpenProject(targetId)}
                            className="cursor-pointer rounded-full border border-[#24211d] bg-[#b8e0d2] px-2.5 py-0.5 text-xs font-semibold text-[#24211d] hover:bg-[#f4d35e]"
                          >
                            {projName} →
                          </button>
                        ) : (
                          <span
                            key={`${inspectedSkill.name}-${projName}`}
                            className="rounded-full border border-[#24211d] bg-[#f6ecd7] px-2.5 py-0.5 text-xs text-[#24211d]"
                          >
                            {projName}
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-sm italic text-[#564f46]">
                      DSA Placement Bootcamp &amp; problem solving
                    </span>
                  )}
                </div>

                {selectedSkill && (
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="cursor-pointer text-xs font-bold text-[#c84b31] underline decoration-dashed underline-offset-2"
                  >
                    close (Esc)
                  </button>
                )}
              </div>
            ) : (
              <p className="text-sm text-[#564f46]">
                Hover, tap, or focus any fish &amp; press{" "}
                <kbd className="rounded border border-[#24211d] bg-[#f6ecd7] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-xs">
                  Enter
                </kbd>{" "}
                to see which project used it ({tankSkills.length} fish shown in
                tank).
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Readable "Skill Shelf" listing all skills grouped by category */}
      <section aria-label="Skill shelf" className="space-y-4">
        <div className="flex items-center gap-2">
          <StarDoodle className="h-5 w-5" color="#f4d35e" />
          <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]">
            skill shelf ({items.length} total)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(Array.from(groupedShelf.entries()) as [SkillCategory, SkillItem[]][]).map(
            ([category, list]) => (
              <PaperCard
                key={category}
                className="bg-[#fdf8ee] p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center justify-between border-b-2 border-dashed border-[#7b7267]/40 pb-2">
                  <span
                    className="rounded-md border-2 border-[#24211d] px-2.5 py-0.5 font-[family-name:var(--font-heading)] text-xl font-bold text-[#24211d]"
                    style={{ backgroundColor: CATEGORY_COLORS[category] }}
                  >
                    {category}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#564f46]">
                    {list.length} skills
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {list.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-wrap items-baseline justify-between gap-2 text-base"
                    >
                      <span className="font-semibold text-[#24211d]">
                        {skill.name}
                      </span>

                      {skill.usedIn.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {skill.usedIn.map((projName) => {
                            const targetId = resolveProjectId(projName);
                            return targetId ? (
                              <button
                                key={`${skill.name}-shelf-${projName}`}
                                type="button"
                                onClick={() => onOpenProject(targetId)}
                                className="cursor-pointer rounded border border-[#24211d]/70 bg-[#f6ecd7] px-1.5 py-0.5 text-[11px] font-medium text-[#2d5a88] hover:bg-[#f4d35e] hover:text-[#24211d]"
                              >
                                {projName}
                              </button>
                            ) : (
                              <span
                                key={`${skill.name}-shelf-${projName}`}
                                className="rounded border border-[#7b7267] px-1.5 py-0.5 text-[11px] text-[#564f46]"
                              >
                                {projName}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </PaperCard>
            )
          )}
        </div>
      </section>
    </div>
  );
}

/**
 * Tiny original SVG doodle fish icon rendered inside each swimming badge.
 */
function FishIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 28 18"
      fill="none"
      aria-hidden="true"
      className="h-4 w-6 shrink-0"
    >
      {/* Tail fin */}
      <path
        d="M8 9 L2 4 V14 Z"
        fill={color}
        stroke="#24211d"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Body */}
      <ellipse
        cx="16"
        cy="9"
        rx="9"
        ry="6"
        fill="#fdf8ee"
        stroke="#24211d"
        strokeWidth="1.7"
      />
      {/* Eye */}
      <circle cx="20.5" cy="8" r="1.3" fill="#24211d" />
    </svg>
  );
}

/**
 * Original inline SVG aquarium scenery: water-line squiggle, pebbles,
 * seaweed stalks, and decorative background bubbles.
 */
function AquariumBackdrop() {
  return (
    <svg
      viewBox="0 0 800 390"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Water-line squiggle near top */}
      <path
        d="M0 34 Q40 24 80 34 T160 34 T240 34 T320 34 T400 34 T480 34 T560 34 T640 34 T720 34 T800 34"
        stroke="#2d5a88"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Sandy tank floor */}
      <path
        d="M0 346 Q200 338 400 348 T800 344 V390 H0 Z"
        fill="#f6ecd7"
      />
      <path
        d="M0 346 Q200 338 400 348 T800 344"
        stroke="#24211d"
        strokeOpacity="0.3"
        strokeWidth="2"
      />

      {/* Swaying seaweed stalks */}
      <path
        d="M68 352 Q52 310 72 272 T64 210"
        stroke="#3c6e47"
        strokeOpacity="0.5"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M92 354 Q106 320 88 286 T96 238"
        stroke="#3c6e47"
        strokeOpacity="0.4"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M718 350 Q736 308 712 268 T724 205"
        stroke="#3c6e47"
        strokeOpacity="0.5"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Pebbles on tank bottom */}
      <ellipse cx="140" cy="364" rx="18" ry="8" fill="#d8ccb4" stroke="#24211d" strokeOpacity="0.4" strokeWidth="1.6" />
      <ellipse cx="174" cy="368" rx="12" ry="6" fill="#f5b995" stroke="#24211d" strokeOpacity="0.4" strokeWidth="1.6" />
      <ellipse cx="420" cy="365" rx="22" ry="8" fill="#cdeac0" stroke="#24211d" strokeOpacity="0.4" strokeWidth="1.6" />
      <ellipse cx="640" cy="366" rx="16" ry="7" fill="#d8ccb4" stroke="#24211d" strokeOpacity="0.4" strokeWidth="1.6" />

      {/* Subtle glass reflection streaks & bubbles */}
      <circle cx="112" cy="180" r="5" stroke="#2d5a88" strokeOpacity="0.3" strokeWidth="1.6" />
      <circle cx="122" cy="154" r="3.5" stroke="#2d5a88" strokeOpacity="0.3" strokeWidth="1.6" />
      <circle cx="690" cy="160" r="5.5" stroke="#2d5a88" strokeOpacity="0.3" strokeWidth="1.6" />
      <circle cx="678" cy="130" r="3" stroke="#2d5a88" strokeOpacity="0.3" strokeWidth="1.6" />
    </svg>
  );
}
