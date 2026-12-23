"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  participatingBatches,
  individualContributors,
} from "@/data/contributors";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

function AvatarStripItem({ item, avatarClassName, showSubtitle = false }) {
  const fullLabel =
    showSubtitle && item.subtitle
      ? `${item.name} — ${item.subtitle}`
      : item.name;
  const triggerClass =
    "inline-flex rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card cursor-pointer";

  const avatarNode = (
    <Avatar className={avatarClassName}>
      <AvatarImage src={item.image} alt={item.name} />
      <AvatarFallback>{item.fallback}</AvatarFallback>
    </Avatar>
  );

  return (
    <li>
      <Tooltip>
        {item.href ? (
          <TooltipTrigger
            render={
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fullLabel}
              />
            }
            className={triggerClass}
          >
            {avatarNode}
          </TooltipTrigger>
        ) : (
          <TooltipTrigger
            type="button"
            closeOnClick={false}
            aria-label={fullLabel}
            className={triggerClass}
          >
            {avatarNode}
          </TooltipTrigger>
        )}

        <TooltipContent>
          <div className="flex flex-col gap-0.5 text-center">
            <span className="font-bold">{item.name}</span>
            {showSubtitle && item.subtitle && (
              <span className="text-[11px] text-background/75">
                {item.subtitle}
              </span>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </li>
  );
}

export default function Contributors() {
  return (
    <section
      aria-labelledby="contributors-heading"
      className="w-full max-w-6xl mx-auto flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2
          id="contributors-heading"
          className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
        >
          المساهمون
        </h2>

        <Button
          variant="ghost"
          size="default"
          render={<Link href="/decs/delegates-guide" />}
          icon={<ArrowLeft />}
          iconPosition="end"
        >
          دليل مندوبي الدفعات
        </Button>
      </div>

      <TooltipProvider delay={100}>
        <Card className="p-6 sm:p-8 gap-6">
          <ul
            className="flex flex-wrap items-center gap-3"
            aria-label="الدفعات المشاركة"
          >
            {participatingBatches.map((batch) => (
              <AvatarStripItem
                key={batch.id}
                item={batch}
                showSubtitle
                avatarClassName="size-13 md:size-12 bg-card"
              />
            ))}
          </ul>

          <Separator className="bg-input/60" />

          <ul
            className="flex flex-wrap items-center gap-2.5 sm:gap-3"
            aria-label="فريق المساهمين"
          >
            {individualContributors.map((person) => (
              <AvatarStripItem
                key={person.id}
                item={person}
                avatarClassName="size-12 md:size-10"
              />
            ))}
          </ul>
        </Card>
      </TooltipProvider>
    </section>
  );
}
