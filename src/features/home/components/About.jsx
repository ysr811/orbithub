"use client";

import Image from "next/image";

export default function About() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative -mx-4 sm:-mx-6 lg:-mx-8 min-h-75 "
    >
      <div className="w-full will-change-transform overflow-x-hidden py-3 lg:py-0">
        <Image
          src="/about.png"
          alt="رفيقك في رحلتك الجامعية - عن منصة أوربيت"
          width={2000}
          height={984}
          sizes="100vw"
          className="block w-full h-auto scale-110 sm:scale-105 lg:scale-100"
        />
      </div>
    </section>
  );
}
