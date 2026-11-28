import Image from "next/image";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";

const PreferencesModal = dynamic(() =>
  import("@/components/PreferencesModal")
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <h1 className="sr-only">
          Orbit Hub - البوابة الأكاديمية لطلاب كلية الحاسبات وتقنية المعلومات
          بجامعة حضرموت
        </h1>
        <section
          dir="rtl"
          className="relative w-full h-fit lg:min-h-screen bg-background overflow-hidden flex items-start justify-center pt-4 lg:pt-20 pb-6"
        >
          <div className="relative z-10 w-full mx-auto flex flex-col items-center justify-center">
            <div className="max-w-xl h-[35dvh] max-h-96 min-h-fit flex flex-col items-start justify-center gap-2.5 px-4">
              <Badge
                variant="outline"
                size="sm"
                className="text-[10px] tracking-widest text-muted-foreground border-border/60"
              >
                BETA
              </Badge>
              <p className="text-foreground/80 font-cairo">
                بوابتك الأكاديمية لطلاب كلية الحاسبات وتقنية المعلومات بجامعة
                حضرموت صُممت لتسهيل رحلتك الجامعية عبر تجميع المقررات والملازم
                الدراسية في مكان واحد منظم يختصر عليك عناء البحث.
              </p>
            </div>
            <Image
              src="/logo/hero-title-dark.svg"
              alt="ORBIT HUB"
              width={1418}
              height={202}
              sizes="100vw"
              loading="eager"
              className="w-full h-auto object-contain select-none"
            />
            <div className="bg-black w-full rounded-sm lg:rounded-lg overflow-hidden">
              <Image
                src="/hero.png"
                alt="Orbit Hub Preview"
                width={1418}
                height={1280}
                sizes="(max-width: 768px) 100vw, 1152px"
                preload
                fetchPriority="high"
                className="w-full max-w-6xl h-auto object-contain m-auto"
              />
            </div>
          </div>
        </section>
      </main>

      <PreferencesModal autoCheckOnboarding initialStep={1} />
    </>
  );
}
