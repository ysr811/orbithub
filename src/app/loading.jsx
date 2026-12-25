import Image from "next/image";
import ScrollLock from "@/components/shared/ScrollLock";

export default function Loading() {
  return (
    <div
      dir="rtl"
      data-lenis-prevent=""
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background text-foreground select-none gap-12"
    >
      <ScrollLock />
      <Image
        src="/logo/light-icon.svg"
        alt="Orbit Logo"
        width={96}
        height={96}
        loading="eager"
        className="size-20 animate-spin object-contain select-none"
      />
      <p className="font-cairo animate-pulse font-medium">
        جاري الدخول إلى المدار...
      </p>
    </div>
  );
}