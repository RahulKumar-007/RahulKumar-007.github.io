"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { DiagramEdge, DiagramNode } from "@/data/projects";
import { usePortfolio } from "@/components/PortfolioContext";

interface InteractiveArchitectureDiagramProps {
  title: string;
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

function wrapLabel(label: string, maxChars = 16): string[] {
  if (label.length <= maxChars) return [label];
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length <= 2) return lines;

  // Balance into two lines if word split yielded 3+ short segments
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function InteractiveArchitectureDiagram({
  title,
  caption,
  nodes,
  edges,
}: InteractiveArchitectureDiagramProps) {
  const { reducedMotion } = usePortfolio();
  const rawId = useId();
  const markerId = `arch-arrow-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const defaultNode = nodes.find((n) => n.highlight) ?? nodes[0];
  const [activeId, setActiveId] = useState<string>(defaultNode.id);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const boxWidth = 158;
  const boxHeight = 76;
  const marginX = 22;
  const yOffset = 5;
  const viewHeight = 260;

  // Compute uniform, generous column spacing so edge label pills never clip or overlap nodes
  const layout = useMemo(() => {
    const uniqueXs = Array.from(new Set(nodes.map((n) => n.x))).sort(
      (a, b) => a - b
    );
    const colCount = uniqueXs.length;
    const minGap = 112;
    const viewWidth =
      colCount <= 1
        ? boxWidth + marginX * 2
        : marginX * 2 + colCount * boxWidth + (colCount - 1) * minGap;

    const xForCol = new Map<number, number>();
    uniqueXs.forEach((rawX, colIdx) => {
      xForCol.set(
        rawX,
        marginX + boxWidth / 2 + colIdx * (boxWidth + minGap)
      );
    });

    const positionedNodes = nodes.map((node) => ({
      ...node,
      cx: xForCol.get(node.x) ?? node.x,
      cy: node.y + yOffset,
    }));

    const nodeMap = new Map(positionedNodes.map((n) => [n.id, n]));

    return { viewWidth, positionedNodes, nodeMap, colCount, minGap };
  }, [nodes]);

  const { viewWidth, positionedNodes, nodeMap, colCount, minGap } = layout;

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (reducedMotion || !detailRef.current) return;

    const tween = gsap.fromTo(
      detailRef.current,
      { opacity: 0.25, y: 6 },
      {
        opacity: 1,
        y: 0,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeId, reducedMotion]);

  const gridLinesX = useMemo(() => {
    const lines: number[] = [];
    for (let i = 1; i < colCount; i++) {
      lines.push(marginX + i * boxWidth + (i - 0.5) * minGap);
    }
    return lines;
  }, [colCount, minGap]);

  const computedEdges = useMemo(() => {
    return edges
      .map((edge) => {
        const from = nodeMap.get(edge.from);
        const to = nodeMap.get(edge.to);
        if (!from || !to) return null;

        const x1 = from.cx + boxWidth / 2;
        const y1 = from.cy;
        const x2 = to.cx - boxWidth / 2 - 2;
        const y2 = to.cy;
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const dy = y2 - y1;
        const labelOffsetY = Math.abs(dy) < 10 ? -15 : dy < 0 ? -14 : 15;
        const pillWidth = edge.label
          ? Math.max(54, Math.min(minGap - 8, edge.label.length * 4.8 + 14))
          : 0;

        return {
          key: `${edge.from}-${edge.to}`,
          d: `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`,
          midX,
          labelY: midY + labelOffsetY,
          pillWidth,
          label: edge.label,
        };
      })
      .filter((e): e is NonNullable<typeof e> => e !== null);
  }, [edges, nodeMap, minGap]);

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
      <div className="p-4 sm:p-6 overflow-x-auto" data-lenis-prevent>
        <svg
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          role="img"
          aria-label={title}
          className="w-full min-w-[740px] h-auto select-none"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <polygon points="0,1 8,4 0,7" fill="var(--ink-primary)" />
            </marker>
          </defs>

          {/* Subtle Blueprint Grid */}
          <path
            d={`M0 52H${viewWidth}M0 130H${viewWidth}M0 208H${viewWidth}${gridLinesX
              .map((gx) => `M${gx} 0V${viewHeight}`)
              .join("")}`}
            stroke="var(--ink-primary)"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Layer 1: Edge paths (always terminate cleanly at box borders) */}
          {computedEdges.map((edge) => (
            <path
              key={edge.key}
              d={edge.d}
              fill="none"
              stroke="var(--ink-primary)"
              strokeWidth="1.5"
              markerEnd={`url(#${markerId})`}
              className="transition-[stroke] duration-200"
            />
          ))}

          {/* Layer 2: Interactive Nodes */}
          {positionedNodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            const isFocused = focusedId === node.id;
            const rx = node.cx - boxWidth / 2;
            const ry = node.cy - boxHeight / 2;
            const lines = wrapLabel(node.label, 16);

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
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) {
                    setFocusedId(node.id);
                  }
                }}
                onBlur={() => setFocusedId(null)}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`Inspect ${node.label}`}
                className="cursor-pointer outline-none"
              >
                {/* Crisp high-contrast keyboard focus ring (both Paper & Specimen) */}
                {isFocused && (
                  <rect
                    x={rx - 4}
                    y={ry - 4}
                    width={boxWidth + 8}
                    height={boxHeight + 8}
                    fill="none"
                    stroke="var(--ink-primary)"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                )}

                {/* Hard editorial offset shadow when selected */}
                <rect
                  x={rx + 3}
                  y={ry + 3}
                  width={boxWidth}
                  height={boxHeight}
                  fill={isSelected ? "var(--ink-primary)" : "transparent"}
                  className="transition-[fill] duration-200"
                />

                {/* Main node plate */}
                <rect
                  x={rx}
                  y={ry}
                  width={boxWidth}
                  height={boxHeight}
                  fill={
                    isSelected
                      ? "var(--accent-lime)"
                      : node.highlight
                      ? "var(--ink-primary)"
                      : "var(--bg-paper)"
                  }
                  stroke="var(--ink-primary)"
                  strokeWidth={isSelected ? "2" : "1.25"}
                  className="transition-[fill,stroke-width] duration-200"
                />

                {/* Layer eyebrow */}
                <text
                  x={node.cx}
                  y={ry + 20}
                  textAnchor="middle"
                  fill={
                    isSelected
                      ? "#171717"
                      : node.highlight
                      ? "var(--accent-lime)"
                      : "var(--ink-secondary)"
                  }
                  fontFamily="var(--font-mono), ui-monospace, monospace"
                  fontSize="8"
                  letterSpacing="0.8"
                  className="transition-[fill] duration-200"
                >
                  {node.layer}
                </text>

                {/* Wrapped node label (never truncated) */}
                <text
                  x={node.cx}
                  y={lines.length === 1 ? ry + 48 : ry + 41}
                  textAnchor="middle"
                  fill={
                    isSelected
                      ? "#171717"
                      : node.highlight
                      ? "var(--bg-paper)"
                      : "var(--ink-primary)"
                  }
                  fontFamily="var(--font-grotesk), system-ui, sans-serif"
                  fontSize="9.8"
                  fontWeight="700"
                  className="transition-[fill] duration-200"
                >
                  {lines.map((line, i) => (
                    <tspan key={line} x={node.cx} dy={i === 0 ? 0 : 13.5}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}

          {/* Layer 3: Edge label pills rendered AFTER nodes with full gap clearance */}
          <g aria-hidden="true" pointerEvents="none">
            {computedEdges.map((edge) =>
              edge.label ? (
                <g
                  key={`pill-${edge.key}`}
                  transform={`translate(${edge.midX}, ${edge.labelY})`}
                >
                  <rect
                    x={-edge.pillWidth / 2}
                    y="-8.5"
                    width={edge.pillWidth}
                    height="17"
                    fill="var(--bg-paper)"
                    stroke="var(--ink-primary)"
                    strokeWidth="0.75"
                  />
                  <text
                    textAnchor="middle"
                    y="3"
                    fill="var(--ink-primary)"
                    fontFamily="var(--font-mono), ui-monospace, monospace"
                    fontSize="7.4"
                  >
                    {edge.label}
                  </text>
                </g>
              ) : null
            )}
          </g>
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
                aria-pressed={isSelected}
                className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1.5 border transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--accent-lime)] text-[#171717] border-[#171717] font-semibold"
                    : "bg-[var(--bg-paper-alt)]/50 text-[var(--ink-secondary)] border-[var(--rule-hairline)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {node.label}
              </button>
            );
          })}
        </div>

        <div
          ref={detailRef}
          aria-live="polite"
          className="border-l-2 border-[var(--accent-red)] pl-3.5 py-0.5"
        >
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
