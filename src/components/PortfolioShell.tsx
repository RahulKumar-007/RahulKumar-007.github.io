"use client";

import React, { useEffect, useRef } from "react";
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
    setScrollLocked,
  } = usePortfolio();

  const noteDismissRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const wasNoteOpenRef = useRef(false);

  useEffect(() => {
    if (!secretNoteOpen) {
      if (wasNoteOpenRef.current) {
        wasNoteOpenRef.current = false;
        prevFocusRef.current?.focus();
        prevFocusRef.current = null;
      }
      return;
    }

    wasNoteOpenRef.current = true;
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setScrollLocked(true);

    const focusTimer = window.setTimeout(() => {
      noteDismissRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSecretNoteOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
    };
  }, [secretNoteOpen, setScrollLocked, setSecretNoteOpen]);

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

      {/* Editorial Page Transition Curtain (always mounted for smooth clip/fade wipe) */}
      <div
        aria-hidden="true"
        style={{
          clipPath: curtainState.active
            ? "inset(0% 0% 0% 0%)"
            : "inset(100% 0% 0% 0%)",
        }}
        className={`fixed inset-0 z-[70] bg-[#171717] text-[#F4F1E9] flex flex-col justify-between p-8 sm:p-14 transition-[opacity,clip-path] duration-300 ease-[var(--ease-editorial)] ${
          curtainState.active
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D7FF3F]">
          THE UNFINISHED // ISSUE 001
        </span>
        <div
          className={`font-display text-3xl sm:text-5xl tracking-tight transition-transform duration-300 ease-[var(--ease-editorial)] ${
            curtainState.active ? "translate-y-0" : "translate-y-4"
          }`}
        >
          {curtainState.label}
        </div>
        <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#A3A098]">
          PREPARING TECHNICAL SPREAD...
        </span>
      </div>

      {/* Secret Author Colophon Note (always mounted for smooth enter/exit) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!secretNoteOpen}
        aria-label="Hidden editor's note"
        className={`fixed bottom-5 right-5 z-50 max-w-sm bg-[#D7FF3F] text-[#171717] border border-[#171717] p-5 shadow-[6px_6px_0px_#171717] transition-[opacity,transform,visibility] duration-250 ease-[var(--ease-editorial)] ${
          secretNoteOpen
            ? "visible opacity-100 translate-y-0 pointer-events-auto"
            : "invisible opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-2.5">
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase font-semibold">
            SECRET COLOPHON // BETA-01
          </span>
          <button
            ref={noteDismissRef}
            type="button"
            onClick={() => setSecretNoteOpen(false)}
            aria-label="Dismiss secret note"
            className="hover:opacity-70 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="font-serif-editorial italic text-xl leading-snug mb-2">
          &ldquo;The title isn&apos;t modesty. Everything worth building stays slightly unfinished.&rdquo;
        </p>
        <p className="font-sans text-xs leading-relaxed mb-3">
          You found the margin colophon. Try{" "}
          <kbd className="font-mono-tech px-1 border border-[#171717]">Shift+T</kbd>{" "}
          for Specimen typography mode,{" "}
          <kbd className="font-mono-tech px-1 border border-[#171717]">Shift+G</kbd>{" "}
          for the Swiss grid, or{" "}
          <kbd className="font-mono-tech px-1 border border-[#171717]">~</kbd>{" "}
          for the terminal.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleSpecimenMode}
            className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#171717] bg-[#F4F1E9] hover:bg-[#171717] hover:text-[#F4F1E9] transition-colors"
          >
            {specimenMode ? "EXIT SPECIMEN" : "SPECIMEN MODE"}
          </button>
          <button
            type="button"
            onClick={toggleGridOverlay}
            className="font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[#171717] bg-[#F4F1E9] hover:bg-[#171717] hover:text-[#F4F1E9] transition-colors"
          >
            {gridOverlay ? "HIDE GRID" : "SHOW GRID"}
          </button>
        </div>
      </div>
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
