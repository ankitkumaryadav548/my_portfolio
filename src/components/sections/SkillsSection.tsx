"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { SkillCategory, SkillItem } from "@/types/portfolio";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { useSketchMotion } from "@/components/motion/MotionContext";
import {
  BubbleDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { PaperCard } from "@/components/sketchbook/PaperCard";
import { SkillIcon } from "@/components/sketchbook/SkillIcon";

interface SkillsSectionProps {
  /** Jumps to Projects tab and opens the matching project modal */
  onOpenProject: (projectId: string) => void;
}

type FilterOption = "All" | SkillCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "Languages",
  "UI & Frameworks",
  "Backend",
  "Database",
  "Tools",
  "Core CS",
];

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Languages: "#f4d35e",
  "UI & Frameworks": "#a8dadc",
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

// Subtle vertical stagger offsets so the fish look organic inside the tank
const STAGGER_OFFSETS = [
  "translate-y-0",
  "translate-y-1.5",
  "-translate-y-1",
  "translate-y-1",
  "-translate-y-1.5",
];

/**
 * Skills section ("tiny superpowers"):
 * - Interactive hand-drawn SVG aquarium where skill fish float gently in place.
 * - Category filter chips above the tank.
 * - Hover/tap/Enter inspects a skill with "used in" project jump chips.
 * - Full accessible "skill shelf" below the tank listing all skills by category.
 */
export function SkillsSection({ onOpenProject }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isMobile } = useSketchMotion();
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
    <SectionWrapper>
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

        <div className="relative flex min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#24211d] bg-[#e5f4f6] shadow-[5px_6px_0px_#24211d] sm:min-h-[360px]">
          {/* Original inline SVG aquarium scenery */}
          <AquariumBackdrop />

          {/* Doodle fish floating gently in place (no overlapping) */}
          <div className="relative z-10 flex flex-1 flex-wrap items-center justify-center gap-3 px-4 pb-6 pt-12 sm:gap-4 sm:px-6 sm:pt-14">
            <AnimatePresence mode="popLayout">
              {tankSkills.map((skill, idx) => {
                const fishColor = CATEGORY_COLORS[skill.category];
                const isInspected = inspectedSkill?.name === skill.name;
                const staggerClass =
                  STAGGER_OFFSETS[idx % STAGGER_OFFSETS.length];

                return (
                  <motion.div
                    key={skill.name}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.85 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 35, scale: 0.82 }
                    }
                    transition={{ duration: 0.25 }}
                    className={staggerClass}
                  >
                    <Float
                      amplitude={isMobile ? 3 : 6}
                      duration={3.8 + (idx % 4) * 0.6}
                      rotate={1.5}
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
                            prefersReducedMotion ? undefined : { scale: 1.07 }
                          }
                          whileTap={
                            prefersReducedMotion ? undefined : { scale: 0.96 }
                          }
                          className={`group relative flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#24211d] py-1 pl-1.5 pr-3 text-[#24211d] shadow-[2px_2px_0px_#24211d] transition-shadow sm:py-1 sm:pl-1.5 sm:pr-3.5 ${
                            isInspected
                              ? "ring-2 ring-[#c84b31] ring-offset-1"
                              : ""
                          }`}
                          style={{ backgroundColor: fishColor }}
                        >
                          {/* Logo inside paper circle (28-32px) + skill name in handwriting */}
                          <SkillIcon
                            icon={skill.icon}
                            name={skill.name}
                            active={isInspected}
                            className="h-7 w-7 sm:h-8 sm:w-8"
                          />
                          <span className="whitespace-nowrap font-[family-name:var(--font-heading)] text-lg font-bold leading-none sm:text-xl">
                            {skill.name}
                          </span>
                          {/* Doodle fish tail fin */}
                          <span aria-hidden="true" className="inline-flex shrink-0">
                            <FishIcon color={fishColor} />
                          </span>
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
                  <SkillIcon
                    icon={inspectedSkill.icon}
                    name={inspectedSkill.name}
                    active
                    className="h-7 w-7 sm:h-8 sm:w-8"
                  />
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
                      className="group flex flex-wrap items-center justify-between gap-2 text-base"
                    >
                      <div className="flex items-center gap-2.5">
                        <SkillIcon
                          icon={skill.icon}
                          name={skill.name}
                          className="h-7 w-7"
                        />
                        <span className="font-semibold text-[#24211d]">
                          {skill.name}
                        </span>
                      </div>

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
    </SectionWrapper>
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
