"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { SectionId } from "@/types/portfolio";
import { isSoundEnabled, playPageTurnSound } from "@/lib/sound";
import { pageTurnConfig } from "@/config/pageTurn.config";
import { IntroLoader } from "./IntroLoader";
import { NotebookTabs } from "./NotebookTabs";
import { SoundToggle } from "./SoundToggle";
import { CalmModeToggle } from "@/components/motion/CalmModeToggle";
import {
  SketchMotionProvider,
  useSketchMotion,
} from "@/components/motion/MotionContext";
import {
  PageCornerDoodles,
  SpiralCoil,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { StickyNote } from "@/components/sketchbook/StickyNote";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";

const FloatingDoodles = dynamic(
  () =>
    import("@/components/motion/FloatingDoodles").then(
      (m) => m.FloatingDoodles
    ),
  { ssr: false }
);

const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const TrainingSection = dynamic(() =>
  import("@/components/sections/TrainingSection").then((m) => m.TrainingSection)
);
const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ResumeSection = dynamic(() =>
  import("@/components/sections/ResumeSection").then((m) => m.ResumeSection)
);
const CertificationsSection = dynamic(() =>
  import("@/components/sections/CertificationsSection").then(
    (m) => m.CertificationsSection
  )
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

const RobotMascot = dynamic(
  () => import("@/components/mascot/RobotMascot").then((m) => m.RobotMascot),
  { ssr: false }
);
const BuildNoteModal = dynamic(
  () =>
    import("@/components/sketchbook/BuildNoteModal").then(
      (m) => m.BuildNoteModal
    ),
  { ssr: false }
);

const SPIRAL_RINGS = Array.from({ length: 10 }, (_, i) => i);

const PAGE_FACE_TURNING_CLASS =
  "relative h-full w-full overflow-hidden rounded-b-2xl rounded-tr-2xl notebook-paper px-6 pb-6 pt-[var(--page-top-space)] sm:px-10 sm:pb-10 md:rounded-2xl md:pl-20 md:pr-12";
const PAGE_FACE_RESTING_CLASS =
  "relative min-h-[460px] px-6 pb-6 pt-[var(--page-top-space)] sm:px-10 sm:pb-10 md:pl-20 md:pr-12";

interface NotebookShellProps {
  hasProfileImage?: boolean;
  profileImageSrc?: string;
  availableProjectMedia?: Record<string, boolean>;
  availableTrainingImages?: Record<string, boolean>;
  availableCertImages?: Record<string, boolean>;
  availableAchievementImages?: Record<string, boolean>;
}

/**
 * Main interactive notebook shell:
 * - Wraps the app in Framer Motion's reduced-motion config + SketchMotionProvider
 * - Delegates UI & 3D page-turn rendering to NotebookShellInner so it can read calmMode/isMobile
 */
export function NotebookShell(props: NotebookShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <SketchMotionProvider>
        <NotebookShellInner {...props} />
      </SketchMotionProvider>
    </MotionConfig>
  );
}

function NotebookShellInner({
  hasProfileImage = false,
  profileImageSrc,
  availableProjectMedia = {},
  availableTrainingImages = {},
  availableCertImages = {},
  availableAchievementImages = {},
}: NotebookShellProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { calmMode, isMobile } = useSketchMotion();

  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [prevSection, setPrevSection] = useState<SectionId | null>(null);
  // 1 = forward (new tab is to the right), -1 = backward (new tab is to the left)
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTurning, setIsTurning] = useState(false);
  const [isMultiTabJump, setIsMultiTabJump] = useState(false);
  const [turnId, setTurnId] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);
  const [pendingProjectId, setPendingProjectId] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [isBuildNoteOpen, setIsBuildNoteOpen] = useState(false);
  const [hasOpenedBuildNote, setHasOpenedBuildNote] = useState(false);

  // Synchronous guards prevent rapid double-clicks from queuing overlapping turns
  const isTurningRef = useRef(false);
  const turnIdRef = useRef(0);
  const shouldFocusHeadingRef = useRef(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const buildNoteTriggerRef = useRef<HTMLButtonElement | null>(null);

  const useSimpleFade = prefersReducedMotion || calmMode;
  const speed = pageTurnConfig.speed > 0 ? pageTurnConfig.speed : 1;
  const baseDuration = isMobile
    ? isMultiTabJump
      ? pageTurnConfig.durationMultiTabMobile
      : pageTurnConfig.durationMobile
    : isMultiTabJump
      ? pageTurnConfig.durationMultiTab
      : pageTurnConfig.duration;
  const turnDuration = useSimpleFade
    ? pageTurnConfig.reducedMotionDuration
    : Number((baseDuration / speed).toFixed(3));
  const turnAngle = isMobile ? pageTurnConfig.angleMobile : pageTurnConfig.angle;
  const angleScale = turnAngle / pageTurnConfig.angle;
  const liftAngle = Math.round(pageTurnConfig.liftAngle * angleScale);
  const sweepEndAngle = Math.round(pageTurnConfig.sweepEndAngle * angleScale);
  const liftZ = pageTurnConfig.liftZ;
  const curlSkew = pageTurnConfig.curlSkewDeg;
  const phaseTimes = [...pageTurnConfig.phaseTimes];
  const turnEase = [...pageTurnConfig.easing] as [
    number,
    number,
    number,
    number,
  ];

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  /**
   * Completes the active turn once, re-enables tab clicks, and moves keyboard/SR
   * focus to the new page's heading when the turn was user-initiated.
   */
  const finishTurn = useCallback((completedTurnId: number) => {
    if (!isTurningRef.current || completedTurnId !== turnIdRef.current) return;

    isTurningRef.current = false;
    setIsTurning(false);
    setPrevSection(null);

    if (shouldFocusHeadingRef.current) {
      shouldFocusHeadingRef.current = false;
      requestAnimationFrame(() => {
        const heading = panelRef.current?.querySelector<HTMLElement>("h1, h2");
        if (heading) {
          if (!heading.hasAttribute("tabindex")) {
            heading.setAttribute("tabindex", "-1");
          }
          heading.focus({ preventScroll: true });
        }
      });
    }
  }, []);

  // Safety fallback timer so tabs can never stay locked if animation completion is interrupted
  useEffect(() => {
    if (!isTurning) return;
    const activeId = turnIdRef.current;
    const timer = window.setTimeout(
      () => finishTurn(activeId),
      Math.round(turnDuration * 1000) + 120
    );
    return () => window.clearTimeout(timer);
  }, [isTurning, turnDuration, finishTurn]);

  const handleSelectSection = useCallback(
    (nextId: SectionId) => {
      // Ignore clicks on the current tab or while a page turn is already in progress
      if (isTurningRef.current || nextId === activeSection) return;

      const currentIdx = portfolioContent.navigation.findIndex(
        (t) => t.id === activeSection
      );
      const nextIdx = portfolioContent.navigation.findIndex(
        (t) => t.id === nextId
      );

      /*
       * DIRECTION LOGIC (for interviews):
       * - Compare the target tab index against the current tab index in the ordered nav array.
       * - Moving right (nextIdx > currentIdx) means flipping forward (direction = 1):
       *   the current page lifts off from 0deg to -110deg around the left spine, revealing
       *   the next page underneath.
       * - Moving left (nextIdx < currentIdx) means flipping backward (direction = -1):
       *   the target page flips back from the left (-110deg to 0deg) over the current page.
       * - Jumping multiple tabs (e.g. Home -> Skills) still performs a single clean turn
       *   because we only compare indices rather than stepping page by page.
       */
      const nextDirection: 1 | -1 = nextIdx >= currentIdx ? 1 : -1;
      const tabDistance = Math.abs(nextIdx - currentIdx);

      turnIdRef.current += 1;
      isTurningRef.current = true;
      shouldFocusHeadingRef.current = true;

      setDirection(nextDirection);
      setIsMultiTabJump(tabDistance > 1);
      setPrevSection(activeSection);
      setActiveSection(nextId);
      setTurnId(turnIdRef.current);
      setIsTurning(true);

      const nextMeta = portfolioContent.navigation[nextIdx];
      const nextPageNum = nextIdx >= 0 ? nextIdx + 1 : 1;
      setLiveAnnouncement(
        `Page ${nextPageNum} of ${portfolioContent.navigation.length}: ${
          nextMeta?.label ?? nextId
        }`
      );

      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${nextId}`);
      }

      if (isSoundEnabled()) {
        playPageTurnSound();
      }
    },
    [activeSection]
  );

  // Sync URL hash (e.g. #training, #projects) on initial load without triggering a turn
  useEffect(() => {
    const validIds = new Set(portfolioContent.navigation.map((t) => t.id));
    const applyHash = () => {
      if (isTurningRef.current) return;
      const rawHash = window.location.hash.replace(/^#/, "") as SectionId;
      if (validIds.has(rawHash)) {
        setActiveSection(rawHash);
      }
    };

    const rafId = requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  const handleOpenProjectFromSection = useCallback(
    (projectId: string) => {
      setPendingProjectId(projectId);
      handleSelectSection("projects");
    },
    [handleSelectSection]
  );

  const clearPendingProject = useCallback(() => {
    setPendingProjectId(null);
  }, []);

  const renderSection = useCallback(
    (sectionId: SectionId) => {
      if (sectionId === "home") {
        return (
          <HomeSection
            onNavigate={handleSelectSection}
            hasProfileImage={hasProfileImage}
            profileImageSrc={profileImageSrc}
          />
        );
      }
      if (sectionId === "about") return <AboutSection />;
      if (sectionId === "projects") {
        return (
          <ProjectsSection
            initialProjectId={pendingProjectId}
            onClearInitialProject={clearPendingProject}
            availableMediaMap={availableProjectMedia}
          />
        );
      }
      if (sectionId === "training") {
        return (
          <TrainingSection
            availableImages={availableTrainingImages}
            onOpenProject={handleOpenProjectFromSection}
          />
        );
      }
      if (sectionId === "skills") {
        return <SkillsSection onOpenProject={handleOpenProjectFromSection} />;
      }
      if (sectionId === "certifications") {
        return (
          <CertificationsSection
            availableImages={availableCertImages}
            availableAchievementImages={availableAchievementImages}
            onNavigateTraining={() => handleSelectSection("training")}
          />
        );
      }
      if (sectionId === "resume") return <ResumeSection />;
      return <ContactSection />;
    },
    [
      handleSelectSection,
      hasProfileImage,
      profileImageSrc,
      availableProjectMedia,
      pendingProjectId,
      clearPendingProject,
      availableTrainingImages,
      handleOpenProjectFromSection,
      availableCertImages,
      availableAchievementImages,
    ]
  );

  const activeTabIndex = portfolioContent.navigation.findIndex(
    (t) => t.id === activeSection
  );
  const activeTabMeta = portfolioContent.navigation[activeTabIndex];
  const pageNumber = activeTabIndex >= 0 ? activeTabIndex + 1 : 1;
  const totalPages = portfolioContent.navigation.length;

  const isForward = direction === 1;
  const is3DTurning = isTurning && !useSimpleFade;
  // Primary slot animates on backward 3D turns (flips back on top) and in simple-fade mode.
  const isPrimaryAnimating = isTurning && (!isForward || useSimpleFade);
  const isPrimary3DTurning = is3DTurning && !isForward;
  // Secondary slot animates on forward 3D turns (flips away on top) and fades out in simple-fade mode.
  const isSecondary3DTurning = is3DTurning && isForward;
  const isSecondaryFading = isTurning && useSimpleFade;

  return (
    <>
      {!loaderDone && <IntroLoader onComplete={handleLoaderComplete} />}

      {/* Screen-reader announcement for page changes */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Per-section drifting background doodles (mounted after splash for snappy TBT) */}
      {loaderDone && (
        <AnimatePresence mode="wait">
          <FloatingDoodles key={activeSection} section={activeSection} />
        </AnimatePresence>
      )}

      <div className="relative z-10 min-h-screen px-3 pb-28 pt-5 sm:px-6 sm:pt-8 md:pt-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col">
          {/* Top utility strip above the notebook */}
          <header className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2 md:pl-40">
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base text-[#564f46]">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#24211d] bg-[#fdf8ee] px-3 py-0.5 font-medium text-[#24211d] sketch-shadow-sm">
                <StarDoodle className="h-4 w-4" color="#f4d35e" />
                {portfolioContent.profile.targetRole}
              </span>
              <span className="hidden sm:inline">·</span>
              <span>{portfolioContent.profile.college}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/recruiter"
                aria-label="Open plain one-page recruiter view"
                className="inline-flex cursor-pointer items-center gap-1.5 bg-[#fdf8ee] px-3 py-1.5 text-sm font-medium text-[#24211d] transition-colors hover:bg-[#f4d35e]/55 active:translate-y-0.5 sketch-border-soft"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    d="M7 3.5 H14.5 L18.5 7.5 V20.5 H7 Z"
                    stroke="#24211d"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14.5 3.5 V7.5 H18.5 M9.5 12 H16 M9.5 15.5 H14"
                    stroke="#2d5a88"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>recruiter view</span>
              </Link>
              <CalmModeToggle />
              <SoundToggle />
            </div>
          </header>

          {/* Left-side notebook divider tabs + spiral-bound notebook sheet */}
          <div className="flex flex-col md:flex-row md:items-start">
            <NotebookTabs
              tabs={portfolioContent.navigation}
              activeTab={activeSection}
              onSelect={handleSelectSection}
              isTurning={isTurning}
            />

            {/*
             * Spiral-bound notebook sheet (<main> landmark).
             * - overflow-visible during 3D turns lets the page swing past -90deg without clipping;
             *   overflow-hidden when resting keeps corners crisp and leaves the document scrollable.
             * - Spiral rings (z-40) and margin line (z-30) stay fixed while only page content turns.
             */}
            <main
              className={`relative min-h-[560px] flex-1 rounded-b-2xl rounded-tr-2xl border-2 border-[#24211d] notebook-paper shadow-[6px_8px_0px_rgba(36,33,29,0.9)] md:rounded-2xl ${
                is3DTurning ? "z-30 overflow-visible" : "z-10 overflow-hidden"
              }`}
            >
              {/* Left spiral rings (fixed on md+ screens above the turning spine) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-2 top-6 z-40 hidden w-7 flex-col justify-between md:flex"
              >
                {SPIRAL_RINGS.map((ring) => (
                  <SpiralCoil key={ring} className="h-7 w-7" />
                ))}
              </div>

              {/* Classic red notebook margin line (fixed on md+ screens) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-12 top-0 z-30 hidden w-[2px] bg-[var(--paper-margin)] md:block"
              />

              <PageCornerDoodles />

              {/*
               * 3D PERSPECTIVE STAGE (for interviews):
               * - `perspective: 1800px` on the parent gives child `rotateY` transforms real foreshortening
               *   without extreme wide-angle distortion.
               * - Only `transform` and `opacity` are animated (GPU-composited, zero layout shift).
               */}
              <div
                ref={panelRef}
                id={`panel-${activeSection}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeSection}`}
                style={{
                  perspective: useSimpleFade
                    ? undefined
                    : `${pageTurnConfig.perspective}px`,
                }}
                className="relative z-10 min-h-[560px]"
              >
                {/*
                 * PRIMARY SLOT: Always renders `activeSection` with a stable key so the active
                 * page never unmounts/remounts when a turn finishes (no first-load or post-turn flicker).
                 *
                 * 3-PHASE KEYFRAMES (backward turn: -110deg -> 0deg):
                 * - Phase 1 Lift   (0 -> 20%):  page lifts off left stack (-110deg -> -90deg), fades in
                 * - Phase 2 Sweep  (20 -> 75%): brisk swing across middle (-90deg -> -15deg), slight curl
                 * - Phase 3 Settle (75 -> 100%): soft landing (-15deg -> 0deg) as translateZ & curl return to 0
                 */}
                <motion.section
                  key={activeSection}
                  style={{
                    transformStyle: is3DTurning ? "preserve-3d" : undefined,
                    transformOrigin: "left center",
                    willChange: isPrimary3DTurning ? "transform" : "auto",
                  }}
                  initial={
                    !isPrimaryAnimating
                      ? false
                      : useSimpleFade
                        ? { opacity: 0 }
                        : { rotateY: turnAngle, z: 0, skewY: 0, opacity: 0 }
                  }
                  animate={
                    !isPrimaryAnimating
                      ? { rotateY: 0, z: 0, skewY: 0, opacity: 1 }
                      : useSimpleFade
                        ? { opacity: 1 }
                        : {
                            rotateY: [turnAngle, sweepEndAngle, liftAngle, 0],
                            z: [0, Math.round(liftZ * 0.7), liftZ, 0],
                            skewY: [0, curlSkew, 0.5, 0],
                            opacity: [0, 1, 1, 1],
                          }
                  }
                  transition={
                    !isPrimaryAnimating
                      ? { duration: 0 }
                      : useSimpleFade
                        ? { duration: turnDuration, ease: "easeInOut" }
                        : {
                            duration: turnDuration,
                            ease: turnEase,
                            times: phaseTimes,
                          }
                  }
                  onAnimationComplete={() => {
                    if (isPrimaryAnimating) finishTurn(turnId);
                  }}
                  className={
                    isPrimary3DTurning
                      ? "pointer-events-none absolute inset-0 z-20"
                      : "relative z-10 min-h-[560px]"
                  }
                >
                  {/* FRONT FACE: hidden once rotated past 90deg via backface-visibility: hidden */}
                  <div
                    style={
                      isPrimary3DTurning
                        ? {
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                          }
                        : undefined
                    }
                    className={
                      isPrimary3DTurning
                        ? PAGE_FACE_TURNING_CLASS
                        : PAGE_FACE_RESTING_CLASS
                    }
                  >
                    {renderSection(activeSection)}

                    {isPrimary3DTurning && (
                      <TurningPageShadow
                        direction="backward"
                        duration={turnDuration}
                        ease={turnEase}
                        times={phaseTimes}
                      />
                    )}

                    {/* Gradual brighten overlay on the underneath page during a forward turn */}
                    {is3DTurning && isForward && (
                      <UnderneathPageShadow
                        direction="forward"
                        duration={turnDuration}
                        ease={turnEase}
                        times={phaseTimes}
                      />
                    )}
                  </div>

                  {/* BACK FACE: plain cream ruled paper revealed past -90deg */}
                  {isPrimary3DTurning && <TurningPageBackFace />}
                </motion.section>

                {/*
                 * SECONDARY SLOT: Mounted only while a turn is active for `prevSection`.
                 * - Forward 3D turn: 3-phase turn on top from 0deg -> -110deg around the left spine:
                 *   1) Lift (0-20%): 0deg -> -15deg, edge lifts slightly (+translateZ)
                 *   2) Sweep (20-75%): -15deg -> -90deg with peak shadow & gentle skewY paper curl
                 *   3) Settle (75-100%): -90deg -> -110deg, lands & fades out softly
                 * - Backward 3D turn: stays flat underneath while `activeSection` flips back on top.
                 * - Simple fade mode: fades out on top while `activeSection` fades in underneath.
                 */}
                {isTurning && prevSection && (
                  <motion.div
                    key={`outgoing-${turnId}-${prevSection}`}
                    aria-hidden="true"
                    style={{
                      transformStyle: is3DTurning ? "preserve-3d" : undefined,
                      transformOrigin: "left center",
                      willChange: isSecondary3DTurning ? "transform" : "auto",
                    }}
                    initial={
                      isSecondaryFading
                        ? { opacity: 1 }
                        : { rotateY: 0, z: 0, skewY: 0, opacity: 1 }
                    }
                    animate={
                      isSecondaryFading
                        ? { opacity: 0 }
                        : isSecondary3DTurning
                          ? {
                              rotateY: [0, liftAngle, sweepEndAngle, turnAngle],
                              z: [0, liftZ, Math.round(liftZ * 0.7), 0],
                              skewY: [0, -0.5, -curlSkew, 0],
                              opacity: [1, 1, 1, 0],
                            }
                          : { rotateY: 0, z: 0, skewY: 0, opacity: 1 }
                    }
                    transition={
                      isSecondaryFading
                        ? { duration: turnDuration, ease: "easeInOut" }
                        : isSecondary3DTurning
                          ? {
                              duration: turnDuration,
                              ease: turnEase,
                              times: phaseTimes,
                            }
                          : { duration: 0 }
                    }
                    onAnimationComplete={() => {
                      if (isSecondary3DTurning) finishTurn(turnId);
                    }}
                    className={
                      isSecondary3DTurning || isSecondaryFading
                        ? "pointer-events-none absolute inset-0 z-20"
                        : "pointer-events-none relative z-10 min-h-[560px]"
                    }
                  >
                    {/* FRONT FACE of outgoing page */}
                    <div
                      style={
                        isSecondary3DTurning
                          ? {
                              backfaceVisibility: "hidden",
                              WebkitBackfaceVisibility: "hidden",
                            }
                          : undefined
                      }
                      className={
                        isSecondary3DTurning || isSecondaryFading
                          ? PAGE_FACE_TURNING_CLASS
                          : PAGE_FACE_RESTING_CLASS
                      }
                    >
                      {renderSection(prevSection)}

                      {isSecondary3DTurning && (
                        <TurningPageShadow
                          direction="forward"
                          duration={turnDuration}
                          ease={turnEase}
                          times={phaseTimes}
                        />
                      )}

                      {/* Gradual cast shadow fading in on the underneath page during a backward turn */}
                      {is3DTurning && !isForward && (
                        <UnderneathPageShadow
                          direction="backward"
                          duration={turnDuration}
                          ease={turnEase}
                          times={phaseTimes}
                        />
                      )}
                    </div>

                    {/* BACK FACE of outgoing forward-turning page */}
                    {isSecondary3DTurning && <TurningPageBackFace />}
                  </motion.div>
                )}
              </div>
            </main>
          </div>

          <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 px-2 text-sm text-[#564f46] md:pl-40">
            <span>
              handcrafted notebook by{" "}
              <strong className="text-[#24211d]">
                {portfolioContent.profile.name}
              </strong>
            </span>

            {/* Small tilted sticky note opening "how this portfolio was built" */}
            <StickyNote
              color="yellow"
              rotate={-1.5}
              float={false}
              className="!p-0 transition-transform hover:-translate-y-0.5"
            >
              <button
                ref={buildNoteTriggerRef}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setHasOpenedBuildNote(true);
                  setIsBuildNoteOpen(true);
                }}
                className="block cursor-pointer px-3.5 pb-1.5 pt-3.5 font-[family-name:var(--font-heading)] text-lg font-bold leading-none text-[#24211d]"
              >
                {portfolioContent.buildNote.triggerLabel}
              </button>
            </StickyNote>

            <span className="rounded-md border border-dashed border-[#7b7267] bg-[#fdf8ee]/80 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d]">
              pg. {pageNumber} of {totalPages} · {activeTabMeta?.label ?? activeSection}
            </span>
          </footer>
        </div>
      </div>

      {hasOpenedBuildNote && (
        <BuildNoteModal
          isOpen={isBuildNoteOpen}
          onClose={() => setIsBuildNoteOpen(false)}
          returnFocusRef={buildNoteTriggerRef}
        />
      )}

      {loaderDone && <RobotMascot />}
    </>
  );
}

/**
 * Soft gradient shadow that sweeps across the turning page, peaking mid-sweep
 * (20% -> 75%) and fading smoothly as the page settles.
 */
function TurningPageShadow({
  direction,
  duration,
  ease,
  times,
}: {
  direction: "forward" | "backward";
  duration: number;
  ease: [number, number, number, number];
  times: number[];
}) {
  const isForward = direction === "forward";
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: isForward ? 0 : 0.12, x: isForward ? "25%" : "-16%" }}
      animate={
        isForward
          ? { opacity: [0, 0.2, 0.5, 0.12], x: ["25%", "14%", "-6%", "-16%"] }
          : { opacity: [0.12, 0.5, 0.22, 0], x: ["-16%", "-4%", "14%", "25%"] }
      }
      transition={{ duration, ease, times }}
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "linear-gradient(90deg, rgba(36,33,29,0.26) 0%, rgba(36,33,29,0.12) 42%, rgba(255,250,238,0.08) 72%, rgba(36,33,29,0) 100%)",
      }}
    />
  );
}

/**
 * Cast shadow + warm paper veil on the stationary page underneath so it
 * gradually brightens (forward) or dims (backward) as the turning page passes over.
 */
function UnderneathPageShadow({
  direction,
  duration,
  ease,
  times,
}: {
  direction: "forward" | "backward";
  duration: number;
  ease: [number, number, number, number];
  times: number[];
}) {
  const isForward = direction === "forward";
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: isForward ? 1 : 0 }}
      animate={
        isForward
          ? { opacity: [1, 0.82, 0.28, 0] }
          : { opacity: [0, 0.15, 0.65, 0.85] }
      }
      transition={{ duration, ease, times }}
      className="pointer-events-none absolute inset-0 z-10 rounded-b-2xl rounded-tr-2xl md:rounded-2xl"
      style={{
        background:
          "linear-gradient(90deg, rgba(36,33,29,0.34) 0%, rgba(36,33,29,0.18) 45%, rgba(233,223,201,0.26) 100%)",
      }}
    />
  );
}

/**
 * Plain cream ruled-paper back face pre-rotated 180deg inside the 3D sheet so
 * it appears cleanly once the page rotates past -90deg.
 */
function TurningPageBackFace() {
  return (
    <div
      aria-hidden="true"
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: "rotateY(180deg)",
      }}
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl rounded-tr-2xl notebook-paper md:rounded-2xl"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(270deg, rgba(36,33,29,0.20) 0%, rgba(36,33,29,0.07) 35%, rgba(255,250,238,0.12) 75%, rgba(36,33,29,0.04) 100%)",
        }}
      />
    </div>
  );
}
