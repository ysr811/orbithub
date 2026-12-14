import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { docsList } from "@/data/docs";
import { Button } from "@/components/ui/button";
import Card from "@/features/decs/components/Card";

export default function GuidesSection() {
  return (
    <section
      aria-labelledby="guides-section-heading"
      className="w-full max-w-6xl mx-auto flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2
          id="guides-section-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
        >
          مقالات
        </h2>

        <Button
          variant="ghost"
          size="default"
          render={<Link href="/decs" />}
          icon={<ArrowLeft />}
          iconPosition="end"
        >
          جميع المقالات
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {docsList.slice(0, 3).map((doc) => (
          <Card key={doc.slug} doc={doc} />
        ))}
      </div>
    </section>
  );
}
