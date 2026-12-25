import ScrollLock from "@/components/shared/ScrollLock";

export default function MaterialDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="جاري تحميل تفاصيل الملزمة..."
      data-lenis-prevent=""
      className="w-full max-w-5xl mx-auto flex flex-col gap-5 mt-4 font-cairo"
    >
      <ScrollLock />
      <span className="sr-only">جاري تحميل تفاصيل الملزمة...</span>

      <div className="flex flex-wrap items-center justify-between gap-2" aria-hidden="true">
        <div className="h-11 md:h-9 w-32 rounded-xl md:rounded-lg bg-muted skeleton-shimmer" />
        <div className="flex items-center gap-2">
          <div className="h-11 md:h-9 w-28 rounded-xl md:rounded-lg bg-muted skeleton-shimmer" />
          <div className="h-11 md:h-9 w-24 rounded-xl md:rounded-lg bg-muted skeleton-shimmer" />
        </div>
      </div>

      <div
        className="flex flex-col gap-2 pb-4 border-b border-border/60"
        aria-hidden="true"
      >
        <div className="h-7 w-2/3 rounded-lg bg-muted skeleton-shimmer" />
        <div className="h-4 w-1/2 rounded-xs bg-muted/60 skeleton-shimmer" />
      </div>

      <div
        className="w-full h-[70dvh] min-h-[480px] lg:h-[78dvh] rounded-2xl bg-muted/50 skeleton-shimmer"
        aria-hidden="true"
      />
    </div>
  );
}
