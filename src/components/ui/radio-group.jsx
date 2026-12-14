"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const COLUMN_CLASSES = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
  5: "grid-cols-3 sm:grid-cols-5",
};

/**
 * Accessible radio group container styled for button-like single choice selection.
 */
function RadioGroup({ className, ...props }) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-2 font-cairo", className)}
      {...props}
    />
  );
}

/**
 * Individual radio option styled to match Button outline/primary states.
 */
function RadioGroupItem({ className, ...props }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        buttonVariants({ variant: "outline", size: "default" }),
        "w-full min-w-0 border-input",
        "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-checked:hover:bg-primary/85 data-checked:hover:text-primary-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

/**
 *Labeled button-style RadioGroup field for compact fixed-set selections.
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
        className={COLUMN_CLASSES[options.length] ?? "grid-cols-2 sm:grid-cols-3"}
      >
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
