"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { motionConfig } from "@/config/motion.config";
import { portfolioContent } from "@/data/content";
import type { SectionId } from "@/types/portfolio";
import { RenderDoodle } from "@/components/sketchbook/Doodles";
import { useSketchMotion } from "./MotionContext";

interface FloatingDoodlesProps {
  section: SectionId;
}

interface DoodleSlot {
  top: string;
  left?: string;
  right?: string;
  sizeClass: string;
  driftX: number;
  driftY: number;
  rotate: number;
  duration: number;
  delay: number;
  color: string;
  opacity: number;
}

/**
 * Curated perimeter positions around the outer margins of the viewport
 * so drifting background doodles never obstruct center reading text.
 */
const PERIMETER_SLOTS: DoodleSlot[] = [
  { top: "9%", left: "2.5%", sizeClass: "w-7 h-7", driftX: 8, driftY: 12, rotate: 12, duration: 7.2, delay: 0.1, color: "#f4d35e", opacity: 0.65 },
  { top: "14%", right: "3%", sizeClass: "w-8 h-8", driftX: -10, driftY: 10, rotate: -14, duration: 8.1, delay: 0.6, color: "#f5b995", opacity: 0.6 },
  { top: "30%", left: "1.8%", sizeClass: "w-9 h-6", driftX: 10, driftY: -9, rotate: 8, duration: 6.8, delay: 1.1, color: "#2d5a88", opacity: 0.5 },
  { top: "36%", right: "2%", sizeClass: "w-7 h-7", driftX: -8, driftY: 13, rotate: 16, duration: 7.9, delay: 0.3, color: "#b8e0d2", opacity: 0.65 },
  { top: "55%", left: "2.2%", sizeClass: "w-7 h-10", driftX: 7, driftY: 11, rotate: -10, duration: 8.5, delay: 1.5, color: "#c84b31", opacity: 0.55 },
  { top: "58%", right: "2.8%", sizeClass: "w-8 h-6", driftX: -9, driftY: -10, rotate: 11, duration: 7.4, delay: 0.9, color: "#d6cdea", opacity: 0.65 },
  { top: "74%", left: "3%", sizeClass: "w-8 h-8", driftX: 11, driftY: -8, rotate: 14, duration: 6.9, delay: 0.4, color: "#cdeac0", opacity: 0.6 },
  { top: "78%", right: "3.2%", sizeClass: "w-7 h-7", driftX: -11, driftY: 9, rotate: -15, duration: 8.3, delay: 1.2, color: "#f4d35e", opacity: 0.6 },
  { top: "4%", left: "14%", sizeClass: "w-6 h-6", driftX: 6, driftY: 8, rotate: 10, duration: 7.6, delay: 0.8, color: "#f7cad0", opacity: 0.55 },
  { top: "88%", right: "14%", sizeClass: "w-9 h-5", driftX: -7, driftY: -7, rotate: -8, duration: 9.0, delay: 1.7, color: "#2d5a88", opacity: 0.45 },
  { top: "86%", left: "15%", sizeClass: "w-6 h-6", driftX: 8, driftY: -9, rotate: 12, duration: 7.8, delay: 0.5, color: "#f5b995", opacity: 0.55 },
  { top: "6%", right: "15%", sizeClass: "w-7 h-7", driftX: -8, driftY: 9, rotate: -12, duration: 8.4, delay: 1.3, color: "#a8dadc", opacity: 0.55 },
];

/**
 * Fixed background doodle layer rendered behind the notebook sheet.
 * - Uses per-section doodle sets from content.ts
 * - Halves doodle count & drift amplitude on mobile (< 640px)
 * - Adds subtle mouse parallax on desktop (disabled on touch / calm mode / reduced motion)
 */
export function FloatingDoodles({ section }: FloatingDoodlesProps) {
  const { shouldFloat, isMobile, isTouchDevice, speedMultiplier } =
    useSketchMotion();

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const parallaxX = useSpring(rawMouseX, { stiffness: 60, damping: 18 });
  const parallaxY = useSpring(rawMouseY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const canParallax =
      shouldFloat && !isTouchDevice && motionConfig.parallaxMaxOffset > 0;

    if (!canParallax) {
      rawMouseX.set(0);
      rawMouseY.set(0);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawMouseX.set(nx * motionConfig.parallaxMaxOffset);
      rawMouseY.set(ny * motionConfig.parallaxMaxOffset);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldFloat, isTouchDevice, rawMouseX, rawMouseY]);

  const sectionKinds = portfolioContent.sectionDoodles[section];
  const baseCount = Math.min(motionConfig.doodleCount, PERIMETER_SLOTS.length);
  const visibleCount = isMobile
    ? Math.max(3, Math.floor(baseCount / 2))
    : baseCount;

  const activeSlots = PERIMETER_SLOTS.slice(0, visibleCount);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      style={{ x: parallaxX, y: parallaxY }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {activeSlots.map((slot, index) => {
        const kind = sectionKinds[index % sectionKinds.length];
        const ampScale = isMobile ? 0.5 : 1;
        const duration = slot.duration / Math.max(0.25, speedMultiplier);

        return (
          <motion.div
            key={`${section}-doodle-${index}`}
            style={{
              top: slot.top,
              left: slot.left,
              right: slot.right,
              opacity: slot.opacity,
              willChange: shouldFloat ? "transform" : undefined,
            }}
            animate={
              shouldFloat
                ? {
                    x: [0, slot.driftX * ampScale, 0, -slot.driftX * 0.6 * ampScale, 0],
                    y: [0, slot.driftY * ampScale, 0, -slot.driftY * 0.6 * ampScale, 0],
                    rotate: [0, slot.rotate, -slot.rotate * 0.5, 0],
                  }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={
              shouldFloat
                ? {
                    duration,
                    delay: slot.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
            className="absolute"
          >
            <RenderDoodle
              kind={kind}
              className={slot.sizeClass}
              color={slot.color}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}
