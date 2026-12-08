"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import type { SectionId } from "@/types/portfolio";
import { playPageTurnSound } from "@/lib/sound";
import { IntroLoader } from "./IntroLoader";
import { NotebookTabs } from "./NotebookTabs";
import { SoundToggle } from "./SoundToggle";
import { CalmModeToggle } from "@/components/motion/CalmModeToggle";
import { SketchMotionProvider } from "@/components/motion/MotionContext";
import {
  PageCornerDoodles,
  SpiralCoil,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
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

const SPIRAL_RINGS = Array.from({ length: 10 }, (_, i) => i);

interface NotebookShellProps {
  hasProfileImage?: boolean;
  profileImageSrc?: string;
  availableTrainingImages?: Record<string, boolean>;
  availableCertImages?: Record<string, boolean>;
  availableAchievementImages?: Record<string, boolean>;
}

/**
 * Main interactive notebook shell:
 * - Intro loader splash
 * - Header metadata badge + calm/music toggles
 * - Left-side notebook bookmark tabs with URL hash sync
 * - Spiral-bound ruled paper page with paper-slide transition between sections
 */
export function NotebookShell({
  hasProfileImage = false,
  profileImageSrc,
  availableTrainingImages = {},
  availableCertImages = {},
  availableAchievementImages = {},
}: NotebookShellProps) {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [direction, setDirection] = useState<number>(1);
  const [loaderDone, setLoaderDone] = useState(false);
  const [pendingProjectId, setPendingProjectId] = useState<string | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleSelectSection = useCallback(
    (nextId: SectionId) => {
      if (nextId === activeSection) return;
      const currentIdx = portfolioContent.navigation.findIndex(
        (t) => t.id === activeSection
      );
      const nextIdx = portfolioContent.navigation.findIndex(
        (t) => t.id === nextId
      );
      setDirection(nextIdx >= currentIdx ? 1 : -1);
      setActiveSection(nextId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${nextId}`);
      }
      playPageTurnSound();
    },
    [activeSection]
  );

  // Sync URL hash (e.g. #training, #projects) on load and browser hashchange
  useEffect(() => {
    const validIds = new Set(portfolioContent.navigation.map((t) => t.id));
    const applyHash = () => {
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

  const activeTabIndex = portfolioContent.navigation.findIndex(
    (t) => t.id === activeSection
  );
  const activeTabMeta = portfolioContent.navigation[activeTabIndex];
  const pageNumber = activeTabIndex >= 0 ? activeTabIndex + 1 : 1;
  const totalPages = portfolioContent.navigation.length;

  return (
    <MotionConfig reducedMotion="user">
      <SketchMotionProvider>
        {!loaderDone && <IntroLoader onComplete={handleLoaderComplete} />}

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
            />

            {/* Spiral-bound notebook sheet (keeps <main> landmark intact) */}
            <main className="relative min-h-[560px] flex-1 overflow-hidden rounded-b-2xl rounded-tr-2xl border-2 border-[#24211d] notebook-paper shadow-[6px_8px_0px_rgba(36,33,29,0.9)] md:rounded-2xl">
            {/* Left spiral rings (visible on md+ screens) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-2 top-6 z-20 hidden w-7 flex-col justify-between md:flex"
            >
              {SPIRAL_RINGS.map((ring) => (
                <SpiralCoil key={ring} className="h-7 w-7" />
              ))}
            </div>

            {/* Classic red notebook margin line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-12 top-0 hidden w-[2px] bg-[var(--paper-margin)] md:block"
            />

            <PageCornerDoodles />

            {/* Smooth paper-slide transition between notebook tabs */}
            <div
              id={`panel-${activeSection}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeSection}`}
              className="relative z-10 p-6 sm:p-10 md:pl-20 md:pr-12"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.section
                  key={activeSection}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 28, rotate: direction * 0.4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: direction * -28, rotate: direction * -0.4 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="min-h-[460px]"
                >
                  {activeSection === "home" ? (
                    <HomeSection
                      onNavigate={handleSelectSection}
                      hasProfileImage={hasProfileImage}
                      profileImageSrc={profileImageSrc}
                    />
                  ) : activeSection === "about" ? (
                    <AboutSection />
                  ) : activeSection === "projects" ? (
                    <ProjectsSection
                      initialProjectId={pendingProjectId}
                      onClearInitialProject={clearPendingProject}
                    />
                  ) : activeSection === "training" ? (
                    <TrainingSection
                      availableImages={availableTrainingImages}
                      onOpenProject={handleOpenProjectFromSection}
                    />
                  ) : activeSection === "skills" ? (
                    <SkillsSection onOpenProject={handleOpenProjectFromSection} />
                  ) : activeSection === "certifications" ? (
                    <CertificationsSection
                      availableImages={availableCertImages}
                      availableAchievementImages={availableAchievementImages}
                      onNavigateTraining={() => handleSelectSection("training")}
                    />
                  ) : activeSection === "resume" ? (
                    <ResumeSection />
                  ) : (
                    <ContactSection />
                  )}
                </motion.section>
              </AnimatePresence>
            </div>
            </main>
          </div>

          <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2 text-sm text-[#564f46] md:pl-40">
            <span>
              handcrafted notebook by{" "}
              <strong className="text-[#24211d]">
                {portfolioContent.profile.name}
              </strong>
            </span>
            <span className="rounded-md border border-dashed border-[#7b7267] bg-[#fdf8ee]/80 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#24211d]">
              pg. {pageNumber} of {totalPages} · {activeTabMeta?.label ?? activeSection}
            </span>
          </footer>
        </div>
        </div>

        {loaderDone && <RobotMascot />}
      </SketchMotionProvider>
    </MotionConfig>
  );
}
