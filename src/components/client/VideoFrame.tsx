"use client";

// =======================>> React
import { useEffect, useState } from "react";

interface VideoFrameProps {
  src: string;
  title: string;
  className?: string;
}

// Pulses a skeleton until the iframe fires onLoad. The iframe mounts only
// after hydration so a load event that fires before React attaches onLoad
// can't leave the skeleton stuck.
export function VideoFrame({ src, title, className = "" }: VideoFrameProps) {
  const [mounted, setMounted] = useState(false);
  // Tracking the loaded src (not a boolean) re-shows the skeleton when src
  // flips between autoplay/paused URLs and the iframe reloads.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const loaded = loadedSrc === src;

  useEffect(() => setMounted(true), []);

  return (
    <div className="relative size-full">
      {!loaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-accent" />}
      {mounted && (
        <iframe
          src={src}
          title={title}
          frameBorder="0"
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoadedSrc(src)}
          className={`size-full animation ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        />
      )}
    </div>
  );
}
