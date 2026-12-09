"use client";

import React from "react";
import { X } from "lucide-react";
import { PortfolioProvider, usePortfolio } from "./PortfolioContext";
import { TopNav } from "./TopNav";
import { CustomCursor } from "./CustomCursor";
import { TerminalEasterEgg } from "./TerminalEasterEgg";

function ShellOverlays() {
  const {
    curtainState,
    secretNoteOpen,
    setSecretNoteOpen,
    specimenMode,
    toggleSpecimenMode,
    gridOverlay,
    toggleGridOverlay,
  } = usePortfolio();

  return (
    <>
      <CustomCursor />
      <TerminalEasterEgg />

      {/* Swiss 12-Column Grid Overlay (Easter Egg: Shift+G) */}
      <div className="swiss-grid-overlay" aria-hidden="true">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 lg:px-12 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-x border-[#E34234]/20 bg-[#E34234]/[0.025]"
            />
          ))}
        </div>
      </div>

      {/* Editorial Page Transition Curtain */}
      {curtainState.active && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[70] bg-[#171717] text-[#F4F1E9] flex flex-col justify-between p-8 sm:p-14 transition-opacity duration-200"
        >
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D7FF3F]">
            THE UNFINISHED // ISSUE 001
          </span>
          <div className="font-display text-3xl sm:text-5xl tracking-tight">
            {curtainState.label}
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#858585]">
            PREPARING TECHNICAL SPREAD...
          </span>
        </div>
      )}

      {/* Secret Author Colophon Note (Easter Egg) */}
      {secretNoteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hidden editor's note"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#D7FF3F] text-[#171717] border border-[#171717] p-5 shadow-[6px_6px_0px_#171717]"
        >
          <div className="flex items-start justify-between gap-4 mb-2.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase font-semibold">
              SECRET COLOPHON // BETA-01
            </span>
            <button
              type="button"
              onClick={() => setSecretNoteOpen(false)}
              aria-label="Dismiss secret note"
              className="hover:opacity-70"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-serif-editorial italic text-xl leading-snug mb-2">
            &ldquo;The title isn&apos;t modesty. Everything worth building stays slightly unfinished.&rdquo;
          </p>
          <p className="font-sans text-xs leading-relaxed mb-3">
            You found the margin colophon. Try <kbd className="font-mono-tech px-1 border border-[#171717]">Shift+T</kbd> for Specimen typography mode, <kbd className="font-mono-tech px-1 border border-[#171717]">Shift+G</kbd> for the Swiss grid, or <kbd className="font-mono-tech px-1 border border-[#171717]">~</kbd> for the terminal.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={toggleSpecimenMode}
              className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#171717] bg-[#F4F1E9]"
            >
              {specimenMode ? "EXIT SPECIMEN" : "SPECIMEN MODE"}
            </button>
            <button
              type="button"
              onClick={toggleGridOverlay}
              className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#171717] bg-[#F4F1E9]"
            >
              {gridOverlay ? "HIDE GRID" : "SHOW GRID"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioProvider>
      <TopNav />
      <main id="main-content" className="pt-14">
        {children}
      </main>
      <ShellOverlays />
    </PortfolioProvider>
  );
}
