/**
 * CENTRALIZED MOTION & FLOATING CONFIGURATION
 * ---------------------------------------------------------------------------
 * Adjust floating animations across the entire sketchbook from here
 * (for page-turn speed & angle, see src/config/pageTurn.config.ts):
 * - floatEnabled: master on/off switch for all <Float> and <FloatingDoodles>
 * - doodleCount:  number of drifting background doodles on desktop (8 to 12; halved on mobile)
 * - speed:        animation speed multiplier (1 = default 4-6s, 0.5 = slower, 2 = faster)
 * - parallaxMaxOffset: max mouse parallax shift in px on desktop (0 disables parallax)
 */
export const motionConfig = {
  floatEnabled: true,
  doodleCount: 10,
  speed: 1,
  parallaxMaxOffset: 12,
} as const;
