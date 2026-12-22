"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { MOTION_STORAGE_KEY, type MotionMode } from "@/config/animations";

interface MotionContextValue {
  mode: MotionMode;
  setMode: (mode: MotionMode) => void;
  resetToAuto: () => void;
  isFull: boolean;
  isBalanced: boolean;
  isReduced: boolean;
  prefersOSReduced: boolean;
  hasUserOverride: boolean;
  ready: boolean;
}

const MotionContext = createContext<MotionContextValue | null>(null);

function isValidMode(val: unknown): val is MotionMode {
  return val === "full" || val === "balanced" || val === "reduced";
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [prefersOSReduced, setPrefersOSReduced] = useState(false);
  const [overrideMode, setOverrideMode] = useState<MotionMode | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [ready, setReady] = useState(false);

  // Sync OS preference, saved preference, viewport default, and tab visibility
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    const readSaved = () => {
      try {
        const raw = window.localStorage.getItem(MOTION_STORAGE_KEY);
        if (isValidMode(raw)) setOverrideMode(raw);
      } catch {
        // localStorage unavailable (private browsing / restricted context)
      }
    };

    const syncViewport = () => setIsMobileViewport(mqMobile.matches);
    const syncOS = () => setPrefersOSReduced(mq.matches);
    const syncVisibility = () => {
      document.documentElement.dataset.tabHidden = document.hidden ? "true" : "false";
    };

    const rafId = window.requestAnimationFrame(() => {
      syncOS();
      syncViewport();
      readSaved();
      syncVisibility();
      setReady(true);
    });

    mq.addEventListener("change", syncOS);
    mqMobile.addEventListener("change", syncViewport);
    document.addEventListener("visibilitychange", syncVisibility);

    const onStorage = (e: StorageEvent) => {
      if (e.key === MOTION_STORAGE_KEY) {
        if (isValidMode(e.newValue)) setOverrideMode(e.newValue);
        else setOverrideMode(null);
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", syncOS);
      mqMobile.removeEventListener("change", syncViewport);
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const mode: MotionMode = useMemo(() => {
    if (overrideMode) return overrideMode;
    if (prefersOSReduced) return "reduced";
    return isMobileViewport ? "balanced" : "full";
  }, [overrideMode, prefersOSReduced, isMobileViewport]);

  useEffect(() => {
    document.documentElement.dataset.motionMode = mode;
  }, [mode]);

  const setMode = useCallback((next: MotionMode) => {
    setOverrideMode(next);
    document.documentElement.dataset.motionMode = next;
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const resetToAuto = useCallback(() => {
    setOverrideMode(null);
    try {
      window.localStorage.removeItem(MOTION_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({
      mode,
      setMode,
      resetToAuto,
      isFull: mode === "full",
      isBalanced: mode === "balanced",
      isReduced: mode === "reduced",
      prefersOSReduced,
      hasUserOverride: overrideMode !== null,
      ready,
    }),
    [mode, setMode, resetToAuto, prefersOSReduced, overrideMode, ready]
  );

  return (
    <MotionContext.Provider value={value}>
      <MotionConfig reducedMotion={mode === "reduced" ? "always" : "user"}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotionMode(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotionMode must be used inside MotionProvider");
  }
  return ctx;
}
