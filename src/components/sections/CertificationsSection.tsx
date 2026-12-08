"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { AchievementItem, AchievementType } from "@/types/portfolio";
import { Float } from "@/components/motion/Float";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import {
  MedalDoodle,
  SquiggleDoodle,
  StarDoodle,
  TrophyStarDoodle,
} from "@/components/sketchbook/Doodles";
import { WashiTape } from "@/components/sketchbook/WashiTape";

interface CertificationsSectionProps {
  /** Map of cert id -> whether image exists in /public */
  availableImages?: Record<string, boolean>;
  /** Map of achievement id -> whether image exists in /public */
  availableAchievementImages?: Record<string, boolean>;
  /** Navigates to the Training tab when clicking "see training" */
  onNavigateTraining: () => void;
}

type ShelfFilter = "All" | "Certifications" | "Achievements";

interface PreviewItem {
  title: string;
  subtitle: string;
  image: string;
}

const FILTERS: ShelfFilter[] = ["All", "Certifications", "Achievements"];
const CARD_TILTS = [-1.2, 1.0, -0.8, 1.1];
const TAPE_COLORS = ["yellow", "mint", "peach", "lavender"] as const;
const ACHIEVEMENT_TYPE_META: Record<
  AchievementType,
  { label: string; bg: string }
> = {
  hackathon: { label: "hackathon", bg: "#ffd9c2" },
  contest: { label: "contest", bg: "#fff2a6" },
  "coding-profile": { label: "coding profile", bg: "#a8dadc" },
  academic: { label: "academic", bg: "#e8e2f6" },
  leadership: { label: "leadership", bg: "#d7f3e8" },
  other: { label: "milestone", bg: "#f6ecd7" },
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const emptySubscribe = () => () => {};

/**
 * Certifications & Achievements section ("trophy shelf"):
 * - Top toggle chips: All, Certifications, Achievements.
 * - Shelf 1 ("certifications"): pinned certificate cards on a wooden SVG shelf.
 * - Shelf 2 ("achievements"): gold-star/medal cards sorted newest-first; hidden
 *   automatically when no achievements exist yet so there is no empty section.
 */
export function CertificationsSection({
  availableImages = {},
  availableAchievementImages = {},
  onNavigateTraining,
}: CertificationsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { heading, subheading, items } = portfolioContent.certifications;
  const { heading: achievementsHeading, items: achievementItems } =
    portfolioContent.achievements;

  const [activeFilter, setActiveFilter] = useState<ShelfFilter>("All");
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);

  const handleCloseModal = useCallback(() => setPreviewItem(null), []);

  // Sort both certifications and achievements newest-first by year
  const sortedCerts = useMemo(
    () => [...items].sort((a, b) => Number(b.year) - Number(a.year)),
    [items]
  );

  const sortedAchievements = useMemo(
    () =>
      [...achievementItems].sort((a, b) => Number(b.year) - Number(a.year)),
    [achievementItems]
  );

  const showCertificationsShelf =
    activeFilter === "All" || activeFilter === "Certifications";
  const showAchievementsShelf =
    sortedAchievements.length > 0 &&
    (activeFilter === "All" || activeFilter === "Achievements");

  const isFewCerts = sortedCerts.length <= 2;

  return (
    <SectionWrapper>
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 06 · trophy shelf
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

      {/* Top Shelf Toggle Chips */}
      <div
        role="group"
        aria-label="Filter trophy shelf sections"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          const chipBg =
            filter === "Certifications"
              ? "#fce181"
              : filter === "Achievements"
                ? "#ffd9c2"
                : "#fdf8ee";

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              style={{ backgroundColor: isActive ? chipBg : "#f6ecd7" }}
              className={`cursor-pointer rounded-full border-2 border-[#24211d] px-3.5 py-1 text-sm font-medium transition-transform ${
                isActive
                  ? "-translate-y-0.5 font-bold text-[#24211d] shadow-[2px_2px_0px_#24211d]"
                  : "text-[#564f46] hover:-translate-y-0.5 hover:text-[#24211d]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* SHELF 1: Certifications */}
      {showCertificationsShelf && (
        <section aria-labelledby="shelf-certifications-title" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <TrophyStarDoodle className="h-7 w-7 shrink-0" color="#fce181" />
            <h3
              id="shelf-certifications-title"
              className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl"
            >
              certifications
            </h3>
            <span className="rounded-md border border-[#24211d] bg-[#fff2a6] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#24211d]">
              {sortedCerts.length}
            </span>
          </div>

          <div className="relative pt-2">
            <div
              className={
                isFewCerts
                  ? "flex flex-wrap items-stretch justify-center gap-6"
                  : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {sortedCerts.map((cert, idx) => {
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
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className="relative flex h-full flex-col justify-between dot-grid-paper sketch-border sketch-shadow p-5 pt-7"
                    >
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <WashiTape
                          color={tapeColor}
                          rotate={idx % 2 === 0 ? -3 : 3}
                          className="h-5 w-20"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <TrophyStarDoodle
                            className="h-8 w-8 shrink-0"
                            color={cert.badgeColor || "#fce181"}
                          />
                          <span className="rotate-2 rounded-sm border-2 border-dashed border-[#c84b31] bg-[#fff2a6]/75 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#c84b31]">
                            {cert.year}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-[#24211d]">
                            {cert.name}
                          </h4>
                          <p className="mt-1 font-[family-name:var(--font-heading)] text-xl font-bold text-[#2d5a88]">
                            by {cert.issuer}
                          </p>
                        </div>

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

                        {hasLocalThumb && cert.image && (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewItem({
                                title: cert.name,
                                subtitle: `Issued by ${cert.issuer} · ${cert.year}`,
                                image: cert.image!,
                              })
                            }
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

              {isFewCerts && (
                <div className="flex w-full max-w-xs flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#7b7267] bg-[#f6ecd7]/55 p-6 text-center">
                  <Float amplitude={3} duration={4.8} rotate={2}>
                    <StarDoodle className="h-8 w-8 opacity-75" color="#fce181" />
                  </Float>
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#564f46]">
                    more coming soon
                  </p>
                </div>
              )}
            </div>

            <TrophyShelfPlankSvg />
          </div>
        </section>
      )}

      {/* SHELF 2: Achievements (automatically hidden when items array is empty) */}
      {showAchievementsShelf && (
        <section aria-labelledby="shelf-achievements-title" className="space-y-4 pt-2">
          <div className="flex items-center gap-2.5">
            <Float amplitude={3.5} duration={4.8} rotate={2}>
              <MedalDoodle className="h-7 w-7 shrink-0" color="#f4d35e" />
            </Float>
            <h3
              id="shelf-achievements-title"
              className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] sm:text-4xl"
            >
              {achievementsHeading}
            </h3>
            <span className="rounded-md border border-[#24211d] bg-[#ffd9c2] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#24211d]">
              {sortedAchievements.length}
            </span>
          </div>

          <div className="relative pt-2">
            <div
              className={
                sortedAchievements.length <= 2
                  ? "flex flex-wrap items-stretch justify-center gap-6"
                  : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {sortedAchievements.map((ach, idx) => (
                <AchievementStickerCard
                  key={ach.id}
                  item={ach}
                  index={idx}
                  centeredWidth={sortedAchievements.length <= 2}
                  hasImage={
                    Boolean(ach.image) &&
                    Boolean(availableAchievementImages[ach.id])
                  }
                  onPreview={() =>
                    ach.image &&
                    setPreviewItem({
                      title: ach.title,
                      subtitle: `${ach.description} · ${ach.year}`,
                      image: ach.image,
                    })
                  }
                />
              ))}
            </div>

            <TrophyShelfPlankSvg />
          </div>
        </section>
      )}

      {/* Modal for enlarging optional local certificate / proof images */}
      <ShelfImageModal item={previewItem} onClose={handleCloseModal} />
    </SectionWrapper>
  );
}

/**
 * Gold-star / medal sticker card for a single Achievement entry.
 */
function AchievementStickerCard({
  item,
  index,
  centeredWidth,
  hasImage,
  onPreview,
}: {
  item: AchievementItem;
  index: number;
  centeredWidth: boolean;
  hasImage: boolean;
  onPreview: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const tilt = prefersReducedMotion ? 0 : CARD_TILTS[(index + 1) % CARD_TILTS.length];
  const tapeColor = TAPE_COLORS[(index + 2) % TAPE_COLORS.length];
  const typeMeta = ACHIEVEMENT_TYPE_META[item.type] ?? ACHIEVEMENT_TYPE_META.other;
  const hasProof = Boolean(
    item.proofUrl && /^https?:\/\//i.test(item.proofUrl.trim())
  );
  const hasGithub = Boolean(
    item.githubUrl && /^https?:\/\//i.test(item.githubUrl.trim())
  );
  const validLinks = (item.links ?? []).filter((link) =>
    /^https?:\/\//i.test(link.url.trim())
  );

  return (
    <Float
      amplitude={3.5}
      duration={5.1 + (index % 3) * 0.5}
      rotate={0.6}
      className={centeredWidth ? "w-full max-w-sm" : "h-full"}
    >
      <motion.article
        aria-label={`${item.title} (${typeMeta.label}, ${item.year})`}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, rotate: tilt }}
        whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: 0 }}
        transition={{ duration: 0.22, delay: index * 0.04 }}
        className="relative flex h-full flex-col justify-between rounded-2xl border-2 border-[#24211d] bg-[#fff9e2] p-5 pt-7 shadow-[4px_5px_0px_#24211d]"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <WashiTape
            color={tapeColor}
            rotate={index % 2 === 0 ? 3 : -3}
            className="h-5 w-20"
          />
        </div>

        <div className="space-y-3">
          {/* Type badge icon + year stamp */}
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ backgroundColor: typeMeta.bg }}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#24211d] px-2.5 py-0.5 text-xs font-bold text-[#24211d]"
            >
              <AchievementTypeIcon type={item.type} />
              <span>{typeMeta.label}</span>
            </span>
            <span className="-rotate-2 rounded-sm border-2 border-dashed border-[#c84b31] bg-[#fdf8ee] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#c84b31]">
              {item.year}
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <MedalDoodle className="mt-1 h-7 w-7 shrink-0" color="#f4d35e" />
            <div>
              <h4 className="font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-[#24211d]">
                {item.title}
              </h4>
              <p className="mt-1 text-base leading-relaxed text-[#564f46]">
                {item.description}
              </p>
            </div>
          </div>

          {hasImage && item.image && (
            <button
              type="button"
              onClick={onPreview}
              aria-label={`Preview ${item.title} proof image`}
              className="group block w-full cursor-pointer overflow-hidden rounded-lg border-2 border-[#24211d] bg-[#fdf8ee] p-1.5 shadow-[2px_2px_0px_#24211d]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-[#24211d] bg-white">
                <Image
                  src={item.image}
                  alt={`${item.title} achievement proof`}
                  width={360}
                  height={270}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="mt-1 block text-center text-xs font-medium text-[#564f46] group-hover:text-[#c84b31]">
                click to enlarge ↗
              </span>
            </button>
          )}
        </div>

        {(hasProof || hasGithub || validLinks.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[#7b7267]/40 pt-3">
            {hasProof && (
              <a
                href={item.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`See proof for ${item.title} (opens in new tab)`}
                className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-1.5 bg-[#f4d35e] px-3.5 py-1 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181]"
              >
                <span>see proof</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {hasGithub && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View GitHub repo for ${item.title} (opens in new tab)`}
                className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-1.5 bg-[#fdf8ee] px-3.5 py-1 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#e8e2f6]"
              >
                <span>github</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {validLinks.map((link, lIdx) => (
              <a
                key={`${item.id}-link-${link.label}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} profile for ${item.title} (opens in new tab)`}
                className={`sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 ${
                  lIdx % 2 === 0
                    ? "bg-[#f4d35e] hover:bg-[#fce181]"
                    : "bg-[#a8dadc] hover:bg-[#b8e0d2]"
                }`}
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </motion.article>
    </Float>
  );
}

/**
 * Small original hand-drawn SVG icon per achievement type.
 */
function AchievementTypeIcon({ type }: { type: AchievementType }) {
  switch (type) {
    case "hackathon":
      // Lightning spark
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M11 2 L4 11 H10 L9 18 L16 9 H10 Z" fill="#f4d35e" stroke="#24211d" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "contest":
      // Podium / cup
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M5 4 H15 V9 C15 12 12.8 14 10 14 C7.2 14 5 12 5 9 Z M10 14 V17 M7 17 H13" stroke="#24211d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "coding-profile":
      // Terminal `>_`
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M4 6 L8.5 10 L4 14 M10 14 H16" stroke="#24211d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "academic":
      // Mini book
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M3 5 C6 4 9 5 10 6 C11 5 14 4 17 5 V15 C14 14 11 15 10 16 C9 15 6 14 3 15 Z" stroke="#24211d" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "leadership":
      // Flag
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <path d="M5 17 V3 L15 6.5 L5 10" stroke="#24211d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
          <circle cx="10" cy="10" r="6" fill="#f4d35e" stroke="#24211d" strokeWidth="1.6" />
        </svg>
      );
  }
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
      <path
        d="M24 8 C260 5 540 5 776 8 L782 22 C540 25 260 25 18 22 Z"
        fill="#d9b382"
        stroke="#24211d"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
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
 * Keyboard-accessible modal for viewing a local certificate or achievement image.
 * Portals to document.body at z-[100], traps Tab focus, and closes on Esc.
 */
function ShelfImageModal({
  item,
  onClose,
}: {
  item: PreviewItem | null;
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
      {item && (
        <motion.div
          key="shelf-preview-modal-backdrop"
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
            aria-labelledby="shelf-preview-modal-title"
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
                  id="shelf-preview-modal-title"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]"
                >
                  {item.title}
                </h3>
                <p className="text-base text-[#564f46]">{item.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="sketch-border-soft sketch-shadow-sm shrink-0 cursor-pointer bg-[#ffd9c2] px-3 py-1 text-base font-bold text-[#24211d]"
              >
                ✕ close
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border-2 border-[#24211d] bg-[#fdf8ee]">
              <Image
                src={item.image}
                alt={item.title}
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
