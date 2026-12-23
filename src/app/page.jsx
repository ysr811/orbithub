import { Suspense } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/features/home/components/Hero";
import About from "@/features/home/components/About";
import FeaturesGrid from "@/features/home/components/FeaturesGrid";
import GuidesSection from "@/features/home/components/GuidesSection";
import Contributors from "@/features/home/components/Contributors";
import FAQ from "@/features/home/components/FAQ";
import Footer from "@/features/home/components/Footer";

const PreferencesModal = dynamic(() =>
  import("@/components/PreferencesModal")
);

export default function Home() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col font-cairo">
      <Suspense fallback={<div className="h-16 sm:h-20" aria-hidden="true" />}>
        <Header />
      </Suspense>

      <main className="flex-1 w-full flex flex-col gap-12 sm:gap-16 lg:gap-20 pb-6 sm:pb-10 lg:pb-12">
        <Hero />
        <About />
        <FeaturesGrid />
        <GuidesSection />
        <Contributors />
        <FAQ />
      </main>

      <div className="w-full pb-6 sm:pb-10 lg:pb-12">
        <Footer />
      </div>

      <PreferencesModal autoCheckOnboarding initialStep={1} />
    </div>
  );
}
