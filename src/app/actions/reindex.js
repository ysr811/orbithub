"use server";

import { updateTag } from "next/cache";
import { getBackendUrl } from "@/features/materials/api/materials";

/**
 * Server Action that asks the Express backend to re-index Google Drive
 * and purges the Next.js 'summaries' cache tag on success.
 */
export async function revalidateMaterialsAction() {
  try {
    const headers = process.env.API_SECRET
      ? { Authorization: `Bearer ${process.env.API_SECRET}` }
      : undefined;

    const res = await fetch(`${getBackendUrl()}/api/materials/reindex`, {
      method: "POST",
      headers,
      cache: "no-store",
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.success) {
      return {
        success: false,
        cooldownSeconds: data?.cooldownSeconds,
        error: data?.error || "حدث خطأ أثناء تحديث الفهرس.",
      };
    }

    updateTag("summaries");

    return {
      success: true,
      message: data.message || "تم تحديث وفهرسة الملازم بنجاح!",
      timestamp: data.timestamp || new Date().toISOString(),
    };
  } catch {
    return {
      success: false,
      error: "تعذر الاتصال بالخادم أثناء تحديث الفهرس.",
    };
  }
}
