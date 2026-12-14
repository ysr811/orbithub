import Link from "next/link";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  abbreviateSubject,
  cleanFileTitle,
  getDriveUrls,
} from "@/lib/academics";
import { getFileFormatMeta } from "../utils/fileFormat";

export default function MaterialCard({ file, viewMode = "grid" }) {
  const format = getFileFormatMeta(file.mimeType);
  const IconComponent = format.icon;
  const displayTitle = cleanFileTitle(file.title);
  const displaySubject = abbreviateSubject(file.subject);
  const pageCount = Number(file.pages ?? file.pageCount);
  const { downloadUrl } = getDriveUrls(file.driveId, file.mimeType);

  if (viewMode === "list") {
    return (
      <div className="group/row relative flex items-center justify-between gap-3 px-4 py-3 bg-card hover:bg-muted/40 text-foreground transition-colors duration-150">
        <Link
          href={`/materials/${file.driveId}`}
          className="absolute inset-0 z-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`عرض تفاصيل ${displayTitle}`}
        />

        <div className="relative z-1 flex min-w-0 flex-1 items-center gap-3 pointer-events-none">
          <div
            className={`flex size-8 shrink-0 items-center justify-center rounded-md ${format.colorClass}`}
          >
            <IconComponent className="size-4" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-3">
            <h2
              dir="ltr"
              className="min-w-0 truncate text-sm font-semibold text-foreground group-hover/row:text-primary transition-colors text-end"
              title={file.title}
            >
              {displayTitle}
            </h2>

            {(displaySubject || file.instructor) && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                {displaySubject && (
                  <span
                    dir="auto"
                    className="max-w-36 truncate"
                    title={file.subject}
                  >
                    {displaySubject}
                  </span>
                )}
                {displaySubject && file.instructor && <span>•</span>}
                {file.instructor && (
                  <span className="max-w-36 truncate">{file.instructor}</span>
                )}
              </div>
            )}
          </div>
        </div>

        <Button
          render={
            <a href={downloadUrl} target="_blank" rel="noopener noreferrer" />
          }
          variant="ghost"
          size="icon-sm"
          aria-label={`تحميل ${displayTitle}`}
          className="relative z-10 shrink-0 text-muted-foreground hover:text-primary"
        >
          <Download />
        </Button>
      </div>
    );
  }

  return (
    <Card
      interactive
      padding="none"
      className="relative justify-between p-4 sm:p-5 gap-4"
    >
      <Link
        href={`/materials/${file.driveId}`}
        className="absolute inset-0 z-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={`عرض تفاصيل ${displayTitle}`}
      />

      <div className="relative z-1 pointer-events-none">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${format.colorClass}`}
          >
            <IconComponent className="size-5" />
          </div>

          <div className="flex min-w-0 flex-col items-end gap-1 text-[11px] font-medium leading-4 text-muted-foreground">
            {(displaySubject || pageCount > 0) && (
              <div className="flex max-w-full items-center gap-1.5 whitespace-nowrap">
                {displaySubject && (
                  <span dir="auto" className="truncate" title={file.subject}>
                    {displaySubject}
                  </span>
                )}
                {pageCount > 0 && (
                  <>
                    {displaySubject && <span className="shrink-0">•</span>}
                    <span dir="ltr" className="shrink-0">
                      {pageCount}p
                    </span>
                  </>
                )}
              </div>
            )}

            {file.instructor && (
              <div className="max-w-full truncate">{file.instructor}</div>
            )}
          </div>
        </div>

        <h2
          dir="ltr"
          className="mt-4 text-base font-bold leading-relaxed text-foreground group-hover/card:text-primary transition-colors line-clamp-2"
          title={file.title}
        >
          {displayTitle}
        </h2>
      </div>

      <div className="relative z-10">
        <Button
          render={
            <a href={downloadUrl} target="_blank" rel="noopener noreferrer" />
          }
          size="default"
          fullWidth
          icon={<Download />}
        >
          تحميل
        </Button>
      </div>
    </Card>
  );
}
