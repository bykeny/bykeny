"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotion } from "./MotionProvider";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { motionPaused, mounted } = useMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    if (motionPaused) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [motionPaused, mounted]);

  const show = motionPaused || visible;

  return (
    <div
      ref={ref}
      className={`reveal ${show ? "is-visible" : ""} ${className}`}
      style={
        !motionPaused && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
