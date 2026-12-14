import * as React from "react";
import { cn } from "@/lib/utils";

function Card({
  className,
  size = "default",
  interactive = false,
  padding = "default",
  ...props
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card text-foreground font-cairo shadow-none data-[size=sm]:rounded-xl data-[size=sm]:gap-3",
        padding === "default" ? "p-5 sm:p-6 data-[size=sm]:p-4" : "p-0 data-[size=sm]:p-0",
        interactive &&
          "hover:border-primary/40 transition-colors duration-150 cursor-pointer",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-cairo text-base sm:text-lg font-bold text-foreground leading-snug group-data-[size=sm]/card:text-sm sm:group-data-[size=sm]/card:text-base",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }) {
  return (
    <div
      data-slot="card-description"
      className={cn("font-cairo text-base", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }) {
  return (
    <div
      data-slot="card-action"
      className={cn("self-start justify-self-end", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }) {
  return (
    <div
      data-slot="card-content"
      className={cn("font-cairo text-base text-foreground/90", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center pt-3 border-t border-border/50 text-xs font-cairo text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
