"use client";

import React, { useState } from "react";
import { DiagramEdge, DiagramNode } from "@/data/projects";

interface InteractiveArchitectureDiagramProps {
  title: string;
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export function InteractiveArchitectureDiagram({
  title,
  caption,
  nodes,
  edges,
}: InteractiveArchitectureDiagramProps) {
  const defaultNode = nodes.find((n) => n.highlight) ?? nodes[0];
  const [activeId, setActiveId] = useState<string>(defaultNode.id);

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const boxWidth = 158;
  const boxHeight = 68;

  return (
    <div className="border border-[var(--ink-primary)] bg-[var(--bg-paper-alt)]/50">
      {/* Header */}
      <div className="px-4 sm:px-6 py-3 border-b border-[var(--ink-primary)] bg-[var(--bg-paper)] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase font-semibold">
          {title}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
          {caption}
        </span>
      </div>

      {/* SVG Topology Canvas */}
      <div className="p-4 sm:p-6 overflow-x-auto">
        <svg
          viewBox="0 0 890 250"
          role="img"
          aria-label={title}
          className="w-full min-w-[640px] h-auto select-none"
        >
          <defs>
            <marker
              id="arch-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <polygon points="0,1 8,4 0,7" fill="#171717" />
            </marker>
          </defs>

          {/* Subtle Blueprint Grid */}
          <path
            d="M0 50H890M0 125H890M0 200H890M178 0V250M356 0V250M534 0V250M712 0V250"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Edges */}
          {edges.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const x1 = from.x + boxWidth / 2;
            const y1 = from.y;
            const x2 = to.x - boxWidth / 2 - 4;
            const y2 = to.y;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke="#171717"
                  strokeWidth="1.6"
                  markerEnd="url(#arch-arrow)"
                />
                {edge.label && (
                  <g transform={`translate(${midX}, ${midY - 8})`}>
                    <rect
                      x="-38"
                      y="-9"
                      width="76"
                      height="16"
                      fill="#F4F1E9"
                      stroke="#171717"
                      strokeWidth="0.75"
                    />
                    <text
                      textAnchor="middle"
                      y="3"
                      fill="#171717"
                      fontFamily="monospace"
                      fontSize="8.5"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive Nodes */}
          {nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            const rx = node.x - boxWidth / 2 + 24;
            const ry = node.y - boxHeight / 2;

            return (
              <g
                key={node.id}
                onClick={() => setActiveId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`Inspect ${node.label}`}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={rx + 3}
                  y={ry + 3}
                  width={boxWidth}
                  height={boxHeight}
                  fill={isSelected ? "#171717" : "transparent"}
                />
                <rect
                  x={rx}
                  y={ry}
                  width={boxWidth}
                  height={boxHeight}
                  fill={
                    isSelected
                      ? "#D7FF3F"
                      : node.highlight
                      ? "#171717"
                      : "#F4F1E9"
                  }
                  stroke="#171717"
                  strokeWidth={isSelected ? "2" : "1.25"}
                />
                <text
                  x={rx + 10}
                  y={ry + 20}
                  fill={
                    isSelected
                      ? "#E34234"
                      : node.highlight
                      ? "#D7FF3F"
                      : "#5A5954"
                  }
                  fontFamily="monospace"
                  fontSize="8.5"
                  letterSpacing="0.8"
                >
                  {node.layer}
                </text>
                <text
                  x={rx + 10}
                  y={ry + 42}
                  fill={
                    isSelected
                      ? "#171717"
                      : node.highlight
                      ? "#F4F1E9"
                      : "#171717"
                  }
                  fontFamily="sans-serif"
                  fontSize="11"
                  fontWeight="bold"
                >
                  {node.label.length > 20
                    ? `${node.label.slice(0, 19)}…`
                    : node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Synchronized Accessible Node Buttons + Detail Inspector */}
      <div className="border-t border-[var(--ink-primary)] bg-[var(--bg-paper)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1.5 border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#D7FF3F] text-[#171717] border-[#171717] font-semibold"
                    : "bg-[var(--bg-paper-alt)]/50 text-[var(--ink-secondary)] border-[var(--rule-hairline)] hover:border-[var(--ink-primary)]"
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>

        <div className="border-l-2 border-[#E34234] pl-3.5 py-0.5">
          <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)] mb-1">
            {activeNode.layer} — {activeNode.label}
          </p>
          <p className="font-sans text-sm leading-relaxed">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
