"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/PortfolioContext";

gsap.registerPlugin(ScrollTrigger);

type ExtendedProfile = typeof PROFILE & {
  statusLine?: string;
  proofHighlights?: { value: string; label: string; href?: string }[];
  engagementLine?: string;
};

export function EndingSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const copyTimerRef = useRef<number | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const {
    reducedMotion,
    setTerminalOpen,
    specimenMode,
    toggleSpecimenMode,
    gridOverlay,
    toggleGridOverlay,
    scrollToTarget,
  } = usePortfolio();

  const extProfile = PROFILE as ExtendedProfile;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".ending-reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopyStatus("copied");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus("idle");
        copyTimerRef.current = null;
      }, 2400);
    } catch {
      setCopyStatus("error");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus("idle");
        copyTimerRef.current = null;
      }, 3600);
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTarget(0, { immediate: reducedMotion });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      aria-labelledby="ending-heading"
      className="scroll-mt-14 pt-16 sm:pt-24 lg:pt-28 pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Folio */}
        <div className="ending-reveal flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--rule-hairline)]">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
            SEC. 07 // THE ENDING &amp; CONTACT
          </span>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--accent-red-text,var(--accent-red))]">
            END OF ISSUE 001
          </span>
        </div>

        {/* Monumental Closing Statement */}
        <div className="ending-reveal py-12 sm:py-16 lg:py-20 border-b border-[var(--rule-strong)]">
          <h2
            id="ending-heading"
            className="font-display uppercase text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.03em]"
          >
            <span className="block">{PROFILE.ending.statementLines[0]}</span>
            <span className="block pl-[4vw] sm:pl-[8vw]">
              {PROFILE.ending.statementLines[1]}
            </span>
            <span className="inline-block bg-[var(--accent-lime)] text-[#171717] px-2 sm:px-3 mt-1 border border-[#171717]">
              {PROFILE.ending.statementLines[2]}
            </span>
          </h2>

          <p className="mt-8 sm:mt-10 font-serif-editorial italic text-2xl sm:text-3xl lg:text-4xl text-[var(--ink-secondary)] max-w-2xl">
            {PROFILE.ending.promptCopy}
          </p>

          {extProfile.engagementLine && (
            <p className="mt-4 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] max-w-2xl">
              {extProfile.engagementLine}
            </p>
          )}
        </div>

        {/* Contact & Recruiter Channels Grid */}
        <div className="ending-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[var(--rule-strong)] divide-y md:divide-y-0 md:divide-x divide-[var(--rule-hairline)]">
          {/* Email */}
          <div className="py-7 md:pr-6 flex flex-col justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              01 // ELECTRONIC MAIL
            </span>
            <div className="space-y-2">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                data-cursor="MAILTO ↗"
                className="block font-grotesk font-bold text-base sm:text-lg break-all hover:underline"
              >
                {PROFILE.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                {copyStatus === "copied" ? (
                  <>
                    <Check
                      className="w-3 h-3 text-current"
                      aria-hidden="true"
                    />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : copyStatus === "error" ? (
                  <span className="text-[var(--accent-red-text,var(--accent-red))]">
                    Copy failed — select email above
                  </span>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>COPY ADDRESS</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="py-7 md:px-6 flex flex-col justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              02 // PROFESSIONAL NETWORK
            </span>
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LINKEDIN ↗"
              className="group inline-flex items-center justify-between gap-2 font-grotesk font-bold text-xl hover:text-[var(--ink-secondary)] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* GitHub */}
          <div className="py-7 md:px-6 flex flex-col justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              03 // CODE REPOSITORIES
            </span>
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB ↗"
              className="group inline-flex items-center justify-between gap-2 font-grotesk font-bold text-xl hover:text-[var(--ink-secondary)] transition-colors"
            >
              <span>GitHub (@RahulKumar-007)</span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Resume (Open in New Tab) */}
          <div className="py-7 md:pl-6 flex flex-col justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              04 // CURRICULUM VITAE
            </span>
            <a
              href={PROFILE.contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="RESUME ↗"
              data-cursor-tone="accent"
              className="inline-flex items-center justify-between gap-2 px-4 py-3 bg-[var(--accent-lime)] text-[#171717] border border-[#171717] font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)] hover:border-[var(--ink-primary)] transition-colors"
            >
              <span>OPEN RESUME (PDF)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Publication Colophon & Interactive Controls */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              {PROFILE.publicationTitle} — {PROFILE.engineerName} (
              {PROFILE.edition.year})
            </p>
            <p className="font-sans text-xs text-[var(--ink-secondary)] max-w-xl">
              {PROFILE.ending.colophonNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase">
            <a
              href="#opening"
              onClick={handleBackToTop}
              data-cursor="TOP ↑"
              className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--ink-primary)] hover:bg-[var(--accent-lime)] hover:text-[#171717] hover:border-[#171717] transition-colors"
            >
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
              <span>TOP / INDEX</span>
            </a>
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              TERMINAL (~)
            </button>
            <button
              type="button"
              onClick={toggleSpecimenMode}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              {specimenMode ? "PAPER MODE" : "SPECIMEN (SHIFT+T)"}
            </button>
            <button
              type="button"
              onClick={toggleGridOverlay}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              {gridOverlay ? "HIDE GRID" : "SWISS GRID (SHIFT+G)"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
