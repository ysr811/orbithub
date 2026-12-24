"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import HeroOrb from "./HeroOrb";

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative -mx-4 sm:-mx-6 lg:-mx-8 -mt-16 sm:-mt-20 min-h-[70dvh] lg:min-h-dvh flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <HeroOrb />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 -z-10 bg-gradient-to-b from-transparent to-background/90"
      />

      <div className="relative z-10 mx-auto max-w-4xl flex flex-col items-center text-center gap-4 sm:gap-6 pt-24 sm:pt-28 pb-12">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.2] sm:leading-[1.15] drop-shadow-sm will-change-transform">
          بوابة طلاب كلية الحاسبات
          <span className="block mt-1.5 sm:mt-2 font-bold text-white">
            وتقنية المعلومات
          </span>
          
        </h1>

        <p className="max-w-md sm:max-w-xl md:max-w-2xl text-sm sm:text-lg md:text-xl text-white/95 leading-relaxed font-medium [text-shadow:0_1px_10px_rgba(11,14,42,0.45)] will-change-transform">
          منصة أكاديمية شاملة تجمع لك الملازم الدراسية، الشروحات، والمقالات
          الإرشادية في مكان واحد لتسهيل رحلتك الجامعية.
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 will-change-transform">
          <Button render={<Link href="/materials" />} size="lg">
            تصفح الملازم
          </Button>

          <Button
            render={<Link href="/decs" />}
            variant="secondary"
            className="bg-white hover:bg-muted"
            size="lg"
          >
            تصفح المقالات
          </Button>
        </div>
      </div>
    </section>
  );
}
