"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

const LENIS_OPTIONS = { lerp: 0.1, duration: 1.5, smoothWheel: true };

export default function LenisScroller() {
  return <ReactLenis root options={LENIS_OPTIONS} />;
}
