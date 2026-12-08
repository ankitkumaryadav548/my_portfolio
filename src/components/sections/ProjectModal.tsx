"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/types/portfolio";
import {
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { ProjectScreenshotsGallery } from "@/components/sketchbook/ProjectScreenshotsGallery";
import { StickyNote } from "@/components/sketchbook/StickyNote";
import { WashiTape } from "@/components/sketchbook/WashiTape";

interface ProjectModalProps {
  project: ProjectItem | null;
  availableMediaMap?: Record<string, boolean>;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const emptySubscribe = () => () => {};

/**
 * Notebook-page modal for inspecting a single project.
 * Accessibility features:
 * - Closes on Escape key or backdrop click
 * - Traps Tab / Shift+Tab keyboard focus inside the dialog
 * - Restores focus to the triggering card element on close
 */
export function ProjectModal({
  project,
  availableMediaMap = {},
  onClose,
}: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [lightboxState, setLightboxState] = useState<{
    projectId: string;
    index: number;
  } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const lightboxOpenRef = useRef(false);

  const lightboxIndex =
    project && lightboxState?.projectId === project.id
      ? lightboxState.index
      : null;

  useEffect(() => {
    lightboxOpenRef.current = lightboxIndex !== null;
  }, [lightboxIndex]);

  useEffect(() => {
    if (!project) return;

    // Remember which card opened the modal so we can return focus on close
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    // Prevent background scrolling while the modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus inside the modal on mount
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      // Let ScreenshotLightbox handle Escape and Tab while it is open
      if (lightboxOpenRef.current) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Focus trap for Tab and Shift+Tab
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const normalizeUrl = (raw?: string): string | null => {
    if (!raw) return null;
    const cleaned = raw.trim().replace(/^https?:\/\/(https?:\/\/)/i, "$1");
    if (!/^https?:\/\//i.test(cleaned)) return null;
    try {
      return new URL(cleaned).toString();
    } catch {
      return null;
    }
  };

  const liveHref = normalizeUrl(project?.liveUrl);
  const githubHref = normalizeUrl(project?.githubUrl);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#24211d]/55 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.96, rotate: -0.6 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#24211d] notebook-paper p-6 pt-8 shadow-[7px_8px_0px_#24211d] sm:p-8"
          >
            {/* Washi tape corners */}
            <div className="absolute -top-2.5 left-8">
              <WashiTape color="mint" rotate={-4} className="h-5 w-20" />
            </div>
            <div className="hidden sm:block absolute -top-2.5 right-14">
              <WashiTape color="yellow" rotate={5} className="h-5 w-20" />
            </div>

            {/* Header: project number, title, and close button */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[#7b7267]/50 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-md border border-[#24211d] bg-[#f4d35e] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d]">
                    project #{project.number}
                  </span>
                  {project.featured && (
                    <span className="inline-block rounded-md border border-[#24211d] bg-[#c84b31] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wide text-[#fdf8ee]">
                      featured
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl"
                >
                  {project.title}
                </h3>
                <SquiggleDoodle className="h-3.5 w-32" color="#c84b31" />
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="sketch-border-soft sketch-shadow-sm shrink-0 cursor-pointer bg-[#ffd9c2] px-3 py-1.5 text-base font-bold text-[#24211d] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                ✕ close
              </button>
            </div>

            {/* Body sections inside the notebook sheet */}
            <div className="mt-5 space-y-6 text-[#24211d]">
              {/* The problem it solves */}
              <section className="space-y-1.5">
                <h4 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
                  the problem it solves
                </h4>
                <p className="rounded-xl border-2 border-[#24211d]/70 bg-[#fdf8ee]/90 p-3.5 text-lg leading-relaxed text-[#564f46]">
                  {project.problem}
                </p>
              </section>

              {/* What I built */}
              <section className="space-y-2">
                <h4 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2d5a88]">
                  what I built
                </h4>
                <ul className="space-y-2.5">
                  {project.built.map((point, idx) => (
                    <li
                      key={`${project.id}-bullet-${idx}`}
                      className="flex items-start gap-3 text-lg leading-relaxed"
                    >
                      <StarDoodle
                        className="mt-1 h-5 w-5 shrink-0"
                        color={idx % 2 === 0 ? "#f4d35e" : "#b8e0d2"}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Cool detail sticky note */}
              <StickyNote
                title="cool detail"
                color="yellow"
                rotate={-0.8}
                className="mt-2"
              >
                <p className="text-lg leading-relaxed">{project.coolDetail}</p>
              </StickyNote>

              {/* Tech stack as ink stamps */}
              <section className="space-y-2">
                <h4 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#24211d]">
                  tech stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, idx) => (
                    <span
                      key={`${project.id}-modal-tech-${idx}`}
                      className="rounded-sm border-2 border-dashed border-[#24211d] bg-[#fdf8ee] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* Taped polaroid screenshots gallery (auto-hidden when no files exist) */}
              <ProjectScreenshotsGallery
                projectId={project.id}
                projectTitle={project.title}
                screenshots={project.screenshots}
                demo={project.demo}
                availableMediaMap={availableMediaMap}
                lightboxIndex={lightboxIndex}
                onOpenLightbox={(index) =>
                  setLightboxState({ projectId: project.id, index })
                }
                onCloseLightbox={() => setLightboxState(null)}
                onChangeLightboxIndex={(index) =>
                  setLightboxState({ projectId: project.id, index })
                }
              />

              {/* Live Demo & GitHub buttons (only rendered when link is present) */}
              {(liveHref || githubHref) && (
                <section className="flex flex-wrap items-center gap-3 border-t-2 border-dashed border-[#7b7267]/50 pt-4">
                  {liveHref && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2 bg-[#cdeac0] px-4 py-2 text-base font-medium text-[#24211d] transition-transform hover:-translate-y-0.5"
                    >
                      <span>live demo</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {githubHref && (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2 bg-[#fdf8ee] px-4 py-2 text-base font-medium text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#f4d35e]"
                    >
                      <span>github</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </section>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
