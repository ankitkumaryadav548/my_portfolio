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
      }, 150);
      return () => window.clearTimeout(id);
    }

    const durationMs = 1550;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / durationMs);
      // Ease-out cubic for tactile counter slowdown near 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(eased);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 280);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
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
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#e9dfc9]/95 p-4 backdrop-blur-xs"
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
                className="text-sm text-[#564f46] underline decoration-dashed underline-offset-4 hover:text-[#c84b31] cursor-pointer"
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
                const percent = Math.round(progress * 100);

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
                        className="h-full transition-[width] duration-75"
                        style={{
                          width: `${percent}%`,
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
