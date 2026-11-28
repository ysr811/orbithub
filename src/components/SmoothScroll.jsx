"use client";

import dynamic from "next/dynamic";
import { useDesktop } from "@/hooks/useDesktop";

const LenisScroller = dynamic(() => import("@/components/LenisScroller"), {
  ssr: false,
});

export default function SmoothScroll({ children }) {
  const isDesktop = useDesktop();

  return (
    <>
      {isDesktop && <LenisScroller />}
      {children}
    </>
  );
}
