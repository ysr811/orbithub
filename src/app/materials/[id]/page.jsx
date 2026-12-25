import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getMaterialPageCount, getSummaryById } from "@/features/materials/api/materials";
import { cleanFileTitle, getLevelLabel } from "@/lib/academics";
import DetailView from "@/features/materials/components/DetailView";
import DetailSkeleton from "@/features/materials/components/DetailSkeleton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const material = await getSummaryById(id);
  if (!material) return {};

  const title = cleanFileTitle(material.title);
  const details = [
    material.subject,
    getLevelLabel(material.level),
    material.instructor,
  ]
    .filter(Boolean)
    .join(" — ");

  return {
    title: `${title} | Orbit Platform`,
    description: details || title,
  };
}

async function MaterialDetailContent({ params }) {
  const { id } = await params;
  const material = await getSummaryById(id);
  if (!material) notFound();

  const pageCount = await getMaterialPageCount(
    material.driveId,
    material.mimeType,
    material.sizeMB
  );

  return <DetailView material={{ ...material, pageCount }} />;
}

export default function MaterialDetailPage({ params }) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <MaterialDetailContent params={params} />
    </Suspense>
  );
}
