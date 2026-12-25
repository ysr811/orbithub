import { cacheLife, cacheTag } from "next/cache";

const MAX_PDF_BYTES_MB = 25;

export function getBackendUrl() {
  const url = process.env.BACKEND_URL;
  if (!url) {
    throw new Error("BACKEND_URL environment variable is missing");
  }
  return url;
}

/**
 * Fetches indexed materials from the Express backend using Next.js 16 'use cache'.
 * Throws on upstream failures so errors never poison the cache.
 */
export async function getSummaries() {
  "use cache";
  cacheLife("hours");
  cacheTag("summaries");

  const res = await fetch(`${getBackendUrl()}/api/materials`);
  if (!res.ok) {
    throw new Error(`Failed to fetch materials from backend (${res.status})`);
  }

  const payload = await res.json();
  return Array.isArray(payload?.data) ? payload.data : [];
}

export async function getSummaryById(driveId) {
  const summaries = await getSummaries();
  return summaries.find((item) => item.driveId === driveId) ?? null;
}

/**
 * Fetches and caches the page count of a single PDF material from the Express backend.
 * Returns null for non-PDFs, oversized files, or transient read errors.
 */
export async function getMaterialPageCount(driveId, mimeType, sizeMB) {
  "use cache";
  cacheLife("hours");
  cacheTag("summaries", `material-pages-${driveId}`);

  if (!driveId || !String(mimeType || "").toLowerCase().includes("pdf")) {
    return null;
  }

  const parsedSize = Number(sizeMB);
  if (Number.isFinite(parsedSize) && parsedSize > MAX_PDF_BYTES_MB) {
    return null;
  }

  try {
    const res = await fetch(
      `${getBackendUrl()}/api/materials/${encodeURIComponent(driveId)}/pages`,
      { signal: AbortSignal.timeout(10_000) }
    );
    if (!res.ok) {
      return null;
    }
    const payload = await res.json();
    return typeof payload?.pageCount === "number" ? payload.pageCount : null;
  } catch {
    return null;
  }
}
