"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface MotionContextValue {
  motionPaused: boolean;
  toggleMotion: () => void;
  setMotionPaused: (paused: boolean) => void;
  mounted: boolean;
}

const MotionContext = createContext<MotionContextValue | undefined>(undefined);

const STORAGE_KEY = "portfolio-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionPaused, setMotionPausedState] = useState(false);
  const [mounted, setMounted] = useState(false);

  const applyMotion = useCallback((paused: boolean) => {
    const root = document.documentElement;
    if (paused) {
      root.classList.add("motion-paused");
      root.classList.remove("motion-enabled");
    } else {
      root.classList.remove("motion-paused");
      root.classList.add("motion-enabled");
    }
    try {
      localStorage.setItem(STORAGE_KEY, paused ? "paused" : "enabled");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    let initialPaused = false;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "paused") {
        initialPaused = true;
      } else if (stored === "enabled") {
        initialPaused = false;
      } else {
        initialPaused = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
      }
    } catch {
      initialPaused = false;
    }
    setMotionPausedState(initialPaused);
    const root = document.documentElement;
    if (initialPaused) {
      root.classList.add("motion-paused");
      root.classList.remove("motion-enabled");
    } else {
      root.classList.remove("motion-paused");
      root.classList.add("motion-enabled");
    }
    setMounted(true);
  }, []);

  const setMotionPaused = useCallback(
    (paused: boolean) => {
      setMotionPausedState(paused);
      applyMotion(paused);
    },
    [applyMotion]
  );

  const toggleMotion = useCallback(() => {
    setMotionPausedState((prev) => {
      const next = !prev;
      applyMotion(next);
      return next;
    });
  }, [applyMotion]);

  return (
    <MotionContext.Provider
      value={{ motionPaused, toggleMotion, setMotionPaused, mounted }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotion must be used within a MotionProvider");
  }
  return ctx;
}
