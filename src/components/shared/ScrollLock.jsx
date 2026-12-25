"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

let lockCount = 0;

/**
 * Locks page scroll while mounted and guarantees cleanup when unmounted
 * or hidden by Next.js / React Activity route transitions.
 */
export default function ScrollLock() {
  const lenis = useLenis();

  useEffect(() => {
    lockCount += 1;
    if (lockCount === 1) {
      document.documentElement.classList.add("scroll-locked");
      lenis?.stop();
    }

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.documentElement.classList.remove("scroll-locked");
        lenis?.start();
      }
    };
  }, [lenis]);

  return null;
}
