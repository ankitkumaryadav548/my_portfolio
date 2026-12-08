"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { TrainingItem } from "@/types/portfolio";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import {
  CompassDoodle,
  GradCapDoodle,
  PaperclipDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { PaperCard } from "@/components/sketchbook/PaperCard";
import { WashiTape } from "@/components/sketchbook/WashiTape";

interface TrainingSectionProps {
  /** Map of training item id -> whether certificateImage exists in /public */
  availableImages?: Record<string, boolean>;
  /** Navigates to Projects tab and opens the specified project modal (e.g. "scms") */
  onOpenProject: (projectId: string) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const emptySubscribe = () => () => {};

/**
 * Training section ("training scrapbook"):
 * Renders a stacked notebook-ticket timeline from portfolioContent.training.items.
 * Supports linking bullets directly to projects and viewing certificates in a new tab or modal.
 */
export function TrainingSection({
  availableImages = {},
  onOpenProject,
}: TrainingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { heading, subheading, items } = portfolioContent.training;
  const [activeCertificate, setActiveCertificate] =
    useState<TrainingItem | null>(null);

  const handleCloseModal = useCallback(() => setActiveCertificate(null), []);

  return (
    <SectionWrapper>
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 04 · training
          </span>
          <Float amplitude={4} duration={4.6} rotate={3}>
            <CompassDoodle className="h-6 w-6" color="#d6cdea" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <Float amplitude={2.5} duration={5.1} rotate={0.6}>
          <SquiggleDoodle className="h-4 w-40" color="#2d5a88" />
        </Float>
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      {/* Stacked scrapbook timeline (scales cleanly as more trainings are added) */}
      <div className="relative space-y-7 sm:pl-7">
        {/* Vertical dashed notebook timeline rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-2.5 top-4 hidden w-[2px] border-l-2 border-dashed border-[#7b7267]/50 sm:block"
        />

        {items.map((item, idx) => {
          const hasThumbnail =
            Boolean(item.certificateImage) && Boolean(availableImages[item.id]);

          return (
            <motion.article
              key={item.id}
              aria-label={`${item.title} by ${item.provider}, ${item.period}`}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline marker dot on sm+ screens */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-7 hidden h-4 w-4 rounded-full border-2 border-[#24211d] bg-[#d6cdea] sm:block"
              />

              <Float
                amplitude={3.5}
                duration={5.4 + (idx % 3) * 0.5}
                rotate={0.6}
              >
                <PaperCard
                  showTapeCorners
                  tapeColor={idx % 2 === 0 ? "lavender" : "mint"}
                  className="bg-[#fdf8ee]"
                >
                  {/* Ticket header: handwritten title + provider on left, date stamp on right */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-dashed border-[#7b7267]/45 pb-4">
                    <div className="min-w-[220px] flex-1 space-y-1">
                      <div className="flex items-center gap-2.5">
                        <Float amplitude={3} duration={4.5} rotate={2}>
                          <PaperclipDoodle
                            className="h-8 w-5 shrink-0"
                            color="#2d5a88"
                          />
                        </Float>
                        <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl">
                          {item.title}
                        </h3>
                      </div>

                      {/* Handwritten provider line with graduation cap doodle */}
                      <p className="flex items-center gap-2 pl-7 font-[family-name:var(--font-heading)] text-xl font-bold text-[#2d5a88] sm:text-2xl">
                        <GradCapDoodle className="h-5 w-7 shrink-0" color="#2d5a88" />
                        <span>by {item.provider}</span>
                      </p>
                    </div>

                    {/* Date ink stamp aligned right */}
                    <div className="ml-auto shrink-0">
                      <Float amplitude={2.5} duration={4.8} rotate={1}>
                        <span className="inline-block -rotate-2 rounded-sm border-2 border-dashed border-[#c84b31] bg-[#fff2a6]/65 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wide text-[#c84b31] shadow-[1.5px_1.5px_0px_#24211d]">
                          {item.period}
                        </span>
                      </Float>
                    </div>
                  </div>

                {/* Body: bullet notes + optional taped certificate thumbnail */}
                <div
                  className={`mt-5 grid gap-6 ${
                    hasThumbnail ? "lg:grid-cols-[1fr_auto]" : ""
                  }`}
                >
                  <div className="space-y-5">
                    {/* Star-bulleted learning highlights */}
                    <ul className="space-y-3">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={`${item.id}-bullet-${bIdx}`}
                          className="flex items-start gap-3 text-lg leading-relaxed text-[#24211d]"
                        >
                          <StarDoodle
                            className="mt-1 h-5 w-5 shrink-0"
                            color={bIdx % 2 === 0 ? "#f4d35e" : "#b8e0d2"}
                          />
                          <div className="space-y-1.5">
                            <span>{bullet.text}</span>
                            {bullet.projectId && (
                              <div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenProject(bullet.projectId!)
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-[#24211d] bg-[#b8e0d2] px-2.5 py-0.5 text-sm font-medium text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#a8dadc]"
                                >
                                  <span>see project</span>
                                  <span aria-hidden="true">→</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Topic tags styled as ink stamps */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={`${item.id}-tag-${tag}`}
                          className="rounded-sm border-[1.5px] border-dashed border-[#24211d] bg-[#f6ecd7] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stamp button to open external certificate URL */}
                    {item.certificateUrl && (
                      <div className="pt-1">
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${item.title} certificate issued by ${item.provider} (opens in new tab)`}
                          className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2 bg-[#f4d35e] px-4 py-1.5 text-base font-medium text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181]"
                        >
                          <span>view certificate</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Optional taped thumbnail when certificateImage exists in /public */}
                  {hasThumbnail && item.certificateImage && (
                    <div className="flex justify-start lg:justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(item)}
                        aria-label={`Preview ${item.title} certificate issued by ${item.provider}`}
                        className="group relative w-44 cursor-pointer rotate-1 rounded-lg border-2 border-[#24211d] bg-[#f6ecd7] p-2 pb-3 shadow-[3px_3px_0px_#24211d] transition-transform hover:rotate-0 hover:-translate-y-0.5"
                      >
                        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                          <WashiTape
                            color="yellow"
                            rotate={-2}
                            className="h-4 w-14"
                          />
                        </div>
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#24211d]">
                          <Image
                            src={item.certificateImage}
                            alt={`${item.title} certificate issued by ${item.provider}`}
                            width={240}
                            height={180}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="mt-1.5 block text-center text-xs font-medium text-[#564f46] group-hover:text-[#c84b31]">
                          click to enlarge ↗
                        </span>
                      </button>
                    </div>
                  )}
                </div>
                </PaperCard>
              </Float>
            </motion.article>
          );
        })}
      </div>

      {/* Certificate thumbnail preview modal */}
      <CertificateImageModal
        item={activeCertificate}
        onClose={handleCloseModal}
      />
    </SectionWrapper>
  );
}

/**
 * Keyboard-accessible modal for viewing a local certificate image.
 * Portals to document.body at z-[100], traps Tab focus, and closes on Esc.
 */
function CertificateImageModal({
  item,
  onClose,
}: {
  item: TrainingItem | null;
  onClose: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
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
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      prevFocusRef.current?.focus();
    };
  }, [item, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {item && item.certificateImage && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#24211d]/60 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#24211d] notebook-paper p-5 shadow-[7px_8px_0px_#24211d] sm:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3
                  id="cert-modal-title"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]"
                >
                  {item.title} — Certificate
                </h3>
                <p className="text-base text-[#564f46]">
                  Issued by {item.provider}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="sketch-border-soft sketch-shadow-sm shrink-0 cursor-pointer bg-[#ffd9c2] px-3 py-1 text-base font-bold text-[#24211d]"
              >
                ✕ close
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border-2 border-[#24211d] bg-[#fdf8ee]">
              <Image
                src={item.certificateImage}
                alt={`${item.title} certificate issued by ${item.provider}`}
                width={960}
                height={680}
                className="h-auto w-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
