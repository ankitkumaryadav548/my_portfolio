"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";

const BuildNoteModal = dynamic(
  () =>
    import("@/components/sketchbook/BuildNoteModal").then(
      (m) => m.BuildNoteModal
    ),
  { ssr: false }
);

interface RecruiterBuildNoteTriggerProps {
  label: string;
}

/**
 * Plain-text footer trigger for Recruiter Mode (/recruiter).
 * Lazy-loads BuildNoteModal only after interaction so initial route JS stays lean.
 */
export function RecruiterBuildNoteTrigger({
  label,
}: RecruiterBuildNoteTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasLoadedModal, setHasLoadedModal] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleOpen = () => {
    setHasLoadedModal(true);
    setIsOpen(true);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        className="cursor-pointer text-sm text-[#564f46] underline decoration-dashed underline-offset-4 transition-colors hover:text-[#24211d]"
      >
        {label}
      </button>

      {hasLoadedModal && (
        <BuildNoteModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          returnFocusRef={buttonRef}
        />
      )}
    </>
  );
}
