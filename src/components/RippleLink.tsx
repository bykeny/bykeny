"use client";

import { useState, type AnchorHTMLAttributes, type PointerEvent } from "react";
import { useMotion } from "./MotionProvider";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

type RippleLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function RippleLink({
  className = "",
  onPointerDown,
  children,
  ...props
}: RippleLinkProps) {
  const { motionPaused } = useMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handlePointerDown = (e: PointerEvent<HTMLAnchorElement>) => {
    onPointerDown?.(e);
    if (motionPaused) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 600);
  };

  return (
    <a
      {...props}
      onPointerDown={handlePointerDown}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="ripple-wave"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
    </a>
  );
}
