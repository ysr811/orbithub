"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const selectVariants = cva(
  [
    "w-full appearance-none border border-border font-medium text-foreground font-cairo transition-all duration-150 cursor-pointer outline-none shadow-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:bg-muted/40",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "bg-card",
        secondary: "bg-muted/60 hover:bg-muted/80",
      },
      size: {
        sm: "h-9 md:h-8 rounded-lg md:rounded-md ps-3 pe-9 py-1.5 text-xs",
        default:
          "h-11 md:h-9 rounded-xl md:rounded-lg ps-3.5 pe-10 py-2 text-base md:text-sm",
        lg: "h-12 md:h-11 rounded-xl ps-4 pe-10 py-2.5 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

/**
 * Native Select primitive styled to match Nqta design tokens.
 * Uses the OS-native picker on touch devices and standard dropdown on desktop.
 */
function Select({
  className,
  containerClassName,
  variant = "default",
  size = "default",
  disabled,
  children,
  ...props
}) {
  return (
    <div className={cn("relative w-full", containerClassName)}>
      <select
        disabled={disabled}
        data-slot="select"
        className={cn(selectVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

/**
 * SelectField with automatic ID binding, label, helper text, and error state.
 */
function SelectField({
  label,
  value,
  onChange,
  options = [],
  disabled = false,
  helperText,
  error,
  placeholder,
  variant = "default",
  size = "default",
  className,
  id,
  ...props
}) {
  const generatedId = React.useId();
  const selectId = id || generatedId;

  return (
    <div className={cn("flex flex-col gap-1.5 font-cairo w-full", className)}>
      {(label || (disabled && helperText)) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={selectId} className="text-xs font-bold text-foreground">
              {label}
            </label>
          )}
          {disabled && helperText && (
            <span className="text-[11px] text-muted-foreground font-normal">
              {helperText}
            </span>
          )}
        </div>
      )}

      <Select
        id={selectId}
        variant={variant}
        size={size}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        aria-label={label}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </Select>

      {error && (
        <span className="text-[11px] font-medium text-destructive">{error}</span>
      )}
    </div>
  );
}

/**
 * Icon-triggered native Select control styled with Button variants.
 * Useful for compact mobile menus, action pickers, or icon-only dropdowns.
 */
function IconSelect({
  icon,
  options = [],
  value,
  onValueChange,
  onChange,
  placeholder,
  variant = "outline",
  size = "icon",
  className,
  disabled = false,
  ...props
}) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => {
          onChange?.(e);
          onValueChange?.(e.target.value);
        }}
        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none text-base opacity-0 disabled:cursor-not-allowed"
        {...props}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>

      <div
        className={cn(
          buttonVariants({ variant, size }),
          "pointer-events-none peer-hover:bg-muted peer-active:scale-[0.98] peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:opacity-50"
        )}
        aria-hidden="true"
      >
        {icon}
      </div>
    </div>
  );
}

export { Select, SelectField, IconSelect, selectVariants };
