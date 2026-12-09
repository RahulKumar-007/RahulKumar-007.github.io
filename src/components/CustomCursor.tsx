"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePortfolio } from "./PortfolioContext";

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
  const { reducedMotion } = usePortfolio();
  const finePointer = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getPointerServerSnapshot
  );
  const enabled = finePointer && !reducedMotion;

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<"default" | "accent" | "link">("default");
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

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

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button"
      ) as HTMLElement | null;

      if (target) {
        const customLabel = target.getAttribute("data-cursor");
        const cursorTone = target.getAttribute("data-cursor-tone");
        if (customLabel) {
          setLabel(customLabel);
          setVariant(cursorTone === "accent" ? "accent" : "link");
        } else {
          setLabel(null);
          setVariant("link");
        }
      } else {
        setLabel(null);
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.24;
      p.y += (p.ty - p.y) * 0.24;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      {label ? (
        <div
          className={`px-2.5 py-1 border border-[#171717] font-mono-tech text-[10px] tracking-[0.14em] uppercase whitespace-nowrap shadow-[2px_2px_0px_#171717] transition-colors duration-150 ${
            variant === "accent"
              ? "bg-[#D7FF3F] text-[#171717]"
              : "bg-[#171717] text-[#F4F1E9]"
          }`}
        >
          {label}
        </div>
      ) : (
        <div
          className={`transition-all duration-150 flex items-center justify-center ${
            variant === "link"
              ? "w-7 h-7 border border-[#171717] bg-[#D7FF3F]/80"
              : "w-3.5 h-3.5 border border-[#171717] bg-[#D7FF3F]"
          }`}
        >
          <span className="w-1 h-1 bg-[#171717]" />
        </div>
      )}
    </div>
  );
}
