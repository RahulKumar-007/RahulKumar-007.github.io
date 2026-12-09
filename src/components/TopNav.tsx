"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownRight, Menu, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "./PortfolioContext";

export function TopNav() {
  const pathname = usePathname();
  const {
    scrollProgress,
    activeSection,
    setTerminalOpen,
    setSecretNoteOpen,
    specimenMode,
    toggleSpecimenMode,
  } = usePortfolio();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [volClicks, setVolClicks] = useState(0);

  const handleVolEasterEgg = () => {
    const next = volClicks + 1;
    setVolClicks(next);
    if (next >= 3) {
      setSecretNoteOpen(true);
      setVolClicks(0);
    }
  };

  const resolveHref = (anchorHref: string) => {
    return pathname === "/" ? anchorHref : `/${anchorHref}`;
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[var(--bg-paper)]/92 backdrop-blur-[2px] border-b border-[var(--rule-hairline)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-4">
          {/* Identity Mark */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus-visible:outline-none"
              data-cursor="INDEX"
            >
              <span
                className="w-3.5 h-3.5 bg-[#D7FF3F] border border-[#171717] shrink-0 transition-transform duration-200 group-hover:rotate-45"
                aria-hidden="true"
              />
              <span className="font-grotesk font-bold text-xs sm:text-sm tracking-[0.08em] uppercase truncate">
                {PROFILE.publicationTitle}
              </span>
            </Link>

            <button
              type="button"
              onClick={handleVolEasterEgg}
              title="Issue Volume (click 3× for beta note)"
              className="hidden sm:inline-flex items-center font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ink-secondary)] border border-[var(--rule-hairline)] px-1.5 py-0.5 hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              {PROFILE.edition.volume}
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Editorial Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {PROFILE.navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item.href)}
                  className={`font-mono-tech text-[11px] tracking-[0.16em] uppercase transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? "text-[var(--ink-primary)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <span className="text-[9px] text-[var(--ink-muted)]">
                    {item.folio}
                  </span>
                  <span
                    className={
                      isActive ? "bg-[#D7FF3F] text-[#171717] px-1" : ""
                    }
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Progress + Resume + Terminal + Mobile Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className="hidden lg:flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] border-r border-[var(--rule-hairline)] pr-3"
              aria-label={`Reading progress ${Math.round(scrollProgress)} percent`}
            >
              <span>PG</span>
              <span className="tabular-nums text-[var(--ink-primary)] font-semibold w-8 text-right">
                {String(Math.round(scrollProgress)).padStart(2, "0")}%
              </span>
            </div>

            <a
              href={PROFILE.contact.resumePath}
              download={PROFILE.contact.resumeFilename}
              data-cursor="PDF ↓"
              data-cursor-tone="accent"
              className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.15em] uppercase px-2.5 py-1.5 border border-[var(--ink-primary)] bg-[var(--bg-paper)] hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors"
            >
              <span>RESUME</span>
              <ArrowDownRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open interactive command terminal (Ctrl+K)"
              data-cursor="TERM"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1.5 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <Terminal className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-index"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase px-2.5 py-1.5 border border-[var(--ink-primary)] bg-[#D7FF3F] text-[#171717]"
            >
              {mobileOpen ? (
                <>
                  <span>CLOSE</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>INDEX</span>
                  <Menu className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Hairline */}
        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page scroll progress"
        >
          <div
            className="h-full bg-[#171717] dark:bg-[#D7FF3F] transition-[width] duration-75"
            style={{
              width: `${scrollProgress}%`,
              backgroundColor: specimenMode ? "#D7FF3F" : "#171717",
            }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Index Drawer */}
      {mobileOpen && (
        <div
          id="mobile-editorial-index"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation index"
          className="fixed inset-0 z-50 bg-[var(--bg-paper)] text-[var(--ink-primary)] flex flex-col justify-between p-6 md:hidden overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-[var(--rule-hairline)] pb-4">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              THE UNFINISHED // TABLE OF CONTENTS
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 font-mono-tech text-[11px] tracking-[0.15em] uppercase px-3 py-1.5 border border-[var(--ink-primary)]"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-8 flex flex-col divide-y divide-[var(--rule-hairline)]">
            {PROFILE.navItems.map((item) => (
              <Link
                key={item.id}
                href={resolveHref(item.href)}
                onClick={() => setMobileOpen(false)}
                className="py-5 flex items-baseline justify-between group"
              >
                <span className="font-display text-3xl tracking-tight group-hover:translate-x-2 transition-transform">
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--ink-secondary)]">
                  PG. {item.folio}
                </span>
              </Link>
            ))}
          </nav>

          <div className="border-t border-[var(--rule-hairline)] pt-5 space-y-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.contact.resumePath}
                download={PROFILE.contact.resumeFilename}
                className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase px-4 py-2.5 bg-[#D7FF3F] text-[#171717] border border-[#171717]"
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  toggleSpecimenMode();
                }}
                className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase px-3.5 py-2.5 border border-[var(--rule-hairline)]"
              >
                {specimenMode ? "PAPER MODE" : "SPECIMEN MODE"}
              </button>
            </div>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ink-secondary)]">
              {PROFILE.metadataLine}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
