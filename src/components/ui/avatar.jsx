"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "@/lib/utils";

/**
 * Circular avatar container built on Base UI Avatar primitives.
 */
function Avatar({ className, ...props }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative inline-flex size-12 md:size-10 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-input select-none",
        className
      )}
      {...props}
    />
  );
}

/**
 * Image layer inside an Avatar. Skips rendering when src is empty.
 */
function AvatarImage({ className, src, alt = "", ...props }) {
  if (!src) return null;

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      src={src}
      alt={alt}
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

const AVATAR_FALLBACK_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-indigo-100 text-indigo-700",
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-teal-100 text-teal-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-800",
  "bg-rose-100 text-rose-700",
];

function getFallbackColorClass(seed) {
  const key = String(seed || "").trim();
  if (!key) return "bg-muted text-foreground";

  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }

  return AVATAR_FALLBACK_COLORS[hash % AVATAR_FALLBACK_COLORS.length];
}

/**
 * Fallback initials or placeholder rendered when no image is available.
 * Picks a deterministic color from AVATAR_FALLBACK_COLORS using `colorKey` or text children.
 */
function AvatarFallback({ className, colorKey, children, ...props }) {
  const seed = colorKey ?? (typeof children === "string" ? children : "");
  const colorClass = getFallbackColorClass(seed);

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-[inherit] font-cairo text-xs font-bold",
        colorClass,
        className
      )}
      {...props}
    >
      {children}
    </AvatarPrimitive.Fallback>
  );
}

/**
 * Overlapping avatar group container following the shadcn/ui AvatarGroup pattern.
 */
function AvatarGroup({ className, ...props }) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex items-center [&>*:not(:first-child)]:-ms-2.5 [&_[data-slot=avatar]]:ring-2 [&_[data-slot=avatar]]:ring-card",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup };
