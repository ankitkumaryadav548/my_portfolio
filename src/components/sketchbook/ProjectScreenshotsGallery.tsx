"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectScreenshot } from "@/types/portfolio";
import { PAPER_BLUR_DATA_URL } from "@/lib/blurPlaceholder";
import { WashiTape } from "@/components/sketchbook/WashiTape";

const POLAROID_TILTS = [-1.4, 1.1, -0.9];
const TAPE_COLORS = ["yellow", "mint", "peach"] as const;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ProjectScreenshotsGalleryProps {
  projectId: string;
  projectTitle: string;
  screenshots?: ProjectScreenshot[];
  demo?: string;
  availableMediaMap?: Record<string, boolean>;
  lightboxIndex: number | null;
  onOpenLightbox: (index: number) => void;
  onCloseLightbox: () => void;
  onChangeLightboxIndex: (index: number) => void;
}

/**
 * Taped polaroid screenshot gallery + optional demo (.gif/.mp4) player +
 * accessible lightbox viewer for ProjectModal.
 * Only renders screenshots that actually exist in /public (no broken icons).
 */
export function ProjectScreenshotsGallery({
  projectId,
  projectTitle,
  screenshots = [],
  demo,
  availableMediaMap = {},
  lightboxIndex,
  onOpenLightbox,
  onCloseLightbox,
  onChangeLightboxIndex,
}: ProjectScreenshotsGalleryProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const visibleScreenshots = screenshots.filter(
    (shot) =>
      Boolean(availableMediaMap[shot.src]) &&
      !failedSrcs[shot.src] &&
      shot.src.trim().length > 0
  );

  const validDemo =
    demo && Boolean(availableMediaMap[demo]) && !failedSrcs[demo] ? demo : null;
  const isMp4Demo = Boolean(validDemo && /\.mp4($|\?)/i.test(validDemo));

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const toggleDemoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  // Hide the entire gallery section when no screenshot or demo file exists
  if (visibleScreenshots.length === 0 && !validDemo) {
    return null;
  }

  return (
    <section aria-label={`${projectTitle} screenshots`} className="space-y-3">
      <h4 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2d5a88]">
        screenshots
      </h4>

      {/* Optional .gif or .mp4 demo clip */}
      {validDemo && (
        <div className="relative rounded-xl border-2 border-[#24211d] bg-[#fdf8ee] p-2.5 shadow-[3px_3px_0px_#24211d]">
          <div className="absolute -top-2.5 left-6">
            <WashiTape color="mint" rotate={-3} className="h-4 w-16" />
          </div>
          {isMp4Demo ? (
            <div className="relative">
              <video
                ref={videoRef}
                src={validDemo}
                autoPlay={!prefersReducedMotion}
                muted
                loop
                playsInline
                controls={false}
                onError={() => markFailed(validDemo)}
                aria-label={`${projectTitle} demo video`}
                className="aspect-video w-full rounded border border-[#24211d]/70 bg-[#24211d]/5 object-cover"
              />
              <button
                type="button"
                onClick={toggleDemoPlayback}
                aria-pressed={isPlaying}
                aria-label={
                  isPlaying ? "Pause demo video" : "Play demo video"
                }
                className="sketch-border-soft sketch-shadow-sm absolute bottom-2.5 right-2.5 cursor-pointer bg-[#fdf8ee]/95 px-2.5 py-1 text-xs font-bold text-[#24211d] hover:bg-[#f4d35e]"
              >
                {isPlaying ? "❚❚ pause" : "▶ play"}
              </button>
            </div>
          ) : (
            <Image
              src={validDemo}
              alt={`${projectTitle} animated demo`}
              width={640}
              height={360}
              loading="lazy"
              unoptimized
              onError={() => markFailed(validDemo)}
              className="aspect-video w-full rounded border border-[#24211d]/70 object-cover"
            />
          )}
        </div>
      )}

      {/* Horizontal scroll-snap row of taped polaroid screenshots */}
      {visibleScreenshots.length > 0 && (
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-3">
          {visibleScreenshots.map((shot, idx) => {
            const tilt = prefersReducedMotion
              ? 0
              : POLAROID_TILTS[idx % POLAROID_TILTS.length];
            const tapeColor = TAPE_COLORS[idx % TAPE_COLORS.length];

            return (
              <button
                key={`${projectId}-shot-${shot.src}`}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                aria-label={`View larger screenshot: ${shot.alt}`}
                style={{ transform: `rotate(${tilt}deg)` }}
                className="group relative w-60 shrink-0 snap-start cursor-pointer rounded-sm border-2 border-[#24211d] bg-[#fdf8ee] p-2 pb-2.5 text-left shadow-[3px_4px_0px_rgba(36,33,29,0.85)] transition-transform hover:-translate-y-0.5 sm:w-56"
              >
                <div className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <WashiTape
                    color={tapeColor}
                    rotate={idx % 2 === 0 ? -2 : 2}
                    className="h-4 w-14"
                  />
                </div>

                <div className="overflow-hidden rounded-xs border border-[#24211d]/60 bg-[#f6ecd7]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={320}
                    height={200}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={PAPER_BLUR_DATA_URL}
                    onError={() => markFailed(shot.src)}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                {shot.caption && (
                  <span className="mt-1.5 block text-center font-[family-name:var(--font-heading)] text-lg leading-tight text-[#564f46] group-hover:text-[#24211d]">
                    {shot.caption}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Full-size lightbox (mounts & loads larger image only when opened) */}
      <ScreenshotLightbox
        projectTitle={projectTitle}
        screenshots={visibleScreenshots}
        activeIndex={lightboxIndex}
        onClose={onCloseLightbox}
        onChangeIndex={onChangeLightboxIndex}
      />
    </section>
  );
}

interface ScreenshotLightboxProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

/**
 * Full-screen accessible lightbox with keyboard (ArrowLeft/ArrowRight/Escape),
 * Tab focus trap, touch swipe, and counter ("2 / 3").
 */
function ScreenshotLightbox({
  projectTitle,
  screenshots,
  activeIndex,
  onClose,
  onChangeIndex,
}: ScreenshotLightboxProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen =
    activeIndex !== null &&
    activeIndex >= 0 &&
    activeIndex < screenshots.length;

  // Capture triggering thumbnail and restore focus only when the lightbox opens/closes
  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      triggerEl?.focus();
    };
  }, [isOpen]);

  // Handle Escape, ArrowLeft/ArrowRight navigation, and Tab focus trapping
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === "ArrowRight" && screenshots.length > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % screenshots.length);
        return;
      }

      if (event.key === "ArrowLeft" && screenshots.length > 1) {
        event.preventDefault();
        onChangeIndex(
          (activeIndex - 1 + screenshots.length) % screenshots.length
        );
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

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isOpen, activeIndex, screenshots.length, onClose, onChangeIndex]);

  if (typeof document === "undefined") return null;

  const activeShot =
    isOpen && activeIndex !== null ? screenshots[activeIndex] : null;
  const total = screenshots.length;

  return createPortal(
    <AnimatePresence>
      {activeShot && activeIndex !== null && (
        <motion.div
          key="screenshot-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#24211d]/80 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot ${activeIndex + 1} of ${total}`}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null || total <= 1) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const deltaX = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(deltaX) > 40) {
                if (deltaX < 0) {
                  onChangeIndex((activeIndex + 1) % total);
                } else {
                  onChangeIndex((activeIndex - 1 + total) % total);
                }
              }
            }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col gap-3 rounded-2xl border-2 border-[#24211d] bg-[#fdf8ee] p-3.5 shadow-[8px_9px_0px_#24211d] sm:p-5"
          >
            {/* Top bar: counter + close */}
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-md border border-[#24211d] bg-[#f4d35e] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#24211d]">
                {activeIndex + 1} / {total}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close screenshot viewer"
                className="sketch-border-soft sketch-shadow-sm cursor-pointer bg-[#ffd9c2] px-3 py-1 text-sm font-bold text-[#24211d] hover:-translate-y-0.5"
              >
                ✕ close
              </button>
            </div>

            {/* Full-size image + optional prev/next controls */}
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl border-2 border-[#24211d] bg-[#f6ecd7]">
              <Image
                key={activeShot.src}
                src={activeShot.src}
                alt={activeShot.alt}
                width={1280}
                height={800}
                sizes="(max-width: 768px) 94vw, 960px"
                placeholder="blur"
                blurDataURL={PAPER_BLUR_DATA_URL}
                className="max-h-[70vh] w-auto object-contain"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + total) % total)
                    }
                    aria-label="Previous screenshot"
                    className="sketch-border-soft sketch-shadow-sm absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer bg-[#fdf8ee]/95 px-2.5 py-1.5 text-lg font-bold text-[#24211d] hover:bg-[#f4d35e]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % total)}
                    aria-label="Next screenshot"
                    className="sketch-border-soft sketch-shadow-sm absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer bg-[#fdf8ee]/95 px-2.5 py-1.5 text-lg font-bold text-[#24211d] hover:bg-[#f4d35e]"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            {(activeShot.caption || activeShot.alt) && (
              <p className="text-center font-[family-name:var(--font-heading)] text-xl text-[#24211d]">
                {activeShot.caption ?? activeShot.alt}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
