import ScrollLock from "@/components/shared/ScrollLock";

function SkeletonCard() {
  return (
    <div
      className="h-40 rounded-2xl bg-muted/50 skeleton-shimmer"
      aria-hidden="true"
    />
  );
}

export default function MaterialSkeleton({
  count = 10,
  showHeaderSkeleton = true,
}) {
  return (
    <div
      role="status"
      aria-label="جارِ تحميل الملخصات..."
      data-lenis-prevent=""
      className="flex flex-col gap-4 sm:gap-5 w-full font-cairo"
    >
      <ScrollLock />
      <span className="sr-only">جارِ تحميل الملخصات الدراسية...</span>

      {showHeaderSkeleton && (
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4"
          aria-hidden="true"
        >
          <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:max-w-md md:max-w-lg">
            <div className="h-11 md:h-9 flex-1 rounded-xl md:rounded-lg bg-muted skeleton-shimmer" />
            <div className="h-11 md:h-9 w-20 rounded-xl md:rounded-lg bg-muted skeleton-shimmer shrink-0" />
            <div className="h-11 md:h-9 w-20 md:w-16 rounded-xl md:rounded-lg bg-muted skeleton-shimmer shrink-0" />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
        {Array.from({ length: count }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    </div>
  );
}
