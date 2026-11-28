export default function MaterialDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="جاري تحميل تفاصيل الملزمة..."
      className="w-full max-w-5xl mx-auto flex flex-col gap-5 mt-4 font-cairo"
    >
      <span className="sr-only">جاري تحميل تفاصيل الملزمة...</span>

      <div className="flex items-center justify-between gap-3" aria-hidden="true">
        <div className="h-9 w-32 rounded-xl bg-muted skeleton-shimmer" />
        <div className="flex items-center gap-2">
          <div className="h-9 w-28 rounded-xl bg-muted skeleton-shimmer" />
          <div className="h-9 w-24 rounded-xl bg-muted skeleton-shimmer" />
        </div>
      </div>

      <div
        className="flex flex-col gap-2 pb-4 border-b border-border/60"
        aria-hidden="true"
      >
        <div className="h-7 w-2/3 rounded-xl bg-muted skeleton-shimmer" />
        <div className="h-4 w-1/2 rounded-full bg-muted/60 skeleton-shimmer" />
      </div>

      <div
        className="w-full h-[70dvh] min-h-[480px] lg:h-[78dvh] rounded-3xl bg-muted/50 skeleton-shimmer"
        aria-hidden="true"
      />
    </div>
  );
}
