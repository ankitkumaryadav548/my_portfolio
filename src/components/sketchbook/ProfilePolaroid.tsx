"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { HeartDoodle, StarDoodle } from "./Doodles";
import { PaperCard } from "./PaperCard";

interface ProfilePolaroidProps {
  hasImage: boolean;
  imageSrc?: string;
}

interface PolaroidOverrides {
  imageDataUrl?: string;
  caption?: string;
  sketchEffect?: boolean;
}

const STORAGE_KEY = "sketchbook_polaroid_overrides_v1";
const OVERRIDE_EVENT = "sketchbook-polaroid-updated";

function subscribeOverrides(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(OVERRIDE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(OVERRIDE_EVENT, callback);
  };
}

function getOverridesSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerOverridesSnapshot(): string | null {
  return null;
}

function saveOverrides(next: PolaroidOverrides | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!next || Object.keys(next).length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    window.dispatchEvent(new Event(OVERRIDE_EVENT));
  } catch {
    // Ignore storage quota errors silently
  }
}

/**
 * Resizes and center-crops a selected image file into a crisp 640x640 square
 * JPEG data URL so it fits cleanly inside localStorage and loads fast.
 */
function cropSquareImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const size = 640;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not available."));
          return;
        }

        // Center-crop to a 1:1 square
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        resolve(canvas.toDataURL("image/png"));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Taped Polaroid frame for the Home page profile photo.
 * - Uses PaperCard + WashiTape corners with a ~3 degree tilt.
 * - Renders /public/Profile.jpg.png (or resolved image) with an optional pencil-sketch SVG filter,
 *   or falls back cleanly to a hand-drawn SVG placeholder if the file is missing.
 * - Includes a small corner edit dot to swap the photo, edit the caption, or toggle sketch mode right from Home.
 */
export function ProfilePolaroid({ hasImage, imageSrc }: ProfilePolaroidProps) {
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const rawOverrides = useSyncExternalStore(
    subscribeOverrides,
    getOverridesSnapshot,
    getServerOverridesSnapshot
  );

  let overrides: PolaroidOverrides = {};
  if (rawOverrides) {
    try {
      overrides = JSON.parse(rawOverrides) as PolaroidOverrides;
    } catch {
      overrides = {};
    }
  }

  const {
    image,
    alt,
    caption: defaultCaption,
    sketchEffect: defaultSketch,
  } = portfolioContent.profile;

  const activeCaption = overrides.caption ?? defaultCaption;
  const activeSketchEffect = overrides.sketchEffect ?? defaultSketch;
  const activeImageSrc = overrides.imageDataUrl || imageSrc || image;

  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tappedColor, setTappedColor] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSavingToRepo, setIsSavingToRepo] = useState(false);

  const showRealPhoto = Boolean(overrides.imageDataUrl) || (hasImage && !imageError);
  const showSketchFilter = activeSketchEffect && !isHovered && !tappedColor;
  const isDev = process.env.NODE_ENV === "development";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const dataUrl = await cropSquareImageFile(file);
      setImageError(false);
      saveOverrides({ ...overrides, imageDataUrl: dataUrl });
      setStatusMessage("Photo updated! (saved in browser)");
    } catch {
      setStatusMessage("Could not load that image. Try a PNG or JPG.");
    } finally {
      e.target.value = "";
    }
  };

  const handleSaveToPublic = async () => {
    if (!overrides.imageDataUrl) return;
    setIsSavingToRepo(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/profile-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl: overrides.imageDataUrl }),
      });
      if (!res.ok) {
        setStatusMessage("Could not save to /public.");
        return;
      }
      setStatusMessage("Saved permanently to /public/Profile.jpg.png!");
    } catch {
      setStatusMessage("Failed to reach local save endpoint.");
    } finally {
      setIsSavingToRepo(false);
    }
  };

  const handleReset = () => {
    saveOverrides(null);
    setImageError(false);
    setTappedColor(false);
    setStatusMessage("Reset to default photo & caption.");
  };

  return (
    <div className="relative mx-auto w-full max-w-[235px] sm:max-w-[270px] lg:max-w-[300px]">
      {/* Hidden SVG filter definition for the pencil-sketch photo effect */}
      <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id="pencil-sketch-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="2"
              result="paperNoise"
            />
            <feColorMatrix
              in="SourceGraphic"
              type="saturate"
              values="0"
              result="gray"
            />
            <feComponentTransfer in="gray" result="inkContrast">
              <feFuncR type="linear" slope="1.25" intercept="-0.08" />
              <feFuncG type="linear" slope="1.25" intercept="-0.08" />
              <feFuncB type="linear" slope="1.25" intercept="-0.08" />
            </feComponentTransfer>
            <feDisplacementMap
              in="inkContrast"
              in2="paperNoise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Floating decorative doodles near the frame */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion ? undefined : { y: [0, -5, 0], rotate: [8, 15, 8] }
        }
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-5 -top-4 z-20"
      >
        <StarDoodle className="h-7 w-7" color="#f4d35e" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 4, 0], rotate: [-12, -6, -12] }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-3 -left-5 z-20"
      >
        <HeartDoodle className="h-6 w-6" color="#f5b995" />
      </motion.div>

      {/* Tilted polaroid container with gentle hover wiggle */}
      <motion.div
        initial={{ rotate: 3 }}
        whileHover={
          prefersReducedMotion || isEditing
            ? undefined
            : { rotate: [3, 1.2, 4.2, 2.5], scale: 1.015 }
        }
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        <PaperCard
          showTapeCorners
          tapeColor="yellow"
          className="bg-[#fdf8ee] p-3.5 pb-4 sm:p-4 sm:pb-5"
        >
          {/* Subtle corner edit dot button */}
          <button
            type="button"
            onClick={() => {
              setIsEditing((prev) => !prev);
              setStatusMessage(null);
            }}
            aria-expanded={isEditing}
            aria-label={
              isEditing
                ? "Close photo editor"
                : "Edit profile photo and caption"
            }
            title="Edit photo"
            className={`absolute -bottom-2.5 -right-2.5 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#24211d] shadow-[2px_2px_0px_#24211d] transition-transform hover:scale-110 ${
              isEditing
                ? "bg-[#c84b31] text-[#fdf8ee]"
                : "bg-[#f4d35e] text-[#24211d]"
            }`}
          >
            {isEditing ? (
              <span className="text-xs font-bold leading-none">✕</span>
            ) : (
              /* Hand-drawn pencil dot icon */
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  d="M13.5 3.5 L16.5 6.5 L7 16 L3.5 16.5 L4 13 Z"
                  fill="#fdf8ee"
                  stroke="#24211d"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          {/* 1:1 square photo window */}
          {showRealPhoto ? (
            <button
              type="button"
              onClick={() =>
                activeSketchEffect && setTappedColor((prev) => !prev)
              }
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              aria-pressed={activeSketchEffect ? !showSketchFilter : undefined}
              aria-label={
                activeSketchEffect
                  ? `${alt} — toggle between pencil sketch and color photo`
                  : alt
              }
              className={`group relative block aspect-square w-full overflow-hidden rounded-lg border-2 border-[#24211d] bg-[#f6ecd7] ${
                activeSketchEffect ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <Image
                src={activeImageSrc}
                alt={alt}
                width={360}
                height={360}
                priority
                unoptimized={Boolean(overrides.imageDataUrl)}
                onError={() => setImageError(true)}
                style={{
                  filter: showSketchFilter
                    ? "url(#pencil-sketch-filter)"
                    : undefined,
                }}
                className={`h-full w-full object-cover transition-all duration-300 ${
                  showSketchFilter
                    ? "grayscale contrast-125 brightness-105"
                    : "grayscale-0 contrast-100"
                }`}
              />

              {/* Subtle paper grain overlay when sketch effect is active */}
              {showSketchFilter && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(36,33,29,0.28) 0.75px, transparent 0.75px)",
                    backgroundSize: "4px 4px",
                  }}
                />
              )}

              {/* Small accessible hint badge for sketch/color toggle */}
              {activeSketchEffect && (
                <span className="absolute bottom-2 right-2 rounded-md border border-[#24211d] bg-[#fdf8ee]/95 px-2 py-0.5 text-xs font-medium text-[#24211d] shadow-[1.5px_1.5px_0px_#24211d]">
                  {showSketchFilter
                    ? "sketch · tap for color"
                    : "color · tap for sketch"}
                </span>
              )}
            </button>
          ) : (
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border-2 border-[#24211d] bg-[#f6ecd7]/70 p-2">
              <PhotoPlaceholderSketch />
            </div>
          )}

          {/* Handwritten Caveat caption below the square photo */}
          <p className="mt-3 text-center font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-[#24211d] sm:text-2xl">
            {activeCaption}
          </p>
        </PaperCard>
      </motion.div>

      {/* Inline Polaroid editor opened by clicking the corner edit dot */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-4 space-y-3 rounded-xl border-2 border-[#24211d] bg-[#fdf8ee] p-3.5 text-sm text-[#24211d] shadow-[3px_3px_0px_#24211d]"
          >
            <div className="flex items-center justify-between border-b border-dashed border-[#7b7267]/50 pb-1.5">
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#c84b31]">
                edit polaroid
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer text-xs text-[#564f46] underline decoration-dashed underline-offset-2 hover:text-[#c84b31]"
              >
                reset default
              </button>
            </div>

            {/* Hidden file picker */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Choose a new profile photo"
            />

            {/* Upload + dev permanent save buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="sketch-border-soft cursor-pointer bg-[#b8e0d2] px-3 py-1 text-xs font-semibold text-[#24211d] hover:bg-[#a8dadc]"
              >
                choose new photo
              </button>

              {isDev && overrides.imageDataUrl && (
                <button
                  type="button"
                  onClick={handleSaveToPublic}
                  disabled={isSavingToRepo}
                  className="sketch-border-soft cursor-pointer bg-[#f4d35e] px-3 py-1 text-xs font-semibold text-[#24211d] hover:bg-[#fce181] disabled:opacity-60"
                >
                  {isSavingToRepo ? "saving..." : "save to /public"}
                </button>
              )}
            </div>

            {/* Editable caption */}
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#564f46]">
                caption
              </span>
              <input
                type="text"
                value={activeCaption}
                onChange={(e) =>
                  saveOverrides({ ...overrides, caption: e.target.value })
                }
                className="w-full rounded-md border-2 border-[#24211d] bg-[#f6ecd7]/60 px-2.5 py-1 text-sm text-[#24211d]"
              />
            </label>

            {/* Sketch filter toggle */}
            <label className="flex cursor-pointer items-center justify-between gap-2 pt-0.5">
              <span className="text-xs font-medium text-[#564f46]">
                pencil sketch filter
              </span>
              <input
                type="checkbox"
                checked={activeSketchEffect}
                onChange={(e) => {
                  setTappedColor(false);
                  saveOverrides({
                    ...overrides,
                    sketchEffect: e.target.checked,
                  });
                }}
                className="h-4 w-4 accent-[#c84b31]"
              />
            </label>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="text-xs font-medium text-[#3c6e47]"
              >
                {statusMessage}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Hand-drawn SVG placeholder shown automatically when no profile photo
 * exists yet. Uses dashed lines and a simple sketched silhouette.
 */
function PhotoPlaceholderSketch() {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      role="img"
      aria-label="Placeholder frame: add your photo here"
      className="h-full w-full"
    >
      <rect
        x="10"
        y="10"
        width="200"
        height="200"
        rx="12"
        stroke="#7b7267"
        strokeWidth="2.4"
        strokeDasharray="7 6"
      />
      <circle
        cx="110"
        cy="78"
        r="28"
        fill="#fdf8ee"
        stroke="#24211d"
        strokeWidth="2.6"
      />
      <circle cx="101" cy="75" r="2.2" fill="#24211d" />
      <circle cx="119" cy="75" r="2.2" fill="#24211d" />
      <path
        d="M103 86 Q110 92 117 86"
        stroke="#24211d"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M58 164 C62 128 84 114 110 114 C136 114 158 128 162 164"
        fill="#d7f3e8"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="156"
        y="24"
        width="28"
        height="20"
        rx="4"
        fill="#f4d35e"
        stroke="#24211d"
        strokeWidth="2"
      />
      <circle
        cx="170"
        cy="34"
        r="4.5"
        fill="#fdf8ee"
        stroke="#24211d"
        strokeWidth="1.8"
      />
      <text
        x="110"
        y="192"
        textAnchor="middle"
        fill="#564f46"
        fontSize="14"
        fontWeight="600"
      >
        add your photo here
      </text>
    </svg>
  );
}
