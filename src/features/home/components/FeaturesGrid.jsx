"use client";

import { useEffect, useRef } from "react";
import {
  BookOpen,
  ClipboardCheck,
  Eye,
  FileSearch,
  FolderSync,
  Layers,
  Search,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CAPABILITIES = [
  {
    title: "كل ملفاتك في مكان واحد",
    description:
      "الملازم مرتبة حسب تخصصك ومستواك ومادتك، بدون بحث في مجموعات الدردشة.",
    icon: Layers,
  },
  {
    title: "وصول أسرع",
    description:
      "ابحث عن أي ملف بالاسم أو المادة أو المدرّس، وافتحه مباشرة قبل التحميل.",
    icon: FileSearch,
  },
  {
    title: "دائماً محدّثة",
    description:
      "مندوبو الدفعات يرفعون الملفات أولاً بأول، فتصلك أحدث نسخة دائماً.",
    icon: FolderSync,
  },
];

const SCROLL_HIGHLIGHTS = [
  { label: "تنظيم حسب التخصص والمستوى", icon: Layers },
  { label: "بحث فوري بالمادة والأستاذ", icon: Search },
  { label: "معاينة مباشرة قبل التحميل", icon: Eye },
  { label: "ملفات الاختبارات والكويزات", icon: ClipboardCheck },
  { label: "تحديث مستمر من مندوبي الدفعات", icon: FolderSync },
  { label: "حفظ تفضيلاتك الدراسية تلقائياً", icon: SlidersHorizontal },
  { label: "مقالات وأدلة إرشادية للطلاب", icon: BookOpen },
  { label: "تصفح سريع ومجاني بالكامل", icon: Zap },
];

export default function FeaturesGrid() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateTrack = () => {
      rafId = 0;
      if (!sectionRef.current || !trackRef.current) return;

      const setWidth = trackRef.current.scrollWidth / 3;
      if (!setWidth) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const progress = (sectionCenter - viewportCenter) / window.innerHeight;
      const deltaX = Math.max(
        -setWidth * 0.45,
        Math.min(setWidth * 0.45, progress * 150)
      );

      trackRef.current.style.transform = `translate3d(${(-setWidth + deltaX).toFixed(2)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTrack);
      }
    };

    updateTrack();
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
      aria-labelledby="platform-capabilities-heading"
      className="w-full max-w-6xl mx-auto flex flex-col gap-6"
    >
      <h2
        id="platform-capabilities-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
      >
        لماذا منصة نقطة؟
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CAPABILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="gap-3">
              <CardHeader className="gap-3">
                <div
                  aria-hidden="true"
                  className="size-11 md:size-9 rounded-xl md:rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"
                >
                  <Icon className="size-5 md:size-4" strokeWidth={2} />
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Scroll-reactive features strip */}
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          ref={trackRef}
          dir="ltr"
          className="flex w-max items-center gap-3 will-change-transform"
        >
          {[0, 1, 2].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex !== 1 ? "true" : undefined}
              className="flex items-center gap-3 shrink-0"
            >
              {SCROLL_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${copyIndex}-${item.label}`}
                    dir="rtl"
                    className="inline-flex items-center gap-2.5 shrink-0 px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-semibold text-foreground whitespace-nowrap"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-primary shrink-0"
                      strokeWidth={2}
                    />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
