"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePortfolio } from "./PortfolioContext";

type CursorVariant = "default" | "accent" | "link";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getPointerServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const { reducedMotion, specimenMode } = usePortfolio();
  const finePointer = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getPointerServerSnapshot
  );
  const enabled = finePointer && !reducedMotion;

  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    visible: false,
    rafId: 0,
    lastTime: 0,
  });
  const stateRef = useRef<{ label: string | null; variant: CursorVariant }>({
    label: null,
    variant: "default",
  });

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add("custom-cursor-active");
    } else {
      document.documentElement.classList.remove("custom-cursor-active");
    }
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const p = posRef.current;
    p.visible = false;
    p.rafId = 0;
    p.lastTime = 0;

    const applyTransform = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const setCursorOpacity = (visible: boolean) => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = visible ? "1" : "0";
      }
    };

    const updateTargetMeta = (el: EventTarget | null) => {
      const hit =
        el instanceof HTMLElement
          ? (el.closest("[data-cursor], a, button") as HTMLElement | null)
          : null;

      let nextLabel: string | null = null;
      let nextVariant: CursorVariant = "default";

      if (hit) {
        const customLabel = hit.getAttribute("data-cursor");
        const cursorTone = hit.getAttribute("data-cursor-tone");
        if (customLabel) {
          nextLabel = customLabel;
          nextVariant = cursorTone === "accent" ? "accent" : "link";
        } else {
          nextLabel = null;
          nextVariant = "link";
        }
      }

      if (stateRef.current.label !== nextLabel) {
        stateRef.current.label = nextLabel;
        setLabel(nextLabel);
      }
      if (stateRef.current.variant !== nextVariant) {
        stateRef.current.variant = nextVariant;
        setVariant(nextVariant);
      }
    };

    const tick = (now: number) => {
      const dt = p.lastTime
        ? Math.min(0.05, Math.max(0.001, (now - p.lastTime) / 1000))
        : 1 / 60;
      p.lastTime = now;

      const factor = 1 - Math.exp(-16 * dt);
      p.x += (p.tx - p.x) * factor;
      p.y += (p.ty - p.y) * factor;

      if (Math.hypot(p.tx - p.x, p.ty - p.y) < 0.1) {
        p.x = p.tx;
        p.y = p.ty;
        applyTransform();
        p.rafId = 0;
        p.lastTime = 0;
        return;
      }

      applyTransform();
      p.rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!p.rafId) {
        p.lastTime = 0;
        p.rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      p.tx = e.clientX;
      p.ty = e.clientY;
      if (!p.visible) {
        p.visible = true;
        p.x = e.clientX;
        p.y = e.clientY;
        applyTransform();
        setCursorOpacity(true);
        updateTargetMeta(e.target);
        return;
      }
      scheduleTick();
    };

    const onOver = (e: MouseEvent) => {
      updateTargetMeta(e.target);
    };

    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        p.visible = false;
        setCursorOpacity(false);
        return;
      }
      updateTargetMeta(e.relatedTarget);
    };

    const onLeave = () => {
      p.visible = false;
      setCursorOpacity(false);
      if (stateRef.current.label !== null) {
        stateRef.current.label = null;
        setLabel(null);
      }
      if (stateRef.current.variant !== "default") {
        stateRef.current.variant = "default";
        setVariant("default");
      }
    };

    setCursorOpacity(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
      if (p.rafId) {
        window.cancelAnimationFrame(p.rafId);
        p.rafId = 0;
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const isExpanded = variant === "link" && !label;
  const labelBorder = specimenMode
    ? "border-[#D7FF3F]/80 shadow-[2px_2px_0px_rgba(215,255,63,0.45)]"
    : "border-[#171717] shadow-[2px_2px_0px_#171717]";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        opacity: 0,
        transform: "translate3d(0px, 0px, 0) translate(-50%, -50%)",
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] will-change-transform transition-opacity duration-150 ease-out"
    >
      <div className="relative flex items-center justify-center">
        {/* Default / Link Dot (fixed box size; animates transform/opacity/bg only) */}
        <div
          className={`w-7 h-7 flex items-center justify-center border transition-[transform,opacity,background-color] duration-150 ease-out will-change-transform ${
            specimenMode ? "border-[#D7FF3F]/85" : "border-[#171717]"
          } ${
            label
              ? "opacity-0 scale-50 bg-[#D7FF3F]"
              : isExpanded
              ? "opacity-100 scale-100 bg-[#D7FF3F]/80"
              : "opacity-100 scale-50 bg-[#D7FF3F]"
          }`}
        >
          <span className="w-1.5 h-1.5 bg-[#171717]" />
        </div>

        {/* Floating Label Pill */}
        <div
          className={`absolute px-2.5 py-1 border font-mono-tech text-[10px] tracking-[0.14em] uppercase whitespace-nowrap transition-[transform,opacity,background-color,color] duration-150 ease-out will-change-transform ${labelBorder} ${
            variant === "accent"
              ? "bg-[#D7FF3F] text-[#171717]"
              : specimenMode
              ? "bg-[#141413] text-[#F4F1E9]"
              : "bg-[#171717] text-[#F4F1E9]"
          } ${
            label
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90 pointer-events-none"
          }`}
        >
          {label ?? ""}
        </div>
      </div>
    </div>
  );
}
