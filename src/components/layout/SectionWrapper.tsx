import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared layout wrapper for all 8 notebook page sections.
 * Top spacing is controlled centrally via `--page-top-space` in globals.css
 * (applied on the paper container in NotebookShell), and the vertical rhythm
 * between the section heading and its content uses `--section-gap`.
 */
export function SectionWrapper({
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <div
      className={`flex flex-col gap-[var(--section-gap)] ${className}`.trim()}
    >
      {children}
    </div>
  );
}
