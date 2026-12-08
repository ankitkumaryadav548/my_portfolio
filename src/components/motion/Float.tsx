"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { useSketchMotion } from "./MotionContext";

interface FloatProps {
  children: React.ReactNode;
  /** Vertical/horizontal drift distance in px (halved automatically on mobile) */
  amplitude?: number;
  /** Base cycle duration in seconds (default 4-6s) */
  duration?: number;
  /** Optional explicit start delay in seconds */
  delay?: number;
  /** Max gentle rotation in degrees */
  rotate?: number;
  /** Axis of drift */
  direction?: "y" | "x" | "both";
  className?: string;
}

/**
 * Deterministic hash from React's useId() so sibling <Float> wrappers
 * get unique duration & delay offsets without hydration mismatches.
 */
function hashIdToUnit(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  return hash / 997;
}

/**
 * Reusable <Float> wrapper that gently bobs decorative elements, sticky notes,
 * badges, or cards using GPU-friendly transform animations only.
 */
export function Float({
  children,
  amplitude = 8,
  duration,
  delay,
  rotate = 1.5,
  direction = "y",
  className = "",
}: FloatProps) {
  const uid = useId();
  const seed = hashIdToUnit(uid);
  const { shouldFloat, isMobile, speedMultiplier } = useSketchMotion();

  // Halve floating amplitude on mobile (< 640px)
  const effectiveAmp = isMobile ? amplitude * 0.5 : amplitude;
  const effectiveRotate = isMobile ? rotate * 0.5 : rotate;
  const baseDuration = duration ?? 4 + seed * 2; // 4s to 6s
  const effectiveDuration = baseDuration / Math.max(0.25, speedMultiplier);
  const effectiveDelay = delay ?? seed * 2.1;

  const yFrames =
    direction === "y" || direction === "both"
      ? [0, -effectiveAmp, 0, effectiveAmp * 0.5, 0]
      : [0];
  const xFrames =
    direction === "x" || direction === "both"
      ? [0, effectiveAmp * 0.75, 0, -effectiveAmp * 0.65, 0]
      : [0];
  const rotateFrames = [
    -effectiveRotate * 0.5,
    effectiveRotate,
    -effectiveRotate * 0.4,
    effectiveRotate * 0.6,
    -effectiveRotate * 0.5,
  ];

  return (
    <motion.div
      style={shouldFloat ? { willChange: "transform" } : undefined}
      animate={
        shouldFloat
          ? {
              y: yFrames,
              x: xFrames,
              rotate: rotateFrames,
            }
          : { y: 0, x: 0, rotate: 0 }
      }
      transition={
        shouldFloat
          ? {
              duration: effectiveDuration,
              delay: effectiveDelay,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.25 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
