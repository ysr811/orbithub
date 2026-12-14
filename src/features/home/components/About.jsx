"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (!sectionRef.current || !mediaRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const distanceFromCenter = sectionCenter - viewportCenter;
      const offsetY = Math.max(-36, Math.min(36, distanceFromCenter * 0.08));

      mediaRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative -mx-4 sm:-mx-6 lg:-mx-8"
    >
      <h2 id="about-heading" className="sr-only">
        عن منصة نقطة
      </h2>

      <div ref={mediaRef} className="w-full will-change-transform">
        <Image
          src="/about.png"
          alt="رفيقك في رحلتك الجامعية - عن منصة نقطة"
          width={2000}
          height={984}
          sizes="100vw"
          className="block w-full h-auto"
        />
      </div>
    </section>
  );
}
