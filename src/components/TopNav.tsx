"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "./PortfolioContext";

export function TopNav() {
  const pathname = usePathname();
  const {
    activeSection,
    setTerminalOpen,
    setSecretNoteOpen,
    specimenMode,
    toggleSpecimenMode,
    subscribeScrollProgress,
    scrollToTarget,
    setScrollLocked,
  } = usePortfolio();

  const [mobileOpen, setMobileOpen] = useState(false);
  const volClicksRef = useRef(0);
  const volResetTimerRef = useRef<number | null>(null);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTrackRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const progressLabelRef = useRef<HTMLDivElement | null>(null);
  const lastPctIntRef = useRef(-1);

  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const wasMobileOpenRef = useRef(false);

  // Zero-re-render scroll progress subscription
  useEffect(() => {
    return subscribeScrollProgress((pct) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
      }
      const rounded = Math.round(pct);
      if (rounded !== lastPctIntRef.current) {
        lastPctIntRef.current = rounded;
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${String(rounded).padStart(2, "0")}%`;
        }
        if (progressTrackRef.current) {
          progressTrackRef.current.setAttribute("aria-valuenow", String(rounded));
        }
        if (progressLabelRef.current) {
          progressLabelRef.current.setAttribute(
            "aria-label",
            `Reading progress ${rounded} percent`
          );
        }
      }
    });
  }, [subscribeScrollProgress]);

  // Cleanup easter egg click reset timer
  useEffect(() => {
    return () => {
      if (volResetTimerRef.current !== null) {
        window.clearTimeout(volResetTimerRef.current);
      }
    };
  }, []);

  // Lock scroll & manage focus for mobile drawer
  useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false;
        menuTriggerRef.current?.focus();
      }
      return;
    }

    wasMobileOpenRef.current = true;
    setScrollLocked(true);

    const focusTimer = window.setTimeout(() => {
      drawerCloseRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
    };
  }, [mobileOpen, setScrollLocked]);

  const handleVolEasterEgg = () => {
    if (volResetTimerRef.current !== null) {
      window.clearTimeout(volResetTimerRef.current);
    }
    const next = volClicksRef.current + 1;
    if (next >= 3) {
      volClicksRef.current = 0;
      volResetTimerRef.current = null;
      setSecretNoteOpen(true);
      return;
    }
    volClicksRef.current = next;
    volResetTimerRef.current = window.setTimeout(() => {
      volClicksRef.current = 0;
      volResetTimerRef.current = null;
    }, 1500);
  };

  const resolveHref = (anchorHref: string) => {
    return pathname === "/" ? anchorHref : `/${anchorHref}`;
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchorHref: string,
    closeMobile = false
  ) => {
    if (closeMobile) {
      setMobileOpen(false);
    }
    if (pathname === "/" && anchorHref.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(anchorHref, { offset: -56 });
      window.history.replaceState(null, "", anchorHref);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[var(--bg-paper)] border-b border-[var(--rule-hairline)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-4">
          {/* Identity Mark */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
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
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {PROFILE.navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item.href)}
                  onClick={(e) => handleAnchorClick(e, item.href)}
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
                    className={`px-1 py-0.5 transition-[background-color,color] duration-200 ease-[var(--ease-editorial)] ${
                      isActive
                        ? "bg-[#D7FF3F] text-[#171717]"
                        : "bg-transparent text-inherit"
                    }`}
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
              ref={progressLabelRef}
              className="hidden lg:flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] border-r border-[var(--rule-hairline)] pr-3"
              aria-label="Reading progress 0 percent"
            >
              <span>PG</span>
              <span
                ref={progressTextRef}
                className="tabular-nums text-[var(--ink-primary)] font-semibold w-8 text-right"
              >
                00%
              </span>
            </div>

            <a
              href={PROFILE.contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF ↗"
              data-cursor-tone="accent"
              className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.15em] uppercase px-2.5 py-1.5 border border-[var(--ink-primary)] bg-[var(--bg-paper)] hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open interactive command terminal (Ctrl/⌘K)"
              data-cursor="TERM"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-1.5 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <Terminal className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">Ctrl/⌘K</span>
            </button>

            <button
              ref={menuTriggerRef}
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

        {/* Live Scroll Progress Hairline (GPU-composited scaleX) */}
        <div
          ref={progressTrackRef}
          className="h-[2px] w-full bg-transparent overflow-hidden"
          role="progressbar"
          aria-valuenow={0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page scroll progress"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left will-change-transform scroll-progress-fill transition-colors duration-200"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Index Drawer (always mounted for smooth transitions) */}
      <div
        ref={drawerRef}
        id="mobile-editorial-index"
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        aria-label="Mobile navigation index"
        data-lenis-prevent
        className={`fixed inset-0 z-50 bg-[var(--bg-paper)] text-[var(--ink-primary)] flex flex-col justify-between p-6 md:hidden overflow-y-auto transition-[opacity,transform,visibility] duration-250 ease-[var(--ease-editorial)] ${
          mobileOpen
            ? "visible opacity-100 translate-y-0 pointer-events-auto"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--rule-hairline)] pb-4">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
            THE UNFINISHED // TABLE OF CONTENTS
          </span>
          <button
            ref={drawerCloseRef}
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
              onClick={(e) => handleAnchorClick(e, item.href, true)}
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
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase px-4 py-2.5 bg-[#D7FF3F] text-[#171717] border border-[#171717]"
            >
              <span>OPEN RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={toggleSpecimenMode}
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
    </>
  );
}
