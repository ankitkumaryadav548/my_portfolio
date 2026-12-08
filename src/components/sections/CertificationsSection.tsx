"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { CertificationItem } from "@/types/portfolio";
import { Float } from "@/components/motion/Float";
import {
  SquiggleDoodle,
  StarDoodle,
  TrophyStarDoodle,
} from "@/components/sketchbook/Doodles";
import { WashiTape } from "@/components/sketchbook/WashiTape";

interface CertificationsSectionProps {
  /** Map of cert id -> whether image exists in /public/certificates/ */
  availableImages?: Record<string, boolean>;
  /** Navigates to the Training tab when clicking "see training" */
  onNavigateTraining: () => void;
}

const CARD_TILTS = [-1.2, 1.0, -0.8, 1.1];
const TAPE_COLORS = ["yellow", "mint", "peach", "lavender"] as const;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const emptySubscribe = () => () => {};

/**
 * Certifications section ("trophy shelf"):
 * - Displays pinned certificate cards on a hand-drawn wooden/paper shelf.
 * - Centers cards when only a few exist and shows a "more coming soon" slot.
 * - Supports optional local thumbnails with a focus-trapped modal and a
 *   "see training" jump chip back to the Training tab.
 */
export function CertificationsSection({
  availableImages = {},
  onNavigateTraining,
}: CertificationsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { heading, subheading, items } = portfolioContent.certifications;
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(
    null
  );

  const handleCloseModal = useCallback(() => setPreviewCert(null), []);
  const isFewCerts = items.length <= 2;

  return (
    <div className="space-y-8 py-2 sm:py-4">
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 06 · certifications
          </span>
          <Float amplitude={4} duration={4.6} rotate={3}>
            <TrophyStarDoodle className="h-7 w-7" color="#fce181" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-36" color="#2d5a88" />
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      {/* Shelf display area */}
      <div className="relative pt-2">
        <div
          className={
            isFewCerts
              ? "flex flex-wrap items-stretch justify-center gap-6"
              : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {items.map((cert, idx) => {
            const tilt = prefersReducedMotion
              ? 0
              : CARD_TILTS[idx % CARD_TILTS.length];
            const tapeColor = TAPE_COLORS[idx % TAPE_COLORS.length];
            const hasCredential = Boolean(
              cert.credentialUrl &&
                /^https?:\/\//i.test(cert.credentialUrl.trim())
            );
            const hasLocalThumb =
              Boolean(cert.image) && Boolean(availableImages[cert.id]);

            return (
              <Float
                key={cert.id}
                amplitude={3.5}
                duration={5.2 + (idx % 3) * 0.5}
                rotate={0.6}
                className={isFewCerts ? "w-full max-w-sm" : "h-full"}
              >
                <motion.article
                  aria-label={`${cert.name} issued by ${cert.issuer} (${cert.year})`}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0, rotate: tilt }}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -3, rotate: 0 }
                  }
                  transition={{ duration: 0.22, delay: idx * 0.05 }}
                  className="relative flex h-full flex-col justify-between dot-grid-paper sketch-border sketch-shadow p-5 pt-7"
                >
                  {/* Washi tape on top */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <WashiTape
                      color={tapeColor}
                      rotate={idx % 2 === 0 ? -3 : 3}
                      className="h-5 w-20"
                    />
                  </div>

                  <div className="space-y-3">
                    {/* Top row: ribbon trophy badge + year ink stamp */}
                    <div className="flex items-center justify-between gap-2">
                      <TrophyStarDoodle
                        className="h-8 w-8 shrink-0"
                        color={cert.badgeColor || "#fce181"}
                      />
                      <span className="rotate-2 rounded-sm border-2 border-dashed border-[#c84b31] bg-[#fff2a6]/75 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#c84b31]">
                        {cert.year}
                      </span>
                    </div>

                    {/* Certificate title + handwritten issuer */}
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-[#24211d]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-[#2d5a88]">
                        by {cert.issuer}
                      </p>
                    </div>

                    {/* Optional skills tags */}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.map((skill) => (
                          <span
                            key={`${cert.id}-${skill}`}
                            className="rounded-sm border-[1.5px] border-dashed border-[#24211d] bg-[#f6ecd7] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#24211d]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Optional taped thumbnail if image exists in /public */}
                    {hasLocalThumb && cert.image && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        aria-label={`Preview ${cert.name} certificate image issued by ${cert.issuer}`}
                        className="group relative mt-2 block w-full cursor-pointer overflow-hidden rounded-lg border-2 border-[#24211d] bg-[#f6ecd7] p-1.5 shadow-[2px_2px_0px_#24211d]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#24211d] bg-white">
                          <Image
                            src={cert.image}
                            alt={`${cert.name} certificate issued by ${cert.issuer}`}
                            width={360}
                            height={270}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="mt-1 block text-center text-xs font-medium text-[#564f46] group-hover:text-[#c84b31]">
                          click to view certificate ↗
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Footer buttons: "view credential" + optional "see training" */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#7b7267]/40 pt-3">
                    {hasCredential && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.name} credential issued by ${cert.issuer} (opens in new tab)`}
                        className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-1.5 bg-[#f4d35e] px-3.5 py-1.5 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181]"
                      >
                        <span>view credential</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    {cert.trainingId && (
                      <button
                        type="button"
                        onClick={onNavigateTraining}
                        className="cursor-pointer rounded-full border-2 border-[#24211d] bg-[#d6cdea] px-3 py-1 text-xs font-semibold text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#e8e2f6]"
                      >
                        see training →
                      </button>
                    )}
                  </div>
                </motion.article>
              </Float>
            );
          })}

          {/* Dashed "more coming soon" slot when only a few certificates exist */}
          {isFewCerts && (
            <div className="flex w-full max-w-xs flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#7b7267] bg-[#f6ecd7]/55 p-6 text-center">
              <Float amplitude={3} duration={4.8} rotate={2}>
                <StarDoodle className="h-8 w-8 opacity-75" color="#fce181" />
              </Float>
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#564f46]">
                more coming soon
              </p>
              <p className="text-sm text-[#7b7267]">
                Room reserved on the shelf for upcoming hackathons, courses
                &amp; milestones.
              </p>
            </div>
          )}
        </div>

        {/* Original inline SVG wooden/paper trophy shelf plank beneath the cards */}
        <TrophyShelfPlankSvg />
      </div>

      {/* Modal for enlarging optional local certificate images */}
      <CertPreviewModal cert={previewCert} onClose={handleCloseModal} />
    </div>
  );
}

/**
 * Original inline SVG hand-drawn wooden trophy shelf with brackets.
 */
function TrophyShelfPlankSvg() {
  return (
    <svg
      viewBox="0 0 800 54"
      fill="none"
      aria-hidden="true"
      className="mt-4 h-auto w-full"
    >
      {/* Left & Right shelf support brackets */}
      <path
        d="M92 22 V48 L124 22 Z"
        fill="#d8ccb4"
        stroke="#24211d"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M708 22 V48 L676 22 Z"
        fill="#d8ccb4"
        stroke="#24211d"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Main wooden shelf plank */}
      <path
        d="M24 8 C260 5 540 5 776 8 L782 22 C540 25 260 25 18 22 Z"
        fill="#d9b382"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Subtle wood-grain squiggles */}
      <path
        d="M90 15 Q160 12 230 16 M340 14 Q430 17 510 13 M590 16 Q650 13 710 15"
        stroke="#7b5835"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Keyboard-accessible modal for viewing a local certificate thumbnail.
 * Portals to document.body at z-[100], traps Tab focus, and closes on Esc.
 */
function CertPreviewModal({
  cert,
  onClose,
}: {
  cert: CertificationItem | null;
  onClose: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!cert) return;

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
  }, [cert, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {cert && cert.image && (
        <motion.div
          key="cert-shelf-modal-backdrop"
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
            aria-labelledby="shelf-cert-modal-title"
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
                  id="shelf-cert-modal-title"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]"
                >
                  {cert.name}
                </h3>
                <p className="text-base text-[#564f46]">
                  Issued by {cert.issuer} · {cert.year}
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
                src={cert.image}
                alt={`${cert.name} certificate issued by ${cert.issuer}`}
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
