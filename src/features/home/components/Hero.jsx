"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const actionsRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(Math.max(window.scrollY, 0), window.innerHeight);

      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(0, ${-y * 0.14}px, 0)`;
      }
      if (descRef.current) {
        descRef.current.style.transform = `translate3d(0, ${-y * 0.1}px, 0)`;
      }
      if (actionsRef.current) {
        actionsRef.current.style.transform = `translate3d(0, ${-y * 0.06}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-16 sm:-mt-20 min-h-[100dvh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <Image
        src="/hero-bg.png"
        alt="College of Computers and Information Technology"
        fill
        priority
        className="object-cover object-center -z-20"
        sizes="100vw"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-64 -z-10 bg-gradient-to-b from-transparent via-background/80 to-background"
      />

      <div
        ref={titleRef}
        className="relative z-10 mx-auto max-w-4xl flex flex-col items-center text-center gap-6 pt-24 sm:pt-28 pb-12"
      >
        <h1
          id="home-hero-heading"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-sm will-change-transform"
        >
          بوابة طلاب كلية الحاسبات
          <span className="block mt-2 font-bold text-white">
            وتقنية المعلومات
          </span>
        </h1>

        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-white/85 leading-relaxed font-medium will-change-transform">
          منصة أكاديمية شاملة تجمع لك الملازم الدراسية، الشروحات، والمقالات
          الإرشادية في مكان واحد لتسهيل رحلتك الجامعية.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 will-change-transform">
          <Button render={<Link href="/materials" />} size="lg" icon={BookOpen}>
            تصفح الملازم
          </Button>

          <Button
            render={<Link href="/decs" />}
            variant="outline"
            size="lg"
            icon={ArrowLeft}
            iconPosition="end"
          >
            تصفح المقالات
          </Button>
        </div>
      </div>
    </section>
  );
}
