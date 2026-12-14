import Link from "next/link";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  abbreviateSubject,
  cleanFileTitle,
  getDriveUrls,
  getLevelLabel,
  getMajorLabel,
  getSemesterLabel,
} from "@/lib/academics";
import { getFileFormatMeta } from "../utils/fileFormat";
import PreviewFrame from "./PreviewFrame";

function formatPageCount(count) {
  if (count === 1) return "صفحة واحدة";
  if (count === 2) return "صفحتان";
  if (count >= 3 && count <= 10) return `${count} صفحات`;
  return `${count} صفحة`;
}

export default function MaterialDetailView({ material }) {
  const format = getFileFormatMeta(material.mimeType);
  const displayTitle = cleanFileTitle(material.title);
  const pageCount = Number(material.pages ?? material.pageCount);
  const { viewUrl, previewUrl, downloadUrl } = getDriveUrls(
    material.driveId,
    material.mimeType
  );

  const metaParts = [
    format.label,
    abbreviateSubject(material.subject),
    material.instructor,
    getMajorLabel(material.major),
    getLevelLabel(material.level),
    getSemesterLabel(material.semester),
    material.sizeMB ? `${material.sizeMB} MB` : "",
    pageCount > 0 ? formatPageCount(pageCount) : "",
  ].filter(Boolean);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-5 mt-4 font-cairo">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button
          variant="ghost"
          icon={<ArrowRight />}
          render={<Link href="/materials" />}
        >
          العودة للملازم
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            icon={<ExternalLink />}
            render={
              <a href={viewUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            فتح في Drive
          </Button>

          <Button
            variant="default"
            icon={<Download />}
            render={
              <a href={downloadUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            تحميل
          </Button>
        </div>
      </div>

      <header className="pb-4 border-b border-border/60">
        <div className="min-w-0 flex flex-col gap-1.5">
          <h1
            dir="auto"
            className="text-xl sm:text-2xl font-bold text-foreground leading-snug wrap-break-word"
          >
            {displayTitle}
          </h1>

          {metaParts.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
              {metaParts.map((part, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">•</span>}
                  <span>{part}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <PreviewFrame previewUrl={previewUrl} title={displayTitle} />
    </div>
  );
}
