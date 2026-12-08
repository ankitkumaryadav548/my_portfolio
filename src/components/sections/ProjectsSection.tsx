"use client";

import React, { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { ProjectItem } from "@/types/portfolio";
import {
  ArrowDoodle,
  CodeBracketDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { WashiTape } from "@/components/sketchbook/WashiTape";
import { ProjectModal } from "./ProjectModal";

const CARD_TILTS = [-1.1, 0.9, -0.7, 1.1, -0.8];
const TAPE_COLORS = ["yellow", "mint", "peach", "lavender", "kraft"] as const;
const MAX_CARD_TAGS = 5;

interface ProjectsSectionProps {
  /** Optional project id to auto-open on mount (e.g. linked from Training) */
  initialProjectId?: string | null;
  onClearInitialProject?: () => void;
  availableMediaMap?: Record<string, boolean>;
}

/**
 * Projects section ("things I've built"):
 * Renders numbered, taped index cards from src/data/content.ts.
 * Featured projects get a corner ribbon, tech tags look like small stamps,
 * and clicking any card opens ProjectModal.
 */
export function ProjectsSection({
  initialProjectId = null,
  onClearInitialProject,
  availableMediaMap = {},
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { heading, subheading, items } = portfolioContent.projects;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    () => items.find((p) => p.id === initialProjectId) ?? null
  );
  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    onClearInitialProject?.();
  }, [onClearInitialProject]);

  return (
    <SectionWrapper>
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 03 · build log
          </span>
          <Float amplitude={4} duration={4.5} rotate={2}>
            <CodeBracketDoodle className="h-5 w-7" color="#2d5a88" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-40" color="#2d5a88" />
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      {/* Responsive 1 -> 2 -> 3 column grid of 5 numbered project cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => {
          const tilt = prefersReducedMotion
            ? 0
            : CARD_TILTS[index % CARD_TILTS.length];
          const tapeColor = TAPE_COLORS[index % TAPE_COLORS.length];
          const visibleStack = project.stack.slice(0, MAX_CARD_TAGS);
          const extraCount = project.stack.length - visibleStack.length;
          const hasLiveDemo = Boolean(
            project.liveUrl && /^https?:\/\//i.test(project.liveUrl.trim())
          );

          return (
            <Float
              key={project.id}
              amplitude={3.5}
              duration={5.2 + (index % 3) * 0.55}
              rotate={0.5}
              className="h-full"
            >
              <motion.button
                type="button"
                onClick={() => setSelectedProject(project)}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, rotate: 0, scale: 1.01 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.22, delay: index * 0.04 }}
                className="group relative flex h-full w-full cursor-pointer flex-col justify-between dot-grid-paper sketch-border sketch-shadow p-5 pt-7 text-left transition-colors hover:bg-[#fffdf6]"
              >
              {/* Washi tape on top of card */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <WashiTape
                  color={tapeColor}
                  rotate={index % 2 === 0 ? -3 : 3}
                  className="h-5 w-20"
                />
              </div>

              {/* Hand-drawn "featured" bookmark ribbon on featured projects (e.g. SCMS) */}
              {project.featured && (
                <span
                  aria-label="Featured project with live demo"
                  className="absolute -right-2 top-4 rotate-3 border-2 border-[#24211d] bg-[#c84b31] px-2.5 py-0.5 font-[family-name:var(--font-heading)] text-lg font-bold leading-none text-[#fdf8ee] shadow-[2px_2px_0px_#24211d]"
                >
                  ★ featured
                </span>
              )}

              <div className="space-y-3">
                {/* Number badge + live badge + doodle star */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md border-2 border-[#24211d] bg-[#f4d35e] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#24211d]">
                      {project.number}
                    </span>
                    {hasLiveDemo && (
                      <span className="rounded-md border border-[#24211d] bg-[#cdeac0] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#24211d]">
                        ● live
                      </span>
                    )}
                  </div>
                  {!project.featured && (
                    <StarDoodle
                      className="h-5 w-5 opacity-75 transition-transform group-hover:rotate-12"
                      color="#b8e0d2"
                    />
                  )}
                </div>

                {/* Title + one-line description */}
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold leading-snug text-[#24211d] group-hover:text-[#2d5a88]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-[#564f46]">
                    {project.summary}
                  </p>
                </div>

                {/* Tech stack tags styled as small ink stamps */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {visibleStack.map((tech, techIdx) => (
                    <span
                      key={`${project.id}-tag-${techIdx}`}
                      className="rounded-sm border-[1.5px] border-dashed border-[#24211d] bg-[#fdf8ee] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#24211d] shadow-[1px_1px_0px_#24211d]"
                    >
                      {tech}
                    </span>
                  ))}
                  {extraCount > 0 && (
                    <span className="rounded-sm border-[1.5px] border-dashed border-[#7b7267] bg-[#f6ecd7] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#564f46]">
                      +{extraCount} more
                    </span>
                  )}
                </div>
              </div>

              {/* Card footer CTA */}
              <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[#7b7267]/40 pt-3 text-sm font-medium text-[#c84b31]">
                <span>click to view</span>
                <ArrowDoodle
                  className="h-5 w-10 transition-transform group-hover:translate-x-1"
                  color="#c84b31"
                />
              </div>
              </motion.button>
            </Float>
          );
        })}
      </div>

      {/* Notebook page modal */}
      <ProjectModal
        project={selectedProject}
        availableMediaMap={availableMediaMap}
        onClose={handleCloseModal}
      />
    </SectionWrapper>
  );
}
