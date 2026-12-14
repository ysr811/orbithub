import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PROBLEMS = [
  {
    problem: "الملفات ضائعة بين مجموعات الواتساب والتليجرام",
    solution: "جمعنا كل الملازم في مكان واحد مرتب حسب التخصص والمستوى والمادة.",
  },
  {
    problem: "لا تعرف أي نسخة هي الأحدث",
    solution: "المندوبون يحدّثون الملفات باستمرار، فتجد دائماً النسخة المعتمدة.",
  },
  {
    problem: "تضيع وقتك في البحث قبل كل اختبار",
    solution: "بحث سريع بالمادة أو المدرّس يوصلك للملف في ثوانٍ.",
  },
];

export default function About() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full max-w-6xl mx-auto flex flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <h2
          id="about-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
        >
          عن منصة نقطة
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          منصة يبنيها طلاب لطلاب كلية الحاسبات وتقنية المعلومات، لتصل إلى
          ملازمك ومحاضراتك بسهولة.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PROBLEMS.map((item) => (
          <Card key={item.problem} className="gap-3">
            <CardHeader>
              <span className="text-xs font-semibold text-muted-foreground">
                المشكلة
              </span>
              <CardTitle className="leading-snug">{item.problem}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-primary">الحل</span>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {item.solution}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
