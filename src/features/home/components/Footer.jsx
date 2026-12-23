import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "الملازم", href: "/materials" },
  { label: "المقالات", href: "/decs" },
  { label: "من نحن", href: "/decs/about-us" },
  { label: "دليل المندوبين", href: "/decs/delegates-guide" },
];

export default function Footer() {
  return (
    <footer className="w-full max-w-6xl mx-auto pt-8 border-t border-border/70 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="inline-flex w-fit items-center rounded-lg p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
          >
            <Image
              src="/logo/dark-rtl.svg"
              alt="Orbit Platform"
              width={120}
              height={36}
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>

        <nav
          aria-label="روابط سريعة"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center min-h-11 md:min-h-9 rounded-lg p-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-muted-foreground">
        <span>Orbit Platform • كلية الحاسبات وتقنية المعلومات</span>
        <span>مفتوح المصدر لخدمة الطلبة</span>
      </div>
    </footer>
  );
}
