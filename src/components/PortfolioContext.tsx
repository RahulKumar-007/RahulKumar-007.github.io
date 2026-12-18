"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollProgressCallback = (pct: number) => void;

interface ScrollToOptions {
  immediate?: boolean;
  offset?: number;
}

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
  activeSection: string;
  curtainState: { active: boolean; label: string };
  navigateWithEditorialTransition: (href: string, label?: string) => void;
  subscribeScrollProgress: (cb: ScrollProgressCallback) => () => void;
  scrollToTarget: (target: string | number, options?: ScrollToOptions) => void;
  setScrollLocked: (locked: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function computeScrollProgress(): number {
  if (typeof window === "undefined") return 0;
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight <= 0) return 0;
  return Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
}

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

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [specimenMode, setSpecimenMode] = useState(false);
  const [gridOverlay, setGridOverlay] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [secretNoteOpen, setSecretNoteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("opening");
  const [curtainState, setCurtainState] = useState({
    active: false,
    label: "",
  });

  const lenisRef = useRef<Lenis | null>(null);
  const scrollListenersRef = useRef<Set<ScrollProgressCallback>>(new Set());
  const lastProgressRef = useRef(-1);
  const scrollLockCountRef = useRef(0);
  const transitionTimersRef = useRef<{
    route: number | null;
    exit: number | null;
  }>({ route: null, exit: null });
  const isTransitioningRef = useRef(false);
  const prevPathnameRef = useRef<string | null>(null);

  const clearTransitionTimers = useCallback(() => {
    if (transitionTimersRef.current.route !== null) {
      window.clearTimeout(transitionTimersRef.current.route);
      transitionTimersRef.current.route = null;
    }
    if (transitionTimersRef.current.exit !== null) {
      window.clearTimeout(transitionTimersRef.current.exit);
      transitionTimersRef.current.exit = null;
    }
  }, []);

  const emitScrollProgress = useCallback((forcedPct?: number) => {
    const pct =
      typeof forcedPct === "number"
        ? Math.min(100, Math.max(0, forcedPct))
        : computeScrollProgress();
    const prev = lastProgressRef.current;
    const hitEdge = (pct === 0 || pct === 100) && pct !== prev;
    if (!hitEdge && prev !== -1 && Math.abs(pct - prev) < 0.05) {
      return;
    }
    lastProgressRef.current = pct;
    scrollListenersRef.current.forEach((cb) => cb(pct));
  }, []);

  const subscribeScrollProgress = useCallback((cb: ScrollProgressCallback) => {
    scrollListenersRef.current.add(cb);
    cb(computeScrollProgress());
    return () => {
      scrollListenersRef.current.delete(cb);
    };
  }, []);

  const applyScrollLockState = useCallback(() => {
    const locked = scrollLockCountRef.current > 0;
    const lenis = lenisRef.current;
    if (locked) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      lenis?.start();
    }
  }, []);

  const setScrollLocked = useCallback(
    (locked: boolean) => {
      if (locked) {
        scrollLockCountRef.current += 1;
      } else {
        scrollLockCountRef.current = Math.max(0, scrollLockCountRef.current - 1);
      }
      applyScrollLockState();
    },
    [applyScrollLockState]
  );

  const scrollToTarget = useCallback(
    (target: string | number, options?: ScrollToOptions) => {
      const offset = options?.offset ?? -56;
      const immediate = Boolean(options?.immediate || reducedMotion);
      const lenis = lenisRef.current;

      if (typeof target === "number") {
        if (lenis && !reducedMotion) {
          lenis.scrollTo(target, { immediate });
        } else {
          window.scrollTo({
            top: target,
            behavior: immediate ? "auto" : "smooth",
          });
        }
        return;
      }

      const id = target.startsWith("#") ? target.slice(1) : target;
      const el =
        document.getElementById(id) || document.querySelector<HTMLElement>(target);
      if (!el) return;

      if (lenis && !reducedMotion) {
        lenis.scrollTo(el, { immediate, offset });
      } else {
        const top = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY + offset
        );
        window.scrollTo({
          top,
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion]
  );

  // Sync HTML attributes & theme-color meta for Specimen & Swiss Grid modes
  useEffect(() => {
    document.documentElement.dataset.specimen = specimenMode ? "true" : "false";
    const themeColor = specimenMode ? "#141413" : "#F4F1E9";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = themeColor;
  }, [specimenMode]);

  useEffect(() => {
    document.documentElement.dataset.grid = gridOverlay ? "true" : "false";
  }, [gridOverlay]);

  // Cleanup any pending timers or overflow lock on unmount
  useEffect(() => {
    return () => {
      clearTransitionTimers();
      document.documentElement.style.overflow = "";
    };
  }, [clearTransitionTimers]);

  // Single Lenis instance per reducedMotion setting, synced with GSAP ticker
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      const onScroll = () => emitScrollProgress();
      const onResize = () => {
        emitScrollProgress();
        ScrollTrigger.refresh();
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    if (scrollLockCountRef.current > 0) {
      lenis.stop();
    }

    const onLenisScroll = ({ progress }: { progress: number }) => {
      ScrollTrigger.update();
      emitScrollProgress(progress * 100);
    };

    lenis.on("scroll", onLenisScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
      emitScrollProgress();
    };

    window.addEventListener("resize", onResize, { passive: true });
    emitScrollProgress();

    return () => {
      window.removeEventListener("resize", onResize);
      lenis.off("scroll", onLenisScroll);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, emitScrollProgress]);

  // Handle route changes without recreating Lenis
  useEffect(() => {
    const isInitial = prevPathnameRef.current === null;
    const pathChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!pathChanged) return;

    const hash = window.location.hash;
    let rafId = 0;
    let timerId = 0;

    rafId = window.requestAnimationFrame(() => {
      if (hash) {
        scrollToTarget(hash, { immediate: isInitial, offset: -56 });
      } else if (!isInitial) {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      }
      lastProgressRef.current = -1;
      emitScrollProgress();

      timerId = window.setTimeout(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
        emitScrollProgress();
      }, 60);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [pathname, reducedMotion, scrollToTarget, emitScrollProgress]);

  // Active section observer (home route)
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
      // Same-page or home hash anchors skip the black curtain
      if (href.startsWith("#")) {
        scrollToTarget(href, { offset: -56 });
        window.history.replaceState(null, "", href);
        return;
      }

      if (href.startsWith("/#")) {
        const hash = href.slice(1);
        if (pathname === "/") {
          scrollToTarget(hash, { offset: -56 });
          window.history.replaceState(null, "", href);
          return;
        }
        clearTransitionTimers();
        isTransitioningRef.current = false;
        setCurtainState((prev) => ({ ...prev, active: false }));
        router.push(href);
        return;
      }

      // Same route guard
      const normalizedHref = href.replace(/\/+$/, "") || "/";
      const normalizedPath = pathname.replace(/\/+$/, "") || "/";
      if (normalizedHref === normalizedPath) {
        scrollToTarget(0, { offset: 0 });
        return;
      }

      if (reducedMotion) {
        router.push(href);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      clearTransitionTimers();
      setCurtainState({ active: true, label });

      transitionTimersRef.current.route = window.setTimeout(() => {
        transitionTimersRef.current.route = null;
        router.push(href);
        transitionTimersRef.current.exit = window.setTimeout(() => {
          transitionTimersRef.current.exit = null;
          isTransitioningRef.current = false;
          setCurtainState((prev) => ({ ...prev, active: false }));
        }, 280);
      }, 240);
    },
    [pathname, reducedMotion, router, scrollToTarget, clearTransitionTimers]
  );

  const contextValue = useMemo<PortfolioContextValue>(
    () => ({
      specimenMode,
      toggleSpecimenMode,
      gridOverlay,
      toggleGridOverlay,
      terminalOpen,
      setTerminalOpen,
      secretNoteOpen,
      setSecretNoteOpen,
      reducedMotion,
      activeSection,
      curtainState,
      navigateWithEditorialTransition,
      subscribeScrollProgress,
      scrollToTarget,
      setScrollLocked,
    }),
    [
      specimenMode,
      toggleSpecimenMode,
      gridOverlay,
      toggleGridOverlay,
      terminalOpen,
      secretNoteOpen,
      reducedMotion,
      activeSection,
      curtainState,
      navigateWithEditorialTransition,
      subscribeScrollProgress,
      scrollToTarget,
      setScrollLocked,
    ]
  );

  return (
    <PortfolioContext.Provider value={contextValue}>
      {children}
    </PortfolioContext.Provider>
  );
}
