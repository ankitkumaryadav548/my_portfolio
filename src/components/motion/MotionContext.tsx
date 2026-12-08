"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { motionConfig } from "@/config/motion.config";

interface SketchMotionState {
  calmMode: boolean;
  toggleCalmMode: () => void;
  shouldFloat: boolean;
  isPageVisible: boolean;
  isMobile: boolean;
  isTouchDevice: boolean;
  speedMultiplier: number;
}

const CALM_KEY = "sketchbook_calm_mode_v1";
const CALM_EVENT = "sketchbook-calm-changed";

const SketchMotionContext = createContext<SketchMotionState>({
  calmMode: false,
  toggleCalmMode: () => {},
  shouldFloat: motionConfig.floatEnabled,
  isPageVisible: true,
  isMobile: false,
  isTouchDevice: false,
  speedMultiplier: motionConfig.speed,
});

function subscribeCalm(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CALM_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CALM_EVENT, callback);
  };
}

function getCalmSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CALM_KEY) === "true";
  } catch {
    return false;
  }
}

function subscribeVisibility(callback: () => void): () => void {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot(): boolean {
  if (typeof document === "undefined") return true;
  return document.visibilityState !== "hidden";
}

function subscribeMobile(callback: () => void): () => void {
  const mql = window.matchMedia("(max-width: 639px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 639px)").matches;
}

function subscribeTouch(callback: () => void): () => void {
  const mql = window.matchMedia("(pointer: coarse)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getTouchSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window
  );
}

/**
 * Provides global floating-motion flags to <Float> and <FloatingDoodles>:
 * - Respects prefers-reduced-motion & motionConfig.floatEnabled
 * - Pauses automatically when the browser tab is hidden
 * - Tracks mobile viewport (< 640px) & touch devices
 * - Persists user "calm mode" preference in localStorage
 */
export function SketchMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const calmMode = useSyncExternalStore(
    subscribeCalm,
    getCalmSnapshot,
    () => false
  );
  const isPageVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true
  );
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    () => false
  );
  const isTouchDevice = useSyncExternalStore(
    subscribeTouch,
    getTouchSnapshot,
    () => false
  );

  const toggleCalmMode = () => {
    if (typeof window === "undefined") return;
    try {
      const next = !calmMode;
      window.localStorage.setItem(CALM_KEY, String(next));
      window.dispatchEvent(new Event(CALM_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const shouldFloat =
    motionConfig.floatEnabled &&
    !prefersReducedMotion &&
    !calmMode &&
    isPageVisible;

  return (
    <SketchMotionContext.Provider
      value={{
        calmMode,
        toggleCalmMode,
        shouldFloat,
        isPageVisible,
        isMobile,
        isTouchDevice,
        speedMultiplier: motionConfig.speed,
      }}
    >
      {children}
    </SketchMotionContext.Provider>
  );
}

export function useSketchMotion() {
  return useContext(SketchMotionContext);
}
