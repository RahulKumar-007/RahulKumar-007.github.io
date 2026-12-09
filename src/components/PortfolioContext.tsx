"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";

interface PortfolioContextValue {
  specimenMode: boolean;
  toggleSpecimenMode: () => void;
  gridOverlay: boolean;
  toggleGridOverlay: () => void;
  terminalOpen: boolean;
  setTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  secretNoteOpen: boolean;
  setSecretNoteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  reducedMotion: boolean;
  scrollProgress: number;
  activeSection: string;
  curtainState: { active: boolean; label: string };
  navigateWithEditorialTransition: (href: string, label?: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [specimenMode, setSpecimenMode] = useState(false);
  const [gridOverlay, setGridOverlay] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [secretNoteOpen, setSecretNoteOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("opening");
  const [curtainState, setCurtainState] = useState({
    active: false,
    label: "",
  });

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Sync HTML attributes for Specimen & Swiss Grid modes
  useEffect(() => {
    document.documentElement.dataset.specimen = specimenMode ? "true" : "false";
  }, [specimenMode]);

  useEffect(() => {
    document.documentElement.dataset.grid = gridOverlay ? "true" : "false";
  }, [gridOverlay]);

  // Lenis smooth scroll (disabled when reduced motion is preferred)
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, pathname]);

  // Scroll progress + active section observer
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = [
      "opening",
      "manifesto",
      "work",
      "thinking",
      "journey",
      "toolbox",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Global keyboard shortcuts (Easter eggs + Terminal)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (isInput) return;

      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        setSpecimenMode((prev) => !prev);
      } else if (e.shiftKey && e.key.toLowerCase() === "g") {
        e.preventDefault();
        setGridOverlay((prev) => !prev);
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
        setSecretNoteOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleSpecimenMode = useCallback(() => {
    setSpecimenMode((prev) => !prev);
  }, []);

  const toggleGridOverlay = useCallback(() => {
    setGridOverlay((prev) => !prev);
  }, []);

  const navigateWithEditorialTransition = useCallback(
    (href: string, label = "OPENING DOSSIER") => {
      if (reducedMotion || href.startsWith("#")) {
        router.push(href);
        return;
      }

      setCurtainState({ active: true, label });
      setTimeout(() => {
        router.push(href);
        setTimeout(() => {
          setCurtainState({ active: false, label: "" });
        }, 280);
      }, 240);
    },
    [reducedMotion, router]
  );

  return (
    <PortfolioContext.Provider
      value={{
        specimenMode,
        toggleSpecimenMode,
        gridOverlay,
        toggleGridOverlay,
        terminalOpen,
        setTerminalOpen,
        secretNoteOpen,
        setSecretNoteOpen,
        reducedMotion,
        scrollProgress,
        activeSection,
        curtainState,
        navigateWithEditorialTransition,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}
