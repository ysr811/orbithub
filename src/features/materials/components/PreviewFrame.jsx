"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const VIEWER_SETTLE_DELAY_MS = 1200;

export default function PreviewFrame({ previewUrl, title }) {
  const [isReady, setIsReady] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFrameLoad = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    // Google Drive's /preview iframe fires onLoad on its HTML shell before page 1 renders
    timerRef.current = setTimeout(() => {
      setIsReady(true);
    }, VIEWER_SETTLE_DELAY_MS);
  };

  return (
    <div className="relative w-full h-[70dvh] min-h-[480px] lg:h-[78dvh] rounded-2xl border border-border bg-card overflow-hidden">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-10 bg-muted/70 skeleton-shimmer pointer-events-none transition-opacity duration-500",
          isReady ? "opacity-0" : "opacity-100"
        )}
      />

      <iframe
        src={previewUrl}
        title={title}
        allow="autoplay"
        allowFullScreen
        onLoad={handleFrameLoad}
        className={cn(
          "relative z-0 w-full h-full border-0 transition-opacity duration-500",
          isReady ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
