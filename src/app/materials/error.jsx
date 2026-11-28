"use client";

import { FolderSync, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/shared/EmptyState";

export default function MaterialsError({ reset }) {
  return (
    <EmptyState
      role="alert"
      icon={FolderSync}
      title="تعذر الاتصال بمكتبة الملازم"
      description="حدث خطأ مؤقت أثناء جلب الملفات من Google Drive. يمكنك المحاولة مرة أخرى الآن."
      className="py-16"
      action={
        <Button
          type="button"
          size="sm"
          icon={<RotateCcw />}
          onClick={() => reset()}
          className="px-5 font-bold"
        >
          إعادة المحاولة
        </Button>
      }
    />
  );
}
