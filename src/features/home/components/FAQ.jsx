import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "هل المنصة مجانية؟",
    a: "نعم، جميع الملازم والشروحات والمقالات متاحة مجاناً لجميع طلاب كلية الحاسبات وتقنية المعلومات.",
  },
  {
    q: "كيف أجد ملازم مستواي الدراسي؟",
    a: "من صفحة الملازم يمكنك التصفية حسب المادة والمستوى والفصل الدراسي، وتُحفظ تفضيلاتك تلقائياً لزياراتك القادمة.",
  },
  {
    q: "هل أحتاج إلى إنشاء حساب؟",
    a: "لا، يمكنك تصفح المحتوى وتحميله مباشرة دون تسجيل.",
  },
  {
    q: "كيف أغيّر مستواي أو فصلي الدراسي؟",
    a: "من نافذة التفضيلات في أعلى الصفحة يمكنك تعديل المستوى والفصل في أي وقت.",
  },
  {
    q: "هل يمكنني المساهمة بملخصاتي؟",
    a: "نعم، نرحب بمساهمات الطلاب، وسيتم توفير طريقة المشاركة قريباً.",
  },
];

export default function FAQ() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full max-w-3xl mx-auto flex flex-col gap-6"
    >
      <h2
        id="faq-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
      >
        الأسئلة الشائعة
      </h2>

      <Accordion>
        {faqs.map((item, index) => (
          <AccordionItem key={index} value={String(index)}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
