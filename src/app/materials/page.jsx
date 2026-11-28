import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, FolderSearch } from "lucide-react";
import { getSummaries } from "@/features/materials/api/drive";
import { Button } from "@/components/ui/button";
import EmptyState from "@/components/shared/EmptyState";
import Client from "@/features/materials/components/Client";
import Skeleton from "@/features/materials/components/Skeleton";

export const metadata = {
  title: "الملازم والملخصات | OrbitHub",
  description:
    "جميع الملازم والملخصات الدراسية الأكاديمية لطلاب كلية الحاسبات وتقنية المعلومات في مكان واحد",
};

async function MaterialsContent() {
  const summaries = await getSummaries();

  if (!summaries || summaries.length === 0) {
    return (
      <EmptyState
        icon={FolderSearch}
        title="لا توجد ملازم مضافة بعد"
        description="لم يتم رفع أي ملازم في Google Drive حتى الآن، وستظهر هنا تلقائياً فور إضافتها."
        ariaLabel="حالة عدم وجود ملازم"
        action={
          <Button
            render={<Link href="/" />}
            size="sm"
            icon={<ArrowRight />}
            className="h-9 px-5 font-bold"
          >
            الرجوع
          </Button>
        }
      />
    );
  }

  return <Client summaries={summaries} />;
}

export default function MaterialsPage() {
  return (
    <>
      <h1 className="sr-only">الملازم والملخصات الدراسية</h1>
      <Suspense fallback={<Skeleton count={10} showHeaderSkeleton />}>
        <MaterialsContent />
      </Suspense>
    </>
  );
}
