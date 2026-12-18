"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { THINKING_SECTION } from "@/data/thinking";
import { MarginNote } from "@/components/MarginNote";
import { usePortfolio } from "@/components/PortfolioContext";

gsap.registerPlugin(ScrollTrigger);

export function ThinkingSection() {
  const { reducedMotion } = usePortfolio();
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<string>(
    THINKING_SECTION.themes[0].diagramNodes[0].id
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const nodeNoteRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);
  const nodeMountedRef = useRef(false);

  const activeTheme = THINKING_SECTION.themes[activeThemeIdx];
  const activeNode =
    activeTheme.diagramNodes.find((n) => n.id === activeNodeId) ??
    activeTheme.diagramNodes[0];

  const handleSelectTheme = (idx: number, moveFocus = false) => {
    setActiveThemeIdx(idx);
    setActiveNodeId(THINKING_SECTION.themes[idx].diagramNodes[0].id);
    if (moveFocus) {
      tabRefs.current[idx]?.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const count = THINKING_SECTION.themes.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      handleSelectTheme((activeThemeIdx + 1) % count, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      handleSelectTheme((activeThemeIdx - 1 + count) % count, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      handleSelectTheme(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      handleSelectTheme(count - 1, true);
    }
  };

  // Scroll reveal
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".thinking-reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Subtle keyed tabpanel fade + y-translate on swap
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (reducedMotion || !panelRef.current) return;

    const tween = gsap.fromTo(
      panelRef.current,
      { opacity: 0.2, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeThemeIdx, reducedMotion]);

  // Subtle fade on node note swap
  useEffect(() => {
    if (!nodeMountedRef.current) {
      nodeMountedRef.current = true;
      return;
    }
    if (reducedMotion || !nodeNoteRef.current) return;

    const tween = gsap.fromTo(
      nodeNoteRef.current,
      { opacity: 0.3, y: 4 },
      {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeNodeId, reducedMotion]);

  return (
    <section
      id="thinking"
      ref={sectionRef}
      aria-labelledby="thinking-heading"
      className="scroll-mt-14 border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28 bg-[var(--bg-paper-alt)]/45"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="thinking-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-hairline)]">
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              {`SEC. ${THINKING_SECTION.folio} // HOW I THINK`}
            </span>
          </div>
          <div className="lg:col-span-9 space-y-4">
            <h2
              id="thinking-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.95] tracking-tight uppercase"
            >
              {THINKING_SECTION.heading}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
              {THINKING_SECTION.intro}
            </p>
          </div>
        </div>

        {/* Interactive 3-Pillar Editorial Switcher + Live Technical Diagram */}
        <div className="thinking-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10">
          {/* Pillar Index List */}
          <div
            className="lg:col-span-5 flex flex-col divide-y divide-[var(--rule-hairline)] border-y border-[var(--rule-hairline)]"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Engineering thinking pillars"
            onKeyDown={handleTabKeyDown}
          >
            {THINKING_SECTION.themes.map((theme, idx) => {
              const selected = idx === activeThemeIdx;
              return (
                <button
                  key={theme.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`thinking-tab-${theme.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`thinking-panel-${theme.slug}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectTheme(idx)}
                  data-cursor={`INSPECT ${theme.number}`}
                  className={`text-left py-6 px-4 transition-colors duration-200 cursor-pointer ${
                    selected
                      ? "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                      : "hover:bg-[var(--bg-paper)] text-[var(--ink-primary)]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="font-display text-2xl sm:text-3xl tracking-tight">
                      <span
                        className={`font-mono-tech text-xs mr-3 ${
                          selected
                            ? "text-[var(--accent-lime)]"
                            : "text-[var(--accent-red-text,var(--accent-red))]"
                        }`}
                      >
                        {theme.number} /
                      </span>
                      {theme.title}
                    </span>
                    <span
                      className={`font-mono-tech text-[10px] tracking-[0.16em] uppercase ${
                        selected
                          ? "text-[var(--accent-lime)]"
                          : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {selected ? "ACTIVE" : "SELECT"}
                    </span>
                  </div>
                  <p
                    className={`font-sans text-xs sm:text-sm leading-relaxed ${
                      selected
                        ? "opacity-85"
                        : "text-[var(--ink-secondary)]"
                    }`}
                  >
                    {theme.premise}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Editorial Essay & Interactive System Flow */}
          <div
            ref={panelRef}
            id={`thinking-panel-${activeTheme.slug}`}
            role="tabpanel"
            aria-labelledby={`thinking-tab-${activeTheme.slug}`}
            tabIndex={0}
            className="lg:col-span-7 border border-[var(--ink-primary)] bg-[var(--bg-paper)] p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule-hairline)] pb-3">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[var(--accent-red-text,var(--accent-red))]">
                  NOTEBOOK // {activeTheme.number} — {activeTheme.title}
                </span>
                <span className="text-xs font-sans">
                  <MarginNote
                    code={activeTheme.marginCode}
                    note={activeTheme.marginNote}
                    align="left"
                  >
                    Engineering note
                  </MarginNote>
                </span>
              </div>

              <p className="font-serif-editorial text-2xl sm:text-3xl leading-[1.2] tracking-tight">
                {activeTheme.observation}
              </p>

              {/* Principles */}
              <ul className="space-y-2 pt-2">
                {activeTheme.principles.map((p) => (
                  <li
                    key={p}
                    className="font-sans text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 text-[var(--ink-primary)]/90"
                  >
                    <span className="font-mono-tech text-[10px] bg-[var(--accent-lime)] text-[#171717] px-1 mt-0.5 border border-[#171717]">
                      +
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive System Flow Schematic */}
            <div className="border-t border-[var(--rule-hairline)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                  {activeTheme.diagramTitle}
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--ink-secondary)]">
                  CLICK NODE TO INSPECT
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                {activeTheme.diagramNodes.map((node, i) => {
                  const isNodeActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      aria-pressed={isNodeActive}
                      data-cursor="NODE"
                      className={`text-left p-3.5 border transition-colors duration-200 relative cursor-pointer ${
                        isNodeActive
                          ? "bg-[var(--accent-lime)] text-[#171717] border-[#171717] shadow-[3px_3px_0px_var(--ink-primary)]"
                          : "bg-[var(--bg-paper-alt)]/60 text-[var(--ink-primary)] border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="block font-mono-tech text-[9px] tracking-[0.16em] uppercase opacity-75 mb-1">
                        STAGE 0{i + 1}
                      </span>
                      <span className="block font-grotesk font-bold text-sm tracking-tight">
                        {node.label}
                      </span>
                      <span className="block font-mono-tech text-[10px] mt-0.5 opacity-80">
                        {node.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                ref={nodeNoteRef}
                aria-live="polite"
                className="mt-3 p-3.5 border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/40 font-mono-tech text-xs leading-relaxed"
              >
                <span className="text-[var(--accent-red-text,var(--accent-red))] mr-2 font-semibold">
                  [{activeNode.label}]
                </span>
                <span>{activeNode.note}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
