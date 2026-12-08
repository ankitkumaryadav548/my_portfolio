"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import type { NavTab, SectionId } from "@/types/portfolio";

interface NotebookTabsProps {
  tabs: NavTab[];
  activeTab: SectionId;
  onSelect: (id: SectionId) => void;
  isTurning?: boolean;
}

/**
 * Notebook-style bookmark tab bar.
 * - Renders as a vertical divider rail on the left side of the notebook (md+).
 * - Wraps cleanly above the page on narrow mobile screens so content stays wide.
 * - Supports full keyboard arrow navigation (ArrowUp/Down/Left/Right/Home/End).
 * - Disables clicks during an active page turn to prevent rapid double-click glitches.
 */
export function NotebookTabs({
  tabs,
  activeTab,
  onSelect,
  isTurning = false,
}: NotebookTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (isTurning) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      onSelect(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <nav
      aria-label="Notebook sections"
      className="relative z-20 mb-2.5 px-1 md:mb-0 md:w-40 md:shrink-0 md:px-0 md:pt-8"
    >
      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="flex flex-wrap items-center gap-1.5 md:flex-col md:items-stretch md:gap-2"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              disabled={isTurning}
              onClick={() => {
                if (!isTurning) onSelect(tab.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative whitespace-nowrap rounded-xl border-2 border-[#24211d] px-2.5 py-1 font-[family-name:var(--font-heading)] text-lg font-bold transition-transform disabled:cursor-wait md:rounded-l-xl md:rounded-r-none md:border-r-0 md:px-3.5 md:py-2 md:text-right md:text-2xl ${
                isTurning ? "cursor-wait" : "cursor-pointer"
              } ${
                isActive
                  ? "-translate-y-0.5 text-[#24211d] shadow-[2px_2px_0px_#24211d] md:translate-y-0 md:-translate-x-0.5 md:shadow-[-3px_3px_0px_rgba(36,33,29,0.22)]"
                  : "bg-[#f3e7cf]/85 text-[#564f46] hover:-translate-y-0.5 hover:bg-[#fdf8ee] disabled:hover:translate-y-0 md:hover:translate-y-0 md:hover:-translate-x-0.5 md:disabled:hover:translate-x-0"
              }`}
              style={{
                backgroundColor: isActive ? tab.tabColor : undefined,
              }}
            >
              {/* Active bookmark notch */}
              {isActive && (
                <motion.span
                  layoutId="active-bookmark-ribbon"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute -top-2.5 right-2 h-3.5 w-3 border-2 border-[#24211d] bg-[#c84b31] md:top-1/2 md:right-auto md:-left-2 md:h-3 md:w-3.5 md:-translate-y-1/2"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                  }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
