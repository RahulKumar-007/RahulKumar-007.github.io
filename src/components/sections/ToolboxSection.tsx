"use client";

import React, { useState } from "react";
import { TOOLBOX_SECTION } from "@/data/toolbox";

export function ToolboxSection() {
  const [selectedTool, setSelectedTool] = useState<{
    name: string;
    context: string;
    cluster: string;
  }>({
    name: TOOLBOX_SECTION.clusters[0].items[0].name,
    context: TOOLBOX_SECTION.clusters[0].items[0].context,
    cluster: TOOLBOX_SECTION.clusters[0].title,
  });

  return (
    <section
      id="toolbox"
      aria-labelledby="toolbox-heading"
      className="border-b border-[var(--rule-strong)] py-16 sm:py-24 lg:py-28 bg-[var(--bg-paper-alt)]/35"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-3">
            <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--ink-secondary)]">
              {`SEC. ${TOOLBOX_SECTION.folio} // THE TOOLBOX`}
            </span>
          </div>
          <div className="lg:col-span-9 space-y-4">
            <h2
              id="toolbox-heading"
              className="font-display text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.95] tracking-tight uppercase"
            >
              {TOOLBOX_SECTION.heading}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
              {TOOLBOX_SECTION.subtitle}
            </p>
          </div>
        </div>

        {/* Live Context Inspector Strip */}
        <div className="my-8 border border-[var(--ink-primary)] bg-[var(--bg-paper)] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 bg-[#D7FF3F] text-[#171717] border border-[#171717]">
              INDEX SPECIMEN
            </span>
            <span className="font-grotesk font-bold text-sm sm:text-base">
              {selectedTool.name}
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)] uppercase">
              [{selectedTool.cluster}]
            </span>
          </div>
          <p className="font-mono-tech text-xs text-[var(--ink-secondary)]">
            {selectedTool.context}
          </p>
        </div>

        {/* Annotated Technical Index Table */}
        <div className="divide-y divide-[var(--rule-hairline)] border-y border-[var(--rule-hairline)]">
          {TOOLBOX_SECTION.clusters.map((cluster) => (
            <div
              key={cluster.code}
              className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#E34234] block">
                  {cluster.code}
                </span>
                <h3 className="font-grotesk font-bold text-xl sm:text-2xl tracking-tight">
                  {cluster.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[var(--ink-secondary)] max-w-sm">
                  {cluster.annotation}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {cluster.items.map((tool) => {
                  const isActive = selectedTool.name === tool.name;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() =>
                        setSelectedTool({
                          name: tool.name,
                          context: tool.context,
                          cluster: cluster.title,
                        })
                      }
                      onMouseEnter={() =>
                        setSelectedTool({
                          name: tool.name,
                          context: tool.context,
                          cluster: cluster.title,
                        })
                      }
                      data-cursor="SPEC"
                      className={`font-grotesk text-sm sm:text-base font-medium px-3.5 py-2 border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#171717] text-[#F4F1E9] border-[#171717]"
                          : "bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
                      }`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
