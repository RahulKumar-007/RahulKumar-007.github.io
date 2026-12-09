"use client";

import React, { useState } from "react";
import { THINKING_SECTION } from "@/data/thinking";
import { MarginNote } from "@/components/MarginNote";

export function ThinkingSection() {
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState<string>(
    THINKING_SECTION.themes[0].diagramNodes[0].id
  );

  const activeTheme = THINKING_SECTION.themes[activeThemeIdx];
  const activeNode =
    activeTheme.diagramNodes.find((n) => n.id === activeNodeId) ??
    activeTheme.diagramNodes[0];

  const handleSelectTheme = (idx: number) => {
    setActiveThemeIdx(idx);
    setActiveNodeId(THINKING_SECTION.themes[idx].diagramNodes[0].id);
  };

  return (
    <section
      id="thinking"
      aria-labelledby="thinking-heading"
      className="border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28 bg-[var(--bg-paper-alt)]/45"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-hairline)]">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10">
          {/* Pillar Index List */}
          <div
            className="lg:col-span-5 flex flex-col divide-y divide-[var(--rule-hairline)] border-y border-[var(--rule-hairline)]"
            role="tablist"
            aria-label="Engineering thinking pillars"
          >
            {THINKING_SECTION.themes.map((theme, idx) => {
              const selected = idx === activeThemeIdx;
              return (
                <button
                  key={theme.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTheme(idx)}
                  data-cursor={`INSPECT ${theme.number}`}
                  className={`text-left py-6 px-4 transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#171717] text-[#F4F1E9]"
                      : "hover:bg-[var(--bg-paper)] text-[var(--ink-primary)]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="font-display text-2xl sm:text-3xl tracking-tight">
                      <span
                        className={`font-mono-tech text-xs mr-3 ${
                          selected ? "text-[#D7FF3F]" : "text-[#E34234]"
                        }`}
                      >
                        {theme.number} /
                      </span>
                      {theme.title}
                    </span>
                    <span
                      className={`font-mono-tech text-[10px] tracking-[0.16em] uppercase ${
                        selected ? "text-[#D7FF3F]" : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {selected ? "ACTIVE" : "SELECT"}
                    </span>
                  </div>
                  <p
                    className={`font-sans text-xs sm:text-sm leading-relaxed ${
                      selected ? "text-[#F4F1E9]/85" : "text-[var(--ink-secondary)]"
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
            role="tabpanel"
            aria-label={`${activeTheme.title} engineering notes`}
            className="lg:col-span-7 border border-[var(--ink-primary)] bg-[var(--bg-paper)] p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule-hairline)] pb-3">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E34234]">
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
                    <span className="font-mono-tech text-[10px] bg-[#D7FF3F] text-[#171717] px-1 mt-0.5 border border-[#171717]">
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
                      data-cursor="NODE"
                      className={`text-left p-3.5 border transition-colors relative cursor-pointer ${
                        isNodeActive
                          ? "bg-[#D7FF3F] text-[#171717] border-[#171717] shadow-[3px_3px_0px_#171717]"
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

              <div className="mt-3 p-3.5 border border-[var(--rule-hairline)] bg-[var(--bg-paper-alt)]/40 font-mono-tech text-xs leading-relaxed">
                <span className="text-[#E34234] mr-2 font-semibold">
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
