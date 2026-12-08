"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { portfolioContent } from "@/data/content";
import { HeartDoodle, StarDoodle } from "@/components/sketchbook/Doodles";

type Mood = "idle" | "happy" | "poked";

function subscribeDesktop(callback: () => void): () => void {
  const mql = window.matchMedia("(min-width: 768px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(min-width: 768px)").matches;
}

/**
 * Interactive hand-drawn robot mascot ("Bolty").
 * - Gently walks along the bottom of the screen following the user's cursor X.
 * - Plays an idle antenna pulse & subtle blink animation.
 * - Click to trigger a speech bubble ("hi!", "back to work", etc.).
 * - Includes a playful "pet" / "poke" mini interaction with mood reactions.
 */
export function RobotMascot() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    () => true
  );
  const { name, phrases, pokePhrases } = portfolioContent.mascot;

  const [speech, setSpeech] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [facingLeft, setFacingLeft] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const phraseIndexRef = useRef(0);
  const pokeIndexRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);
  const lastTargetXRef = useRef(0);
  const isHoveredRef = useRef(false);

  // Smooth spring-driven horizontal position along the desk bottom
  const targetX = useMotionValue(0);
  const smoothX = useSpring(targetX, { stiffness: 75, damping: 18, mass: 0.9 });

  const shouldWalk = isDesktop && !prefersReducedMotion && !minimized;

  useEffect(() => {
    // Position near bottom-right on mount
    const initialX = Math.max(24, window.innerWidth - 190);
    targetX.set(initialX);
    lastTargetXRef.current = initialX;

    if (!shouldWalk) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Do not chase the cursor while hovering the robot or when a modal is open
      if (isHoveredRef.current || document.querySelector('[role="dialog"]')) {
        return;
      }
      // Keep the robot inside viewport bounds and slightly offset from cursor
      const clampedX = Math.min(
        Math.max(16, e.clientX - 58),
        window.innerWidth - 150
      );
      if (Math.abs(clampedX - lastTargetXRef.current) > 10) {
        setFacingLeft(clampedX < lastTargetXRef.current);
        lastTargetXRef.current = clampedX;
      }
      targetX.set(clampedX);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldWalk, targetX]);

  // Periodic cute idle eye blink
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const showBubble = (text: string, nextMood: Mood) => {
    setSpeech(text);
    setMood(nextMood);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setSpeech(null);
      setMood("idle");
    }, 3200);
  };

  const handleRobotClick = () => {
    const line = phrases[phraseIndexRef.current % phrases.length];
    phraseIndexRef.current += 1;
    showBubble(line, "happy");
  };

  const handlePet = () => {
    setPetCount((c) => c + 1);
    showBubble(`*happy purr* (${petCount + 1}x pets!)`, "happy");
  };

  const handlePoke = () => {
    const line = pokePhrases[pokeIndexRef.current % pokePhrases.length];
    pokeIndexRef.current += 1;
    showBubble(line, "poked");
  };

  if (minimized) {
    return (
      <div className="fixed bottom-3 right-3 z-20">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          aria-label={`Show ${name} the robot`}
          className="cursor-pointer rounded-full border-2 border-[#24211d] bg-[#a8dadc] px-3 py-1.5 text-xs font-bold text-[#24211d] shadow-[2px_2px_0px_#24211d] hover:bg-[#f4d35e]"
        >
          show {name} ↑
        </button>
      </div>
    );
  }

  return (
    <motion.div
      style={{ x: shouldWalk ? smoothX : undefined }}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className={`pointer-events-none fixed bottom-2 z-20 flex origin-bottom-right scale-[0.82] flex-col items-center select-none md:bottom-3 md:scale-100 ${
        shouldWalk ? "left-0" : "right-2 md:right-4"
      }`}
    >
      {/* Speech bubble */}
      <AnimatePresence>
        {speech && (
          <motion.div
            key={speech}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="relative mb-2 max-w-[190px] rounded-xl border-2 border-[#24211d] bg-[#fdf8ee] px-3 py-1.5 text-center text-sm font-medium text-[#24211d] shadow-[2px_3px_0px_#24211d]"
          >
            <span>{speech}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#24211d] bg-[#fdf8ee]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reaction floating doodles */}
      <AnimatePresence>
        {mood === "happy" && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: -6 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none -mb-2 flex gap-2"
          >
            <HeartDoodle className="h-4 w-4" color="#f5b995" />
            <StarDoodle className="h-4 w-4" color="#f4d35e" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hand-drawn Robot SVG button */}
      <motion.button
        type="button"
        onClick={handleRobotClick}
        aria-label={`Talk to ${name} the sketchbook robot`}
        animate={
          prefersReducedMotion
            ? undefined
            : mood === "poked"
              ? { rotate: [-8, 8, -5, 4, 0], y: [0, -6, 0] }
              : { y: [0, -3, 0] }
        }
        transition={
          mood === "poked"
            ? { duration: 0.45 }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto group cursor-pointer rounded-2xl p-1 focus-visible:outline-dashed"
      >
        <svg
          viewBox="0 0 110 118"
          fill="none"
          aria-hidden="true"
          className={`h-22 w-22 sm:h-24 sm:w-24 drop-shadow-[2px_3px_0px_rgba(36,33,29,0.28)] transition-transform ${
            facingLeft ? "-scale-x-100" : ""
          }`}
        >
          {/* Antenna */}
          <path
            d="M55 24 Q53 15 56 10"
            stroke="#24211d"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle
            cx="56"
            cy="8.5"
            r="4.5"
            fill={mood === "poked" ? "#c84b31" : "#f4d35e"}
            stroke="#24211d"
            strokeWidth="2.2"
          />

          {/* Side ears / bolts */}
          <rect
            x="20"
            y="41"
            width="8"
            height="14"
            rx="3"
            fill="#f5b995"
            stroke="#24211d"
            strokeWidth="2.4"
          />
          <rect
            x="82"
            y="41"
            width="8"
            height="14"
            rx="3"
            fill="#f5b995"
            stroke="#24211d"
            strokeWidth="2.4"
          />

          {/* Robot head (sketchbook rounded box) */}
          <path
            d="M28 28 C28 24 82 24 82 28 L83 62 C83 67 27 67 27 62 Z"
            fill="#fdf8ee"
            stroke="#24211d"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Face screen */}
          <rect
            x="33"
            y="33"
            width="44"
            height="25"
            rx="7"
            fill="#d7f3e8"
            stroke="#24211d"
            strokeWidth="2.2"
          />

          {/* Eyes based on mood / blink */}
          {mood === "happy" ? (
            <>
              <path
                d="M40 44 Q44 39 48 44"
                stroke="#24211d"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M62 44 Q66 39 70 44"
                stroke="#24211d"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </>
          ) : mood === "poked" ? (
            <>
              <path
                d="M41 40 L47 46 M47 40 L41 46"
                stroke="#c84b31"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M63 40 L69 46 M69 40 L63 46"
                stroke="#c84b31"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </>
          ) : isBlinking ? (
            <>
              <path
                d="M40 43 H48"
                stroke="#24211d"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M62 43 H70"
                stroke="#24211d"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="44" cy="43" r="3.4" fill="#24211d" />
              <circle cx="45" cy="41.8" r="1" fill="#fdf8ee" />
              <circle cx="66" cy="43" r="3.4" fill="#24211d" />
              <circle cx="67" cy="41.8" r="1" fill="#fdf8ee" />
            </>
          )}

          {/* Mouth */}
          {mood === "poked" ? (
            <circle
              cx="55"
              cy="52"
              r="3"
              fill="#f5b995"
              stroke="#24211d"
              strokeWidth="2"
            />
          ) : (
            <path
              d="M48 51 Q55 56 62 51"
              stroke="#24211d"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )}

          {/* Body */}
          <rect
            x="33"
            y="67"
            width="44"
            height="31"
            rx="8"
            fill="#a8dadc"
            stroke="#24211d"
            strokeWidth="2.7"
          />

          {/* Chest heart / dial doodle */}
          <rect
            x="43"
            y="74"
            width="24"
            height="14"
            rx="4"
            fill="#fdf8ee"
            stroke="#24211d"
            strokeWidth="2"
          />
          <path
            d="M48 81 H53 L55 78 L57 84 L59 81 H63"
            stroke="#c84b31"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left & Right Arms */}
          <path
            d="M32 74 C22 76 19 84 23 89"
            stroke="#24211d"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M78 74 C88 76 91 84 87 89"
            stroke="#24211d"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Little stubby feet */}
          <rect
            x="39"
            y="98"
            width="11"
            height="11"
            rx="4"
            fill="#f4d35e"
            stroke="#24211d"
            strokeWidth="2.4"
          />
          <rect
            x="60"
            y="98"
            width="11"
            height="11"
            rx="4"
            fill="#f4d35e"
            stroke="#24211d"
            strokeWidth="2.4"
          />
        </svg>
      </motion.button>

      {/* Tiny "try to pet / poke" bar (24px+ touch targets for accessibility) */}
      <div className="pointer-events-auto mt-1 flex items-center gap-1.5 rounded-full border-2 border-[#24211d] bg-[#fdf8ee]/95 px-2.5 py-0.5 text-xs shadow-[2px_2px_0px_#24211d]">
        <button
          type="button"
          onClick={handlePet}
          className="min-h-[26px] min-w-[30px] cursor-pointer rounded px-2 py-0.5 font-medium text-[#24211d] hover:bg-[#d7f3e8]"
        >
          pet
        </button>
        <span aria-hidden="true" className="text-[#7b7267]">
          /
        </span>
        <button
          type="button"
          onClick={handlePoke}
          className="min-h-[26px] min-w-[32px] cursor-pointer rounded px-2 py-0.5 font-medium text-[#c84b31] hover:bg-[#ffd9c2]"
        >
          poke
        </button>
        <span aria-hidden="true" className="text-[#7b7267]">
          ·
        </span>
        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label={`Hide ${name} the robot`}
          className="min-h-[26px] min-w-[26px] cursor-pointer rounded px-1.5 py-0.5 font-medium text-[#564f46] hover:bg-[#f6ecd7]"
        >
          –
        </button>
      </div>
    </motion.div>
  );
}
