import { FileSearch, FolderSync, Layers } from "lucide-react";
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

export default function FeaturesGrid() {
  return (
    <section
      aria-labelledby="platform-capabilities-heading"
      className="w-full max-w-6xl mx-auto flex flex-col gap-6"
    >
      <h2
        id="platform-capabilities-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
      >
        لماذا Nqta؟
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
    </section>
  );
}
