"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { SquiggleDoodle, StarDoodle } from "@/components/sketchbook/Doodles";
import { PaperCard } from "@/components/sketchbook/PaperCard";
import { StickyNote } from "@/components/sketchbook/StickyNote";
import { WashiTape } from "@/components/sketchbook/WashiTape";

interface BuildNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional ref to the trigger button so focus always returns to it on close */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const emptySubscribe = () => () => {};

/**
 * Filters out unfilled "[...]" placeholder text so bracketed TODOs
 * never show up on the live site until filled in src/data/content.ts.
 */
function isCompletedText(value?: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/\[[^\]]*\]/.test(trimmed);
}

/**
 * Accepts only completed http(s) URLs with no "[...]" placeholders.
 */
function isCompletedUrl(url?: string | null): url is string {
  if (!isCompletedText(url)) return false;
  return /^https?:\/\//i.test(url.trim());
}

/**
 * Notebook-styled "how this portfolio was built" modal.
 * Accessibility:
 * - Closes on Escape or backdrop click
 * - Traps Tab / Shift+Tab focus inside the dialog
 * - Locks body scroll while open and returns focus to the trigger on close
 * - Respects prefers-reduced-motion
 */
export function BuildNoteModal({
  isOpen,
  onClose,
  returnFocusRef,
}: BuildNoteModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const returnTarget = returnFocusRef?.current ?? previousFocusRef.current;

    // Lock background page scroll while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Keep keyboard focus trapped inside the modal dialog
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
      returnTarget?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isClient) return null;

  const {
    title,
    stackTags,
    stackNotes,
    keyDecisions,
    accessibilityAndPerformance,
    challengeSolved,
    links,
  } = portfolioContent.buildNote;

  const completedStackTags = stackTags.filter(isCompletedText);
  const completedStackNotes = stackNotes.filter(isCompletedText);
  const completedDecisions = keyDecisions.filter(isCompletedText);
  const completedA11yPerf = accessibilityAndPerformance.filter(isCompletedText);
  const completedChallenges = challengeSolved.filter(isCompletedText);
  const completedLinks = links.filter(
    (item) => isCompletedText(item.label) && isCompletedUrl(item.url)
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="build-note-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#24211d]/55 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="build-note-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.97, rotate: -0.5 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-[#24211d] notebook-paper p-5 pt-7 shadow-[7px_8px_0px_#24211d] sm:p-7"
          >
            {/* Washi tape strips */}
            <div className="absolute -top-2.5 left-7">
              <WashiTape color="mint" rotate={-4} className="h-5 w-20" />
            </div>
            <div className="hidden sm:block absolute -top-2.5 right-14">
              <WashiTape color="yellow" rotate={5} className="h-5 w-20" />
            </div>

            {/* Modal header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[#7b7267]/50 pb-3.5">
              <div className="space-y-1">
                <h2
                  id="build-note-modal-title"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl"
                >
                  {title}
                </h2>
                <SquiggleDoodle className="h-3.5 w-32" color="#c84b31" />
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close build notes"
                className="sketch-border-soft sketch-shadow-sm shrink-0 cursor-pointer bg-[#ffd9c2] px-3 py-1 text-base font-bold text-[#24211d] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                ✕ close
              </button>
            </div>

            <div className="mt-4 space-y-5 text-[#24211d]">
              {/* Stack: stamp-style tags + SVG/Web Audio notes */}
              {(completedStackTags.length > 0 ||
                completedStackNotes.length > 0) && (
                <PaperCard tapeColor="peach" className="bg-[#fdf8ee]/95 !p-4">
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
                    stack
                  </h3>
                  {completedStackTags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {completedStackTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border-2 border-dashed border-[#24211d] bg-[#f4d35e]/75 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {completedStackNotes.length > 0 && (
                    <StarBulletList items={completedStackNotes} className="mt-3" />
                  )}
                </PaperCard>
              )}

              {/* Key decisions */}
              {completedDecisions.length > 0 && (
                <section className="space-y-1.5">
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2d5a88]">
                    key decisions
                  </h3>
                  <StarBulletList items={completedDecisions} />
                </section>
              )}

              {/* Accessibility and performance */}
              {completedA11yPerf.length > 0 && (
                <StickyNote
                  title="accessibility & performance"
                  color="mint"
                  rotate={-0.6}
                  float={false}
                  className="!p-4 !pt-6"
                >
                  <StarBulletList items={completedA11yPerf} />
                </StickyNote>
              )}

              {/* Challenge solved (hidden until placeholder is filled) */}
              {completedChallenges.length > 0 && (
                <StickyNote
                  title="a challenge I solved"
                  color="yellow"
                  rotate={0.6}
                  float={false}
                  className="!p-4 !pt-6"
                >
                  <StarBulletList items={completedChallenges} />
                </StickyNote>
              )}

              {/* Links (hidden until URL placeholder is filled) */}
              {completedLinks.length > 0 && (
                <section className="flex flex-wrap items-center gap-3 border-t-2 border-dashed border-[#7b7267]/50 pt-3">
                  {completedLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-1.5 bg-[#fdf8ee] px-3.5 py-1.5 text-base font-medium text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#f4d35e]"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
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

/**
 * Renders short handwritten bullet points with alternating doodle stars.
 */
function StarBulletList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`space-y-2 ${className}`.trim()}>
      {items.map((text, idx) => (
        <li
          key={text}
          className="flex items-start gap-2.5 font-[family-name:var(--font-body)] text-base leading-relaxed text-[#24211d] sm:text-lg"
        >
          <StarDoodle
            className="mt-1 h-4 w-4 shrink-0"
            color={idx % 2 === 0 ? "#f4d35e" : "#b8e0d2"}
          />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
