"use client";

import React, { useId, useState } from "react";

interface MarginNoteProps {
  code: string;
  note: string;
  children: React.ReactNode;
  tone?: "paper" | "lime";
  align?: "left" | "right";
}

/**
 * Editorial margin note annotation:
 * - Desktop: hover or keyboard focus reveals a crisp margin note card
 * - Mobile / touch: tap toggles an inline expandable note below the term
 */
export function MarginNote({
  code,
  note,
  children,
  tone = "lime",
  align = "right",
}: MarginNoteProps) {
  const [open, setOpen] = useState(false);
  const noteId = useId();

  return (
    <span
      className="relative inline group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={noteId}
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        data-cursor={`NOTE ${code}`}
        data-cursor-tone="accent"
        className="inline items-baseline text-left border-b border-dashed border-[var(--ink-primary)] hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors px-0.5 cursor-pointer"
      >
        <span>{children}</span>
        <sup className="ml-1 font-mono-tech text-[10px] tracking-[0.08em] text-[#E34234] font-semibold">
          [{code}]
        </sup>
      </button>

      {/* Desktop Floating Margin Callout */}
      <span
        id={noteId}
        role="note"
        className={`${
          open ? "block lg:opacity-100 lg:translate-y-0" : "hidden lg:hidden"
        } mt-2 mb-2 lg:mt-0 lg:mb-0 lg:block lg:absolute lg:top-0 ${
          align === "left" ? "lg:right-full lg:mr-5" : "lg:left-full lg:ml-5"
        } lg:w-64 z-30 border border-[#171717] p-3 text-left shadow-[3px_3px_0px_#171717] transition-all duration-150 ${
          tone === "lime"
            ? "bg-[#D7FF3F] text-[#171717]"
            : "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
        } ${
          open
            ? "pointer-events-auto opacity-100"
            : "lg:pointer-events-none lg:opacity-0 lg:translate-y-1"
        }`}
      >
        <span className="block font-mono-tech text-[9px] tracking-[0.18em] uppercase font-semibold mb-1">
          MARGIN NOTE // {code}
        </span>
        <span className="block font-sans text-xs leading-snug font-normal">
          {note}
        </span>
      </span>
    </span>
  );
}
