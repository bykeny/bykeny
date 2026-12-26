"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./MotionProvider";
import { useTheme } from "./ThemeProvider";

const TOKENS = ["0", "1", "{}", "=>", "::", "<T>", "SQL", "200", "423", ".NET", "TS", "API"];
const CELL_SIZE = 34;
const FRAME_INTERVAL_MS = 95;

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionPaused, mounted } = useMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let rafId = 0;
    let lastTick = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(1, Math.floor(width / CELL_SIZE));
      drops = Array.from({ length: cols }, () => Math.random() * (height / 16));
    };

    const drawStaticSeed = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '11px "JetBrains Mono Variable", ui-monospace, monospace';
      ctx.fillStyle = theme === "dark" ? "#38bdf8" : "#0284c7";
      for (let i = 0; i < drops.length; i++) {
        const x = i * CELL_SIZE + 8;
        const y = ((drops[i] * 16) % Math.max(1, height)) + 16;
        const token = TOKENS[(i * 7) % TOKENS.length];
        ctx.globalAlpha = 0.28 + (i % 3) * 0.14;
        ctx.fillText(token, x, y);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (motionPaused || !isVisible || !isPageVisible) return;

      if (now - lastTick >= FRAME_INTERVAL_MS) {
        lastTick = now;

        // Clear softly with destination-out so trails work cleanly over both dark & light themes
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.085)";
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        ctx.font = '11px "JetBrains Mono Variable", ui-monospace, monospace';
        ctx.fillStyle = theme === "dark" ? "#38bdf8" : "#0284c7";

        for (let i = 0; i < drops.length; i++) {
          const x = i * CELL_SIZE + 8;
          const y = drops[i] * 16;
          if (Math.random() > 0.45) {
            const token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
            ctx.fillText(token, x, y);
          }

          if (y > height + 40 && Math.random() > 0.965) {
            drops[i] = 0;
          } else {
            drops[i] += 0.42;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (!motionPaused && isVisible && isPageVisible) {
        lastTick = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawStaticSeed();
    if (mounted && !motionPaused) {
      startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (motionPaused) {
        drawStaticSeed();
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoop();
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [motionPaused, mounted, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-canvas-mask pointer-events-none absolute inset-0 h-full w-full opacity-[0.1] dark:opacity-[0.16]"
    />
  );
}
