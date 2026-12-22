"use client";

import { useState } from "react";

interface ProjectScreenshotProps {
  src: string;
  alt: string;
}

export function ProjectScreenshot({ src, alt }: ProjectScreenshotProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <div className="mb-4 overflow-hidden rounded-lg border border-border bg-background">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}
