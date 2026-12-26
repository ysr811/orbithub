"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function DocCard({ doc }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Card interactive padding="none" className="relative gap-0 border-3">
      <Link
        href={`/decs/${doc.slug}`}
        className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={doc.title?.trim() || doc.description}
      />

      <div className="relative w-full aspect-video bg-muted overflow-hidden pointer-events-none">
        {!isLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-muted skeleton-shimmer"
          />
        )}
        <Image
          src={`/decs/${doc.slug}.png`}
          alt={doc.description || doc.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsLoaded(true)}
          className={cn(
            "object-cover transition-all duration-300 group-hover/card:scale-105",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      <div className="p-5 sm:p-6 overflow-hidden pointer-events-none">
        <p className="line-clamp-2">
          {doc.description}
        </p>
      </div>
    </Card>
  );
}
