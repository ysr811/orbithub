import {
  FileText,
  FileSpreadsheet,
  FileImage,
  File,
} from "lucide-react";

export function getFileFormatMeta(mimeType) {
  const type = mimeType ? String(mimeType).toLowerCase() : "";

  if (type.includes("pdf")) {
    return {
      icon: FileText,
      label: "PDF",
      colorClass: "text-red-500 bg-red-500/10",
    };
  }

  if (
    type.includes("presentation") ||
    type.includes("powerpoint") ||
    type.includes("pptx")
  ) {
    return {
      icon: FileSpreadsheet,
      label: "عرض تقديمي",
      colorClass: "text-amber-500 bg-amber-500/10",
    };
  }

  if (
    type.includes("word") ||
    type.includes("document") ||
    type.includes("docx")
  ) {
    return {
      icon: FileText,
      label: "مستند",
      colorClass: "text-blue-500 bg-blue-500/10",
    };
  }

  if (
    type.includes("spreadsheet") ||
    type.includes("excel") ||
    type.includes("xlsx")
  ) {
    return {
      icon: FileSpreadsheet,
      label: "جدول بيانات",
      colorClass: "text-emerald-500 bg-emerald-500/10",
    };
  }

  if (type.includes("image")) {
    return {
      icon: FileImage,
      label: "صورة",
      colorClass: "text-purple-500 bg-purple-500/10",
    };
  }

  return {
    icon: File,
    label: "ملف",
    colorClass: "text-muted-foreground bg-muted",
  };
}
