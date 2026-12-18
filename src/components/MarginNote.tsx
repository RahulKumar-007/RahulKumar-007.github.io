"use client";

import React, { useEffect, useId, useRef, useState } from "react";

interface MarginNoteProps {
  code: string;
  note: string;
  children: React.ReactNode;
  tone?: "paper" | "lime";
  align?: "left" | "right";
}

/**
 * Editorial margin note annotation:
 * - Desktop (mouse): hover or keyboard focus reveals a crisp margin note card; click pins/toggles
 * - Mobile / touch: tap toggles an inline expandable note below the term (no hover double-toggle)
 * - Dismissal: Escape key or outside click closes (WCAG 1.4.13)
 */
export function MarginNote({
  code,
  note,
  children,
  tone = "lime",
  align = "right",
}: MarginNoteProps) {
  const [open, setOpen] = useState(false);
  const pinnedRef = useRef(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const noteId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        pinnedRef.current = false;
        setOpen(false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        wrapperRef.current &&
        e.target instanceof Node &&
        !wrapperRef.current.contains(e.target)
      ) {
        pinnedRef.current = false;
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    setOpen(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse" || pinnedRef.current) return;
    setOpen(false);
  };

  const handleClick = () => {
    const next = !pinnedRef.current;
    pinnedRef.current = next;
    setOpen(next);
  };

  const handleBlur = (e: React.FocusEvent<HTMLSpanElement>) => {
    if (
      e.relatedTarget instanceof Node &&
      wrapperRef.current?.contains(e.relatedTarget)
    ) {
      return;
    }
    if (!pinnedRef.current) {
      setOpen(false);
    }
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline group"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={noteId}
        onClick={handleClick}
        onFocus={() => setOpen(true)}
        data-cursor={`NOTE ${code}`}
        data-cursor-tone="accent"
        className="inline items-baseline text-left border-b border-dashed border-[var(--ink-primary)] hover:bg-[#D7FF3F] hover:text-[#171717] transition-colors px-0.5 cursor-pointer"
      >
        <span>{children}</span>
        <sup className="ml-1 font-mono-tech text-[10px] tracking-[0.08em] text-[var(--accent-red-text)] font-semibold">
          [{code}]
        </sup>
      </button>

      {/* Margin Callout: inline on mobile when open, always mounted on desktop for smooth transitions */}
      <span
        id={noteId}
        role="note"
        aria-hidden={!open}
        className={`${
          open ? "block" : "hidden"
        } mt-2 mb-2 lg:mt-0 lg:mb-0 lg:block lg:absolute lg:top-0 ${
          align === "left" ? "lg:right-full lg:mr-5" : "lg:left-full lg:ml-5"
        } lg:w-64 lg:max-w-[calc(100vw-2rem)] z-30 border p-3 text-left transition-[opacity,transform] duration-180 ease-[var(--ease-editorial)] ${
          tone === "lime"
            ? "bg-[#D7FF3F] text-[#171717] border-[#171717] shadow-[3px_3px_0px_#171717]"
            : "bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--ink-primary)] shadow-[3px_3px_0px_var(--ink-primary)]"
        } ${
          open
            ? "pointer-events-auto opacity-100 translate-y-0"
            : "lg:pointer-events-none lg:opacity-0 lg:translate-y-1.5"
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
