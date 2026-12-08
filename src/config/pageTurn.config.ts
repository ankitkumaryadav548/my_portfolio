/**
 * CENTRALIZED 3D PAGE-TURN CONFIGURATION
 * ---------------------------------------------------------------------------
 * Adjust the notebook page-turn feel from this single file.
 * Change `speed` below to make every turn slower or faster with one number
 * (1 = default 1.4s desktop / 1.1s mobile, 0.7 = slower, 1.5 = faster).
 */
export const pageTurnConfig = {
  /** One-number speed multiplier across desktop, mobile, and multi-tab turns (0.5 = slower, 2 = faster) */
  speed: 1,

  /** Main desktop turn duration in seconds at speed = 1 */
  duration: 1.4,

  /** Slightly longer duration in seconds when jumping across multiple tabs at once */
  durationMultiTab: 1.6,

  /** Lighter mobile (< 640px) turn duration in seconds at speed = 1 */
  durationMobile: 1.1,

  /** Mobile multi-tab jump duration in seconds at speed = 1 */
  durationMultiTabMobile: 1.25,

  /** Quick fade duration in seconds when calm mode or prefers-reduced-motion is active */
  reducedMotionDuration: 0.2,

  /**
   * Natural hand-turned paper easing:
   * slow lift at the start, fastest through the middle sweep, soft settle at the end.
   */
  easing: [0.45, 0.05, 0.25, 1] as const,

  /** Final desktop rotateY angle (deg) around the left spine */
  angle: -110,

  /** Final mobile (< 640px) rotateY angle (deg) */
  angleMobile: -70,

  /**
   * Keyframe phases as normalized progress [start, endOfLift, endOfSweep, end]:
   * - Lift   (0% -> 20%):  gentle initial lift off the stack (0deg -> -15deg)
   * - Sweep  (20% -> 75%): brisk middle sweep (-15deg -> -90deg), peak shadow & curl
   * - Settle (75% -> 100%): soft landing & fade out (-90deg -> -110deg)
   */
  phaseTimes: [0, 0.2, 0.75, 1] as const,

  /** Phase 1 (Lift) target angle on desktop (deg) */
  liftAngle: -15,

  /** Phase 2 (Sweep) end angle on desktop (deg) */
  sweepEndAngle: -90,

  /** Slight Z-axis lift (px) off the page stack during the turn */
  liftZ: 14,

  /** Subtle paper curl skewY angle (deg) during the middle sweep */
  curlSkewDeg: 1.5,

  /** CSS 3D perspective distance (px) on the notebook stage container */
  perspective: 1800,
} as const;
