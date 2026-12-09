"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/PortfolioContext";

export function EndingSection() {
  const [copied, setCopied] = useState(false);
  const {
    setTerminalOpen,
    specimenMode,
    toggleSpecimenMode,
    gridOverlay,
    toggleGridOverlay,
  } = usePortfolio();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="ending-heading"
      className="pt-16 sm:pt-24 lg:pt-28 pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Folio */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--rule-hairline)]">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
            SEC. 07 // THE ENDING &amp; CONTACT
          </span>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#E34234]">
            END OF ISSUE 001
          </span>
        </div>

        {/* Monumental Closing Statement */}
        <div className="py-12 sm:py-16 lg:py-20 border-b border-[var(--rule-strong)]">
          <h2
            id="ending-heading"
            className="font-display uppercase text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.03em]"
          >
            <span className="block">{PROFILE.ending.statementLines[0]}</span>
            <span className="block pl-[4vw] sm:pl-[8vw]">
              {PROFILE.ending.statementLines[1]}
            </span>
            <span className="inline-block bg-[#D7FF3F] text-[#171717] px-2 sm:px-3 mt-1 border border-[#171717]">
              {PROFILE.ending.statementLines[2]}
            </span>
          </h2>

          <p className="mt-8 sm:mt-10 font-serif-editorial italic text-2xl sm:text-3xl lg:text-4xl text-[var(--ink-secondary)] max-w-2xl">
            {PROFILE.ending.promptCopy}
          </p>
        </div>

        {/* Contact & Recruiter Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[var(--rule-strong)] divide-y md:divide-y-0 md:divide-x divide-[var(--rule-hairline)]">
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
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#171717]" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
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
              className="group inline-flex items-center justify-between gap-2 font-grotesk font-bold text-xl hover:text-[var(--ink-secondary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
              className="group inline-flex items-center justify-between gap-2 font-grotesk font-bold text-xl hover:text-[var(--ink-secondary)]"
            >
              <span>GitHub (@RahulKumar-007)</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Resume Download */}
          <div className="py-7 md:pl-6 flex flex-col justify-between gap-4">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              04 // CURRICULUM VITAE
            </span>
            <a
              href={PROFILE.contact.resumePath}
              download={PROFILE.contact.resumeFilename}
              data-cursor="PDF ↓"
              data-cursor-tone="accent"
              className="inline-flex items-center justify-between gap-2 px-4 py-3 bg-[#D7FF3F] text-[#171717] border border-[#171717] font-mono-tech text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#171717] hover:text-[#F4F1E9] transition-colors"
            >
              <span>DOWNLOAD RESUME (PDF)</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Publication Colophon & Interactive Easter Egg Controls */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
              {PROFILE.publicationTitle} — {PROFILE.engineerName} ({PROFILE.edition.year})
            </p>
            <p className="font-sans text-xs text-[var(--ink-secondary)] max-w-xl">
              {PROFILE.ending.colophonNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
            >
              TERMINAL (~)
            </button>
            <button
              type="button"
              onClick={toggleSpecimenMode}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
            >
              {specimenMode ? "PAPER MODE" : "SPECIMEN (SHIFT+T)"}
            </button>
            <button
              type="button"
              onClick={toggleGridOverlay}
              className="px-2.5 py-1 border border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
            >
              {gridOverlay ? "HIDE GRID" : "SWISS GRID (SHIFT+G)"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
