"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { StarDoodle } from "@/components/sketchbook/Doodles";

interface IntroLoaderProps {
  onComplete: () => void;
}

/**
 * Playful sketchbook splash loader with animated "bugs / features / coffee"
 * counters that smoothly fades into the main notebook.
 */
export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      const id = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 100);
      return () => window.clearTimeout(id);
    }

    // Step counters cleanly at ~65ms intervals (lightweight on mobile CPU)
    const durationMs = 780;
    const start = performance.now();
    const interval = window.setInterval(() => {
      const ratio = Math.min(1, (performance.now() - start) / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(eased);

      if (ratio >= 1) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    }, 65);

    return () => window.clearInterval(interval);
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#e9dfc9]/95 p-4"
        >
          <div className="relative w-full max-w-md notebook-paper sketch-border sketch-shadow p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StarDoodle className="h-6 w-6" color="#f4d35e" />
                <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#24211d]">
                  {portfolioContent.profile.name}&apos;s notebook
                </span>
              </div>
              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[32px] px-2 text-sm text-[#564f46] underline decoration-dashed underline-offset-4 hover:text-[#c84b31] cursor-pointer"
              >
                skip
              </button>
            </div>

            <p className="mb-5 text-base text-[#564f46]">
              {portfolioContent.loader.subtitle}
            </p>

            <div className="space-y-3.5">
              {portfolioContent.loader.counters.map((item) => {
                const current = Math.round(item.target * progress);

                return (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-baseline justify-between text-base">
                      <span className="text-[#24211d]">{item.label}</span>
                      <span
                        className="font-[family-name:var(--font-mono)] text-sm font-medium"
                        style={{ color: item.color }}
                      >
                        {current}
                        {item.unit ? ` ${item.unit}` : ""}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#24211d] bg-[#fdf8ee]">
                      <div
                        className="h-full origin-left transition-transform duration-75"
                        style={{
                          transform: `scaleX(${progress})`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
