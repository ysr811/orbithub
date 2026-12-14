"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cn } from "@/lib/utils";

function normalizeGroupValue(val) {
  if (val === undefined) return undefined;
  if (Array.isArray(val)) return val;
  return val === "" ? [] : [val];
}

function ToggleGroup({
  className,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  ...props
}) {
  const isArrayMode =
    multiple || Array.isArray(value) || Array.isArray(defaultValue);

  function handleValueChange(nextValues, eventDetails) {
    if (!multiple && nextValues.length === 0) {
      eventDetails?.cancel?.();
      return;
    }
    onValueChange?.(isArrayMode ? nextValues : nextValues[0], eventDetails);
  }

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      multiple={multiple}
      value={normalizeGroupValue(value)}
      defaultValue={normalizeGroupValue(defaultValue)}
      onValueChange={handleValueChange}
      className={cn(
        "inline-flex items-center shrink-0 border border-border bg-card font-cairo h-11 md:h-9 rounded-xl md:rounded-lg p-[3px] gap-0.5 shadow-none",
        className
      )}
      {...props}
    />
  );
}

function ToggleGroupItem({ className, ...props }) {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex items-center justify-center shrink-0 h-full min-w-9 md:min-w-7 px-2 md:px-1.5 rounded-md md:rounded-sm font-cairo text-xs md:text-sm font-semibold text-muted-foreground transition-colors duration-150 cursor-pointer outline-none select-none hover:text-foreground hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
