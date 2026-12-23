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

/**
 * Fallback initials or placeholder rendered when no image is available.
 */
function AvatarFallback({ className, ...props }) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted font-cairo text-xs font-bold text-foreground",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
