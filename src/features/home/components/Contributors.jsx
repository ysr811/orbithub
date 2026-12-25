"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  participatingBatches,
  individualContributors,
} from "@/data/contributors";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

function getInitials(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("");
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join(" ");
}

function AvatarStripItem({
  item,
  avatarClassName,
  triggerClassName = "rounded-full",
  showSubtitle = false,
}) {
  const fullLabel =
    showSubtitle && item.subtitle
      ? `${item.name} — ${item.subtitle}`
      : item.name;
  const fallbackText = item.fallback?.trim() || getInitials(item.name);
  const triggerClass = `inline-flex ${triggerClassName} outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer`;

  const avatarNode = (
    <Avatar className={avatarClassName}>
      <AvatarImage src={item.image} alt={item.name} />
      <AvatarFallback colorKey={item.name}>{fallbackText}</AvatarFallback>
    </Avatar>
  );

  return (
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
            <span className="text-[11px] text-slate-300">
              {item.subtitle}
            </span>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export default function Contributors() {
  return (
    <section
      aria-labelledby="contributors-heading"
      className="w-full max-w-6xl mx-auto py-4 sm:py-6"
    >
      <TooltipProvider delay={100}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
          <div className="md:col-span-7 flex flex-col gap-7 sm:gap-8">
            <h2
              id="contributors-heading"
              className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
            >
              المساهمون
            </h2>

            <div className="flex flex-col gap-6 sm:gap-7">
              <AvatarGroup
                aria-label="الدفعات المشاركة"
                className="flex-wrap gap-y-3 [&>*:not(:first-child)]:-ms-2 [&_[data-slot=avatar]]:ring-background"
              >
                {participatingBatches.map((batch) => (
                  <AvatarStripItem
                    key={batch.id}
                    item={batch}
                    showSubtitle
                    triggerClassName="rounded-xl"
                    avatarClassName="size-14 md:size-13 rounded-xl bg-card"
                  />
                ))}
              </AvatarGroup>

              <AvatarGroup
                aria-label="فريق المساهمين"
                className="flex-wrap gap-y-3 [&>*:not(:first-child)]:-ms-2 [&_[data-slot=avatar]]:ring-background"
              >
                {individualContributors.map((person) => (
                  <AvatarStripItem
                    key={person.id}
                    item={person}
                    showSubtitle
                    avatarClassName="size-12 md:size-11"
                  />
                ))}
              </AvatarGroup>
            </div>
          </div>

          <Card className="md:col-span-5 p-6 sm:p-8 md:p-9 gap-4 items-start">
            <h3 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight leading-snug">
              اترك أثراً ينفع الدفعات القادمة
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              ارفع ملزمة أو نظّم مقرراً، وسهّل الوصول للمحتوى الدراسي على كل طالب
              يأتي بعدك.
            </p>
            <Button
              variant="default"
              size="default"
              className="w-auto mt-1"
              render={<Link href="/decs/delegates-guide" />}
              icon={<ArrowLeft />}
              iconPosition="end"
            >
              دليل مندوبي الدفعات
            </Button>
          </Card>
        </div>
      </TooltipProvider>
    </section>
  );
}
