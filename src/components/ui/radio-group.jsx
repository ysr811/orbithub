"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cn } from "@/lib/utils";

/**
 * Accessible radio group container styled as a segmented control.
 */
function RadioGroup({ className, ...props }) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn(
        "relative isolate grid grid-flow-col auto-cols-fr gap-1 rounded-xl md:rounded-lg bg-muted p-1 font-cairo",
        className
      )}
      {...props}
    />
  );
}

/**
 * Individual radio option styled as a segmented control item.
 */
function RadioGroupItem({ className, ...props }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "inline-flex items-center justify-center min-w-0 h-10 md:h-8 px-2 rounded-lg md:rounded-md text-sm font-semibold text-muted-foreground whitespace-nowrap truncate transition-colors duration-300 cursor-pointer outline-none select-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-checked:text-primary data-checked:hover:text-primary data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

/**
 * Labeled segmented-control RadioGroup field for compact fixed-set selections.
 */
function RadioGroupField({
  label,
  value,
  onChange,
  options = [],
  disabled = false,
  className,
  id,
}) {
  const generatedId = React.useId();
  const labelId = `${id || generatedId}-label`;
  const count = options.length;
  const activeIndex = options.findIndex((opt) => opt.value === value);
  const segment = `((100% - 0.5rem - ${(count - 1) * 0.25}rem) / ${count})`;

  return (
    <div className={cn("flex flex-col gap-1.5 font-cairo w-full", className)}>
      {label && (
        <span id={labelId} className="text-xs font-bold text-foreground">
          {label}
        </span>
      )}

      <RadioGroup
        aria-labelledby={label ? labelId : undefined}
        value={value}
        onValueChange={(next) => onChange?.(next)}
        disabled={disabled}
      >
        {/* Shared sliding indicator glides to the active option */}
        {activeIndex >= 0 && (
          <span
            aria-hidden="true"
            data-slot="radio-group-indicator"
            className="pointer-events-none absolute inset-y-1 -z-10 rounded-lg md:rounded-md bg-card shadow-xs transition-[inset-inline-start] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
            style={{
              width: `calc${segment}`,
              insetInlineStart: `calc(0.25rem + ${activeIndex} * (${segment} + 0.25rem))`,
            }}
          />
        )}
        {options.map((opt) => (
          <RadioGroupItem
            key={opt.value}
            value={opt.value}
            disabled={opt.disabled}
          >
            {opt.label}
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  );
}

export { RadioGroup, RadioGroupItem, RadioGroupField };
