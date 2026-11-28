import { isValidElement } from "react";
import { cn } from "@/lib/utils";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  role = "region",
  ariaLabel,
  className,
}) {
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      className={cn(
        "flex-1 w-full flex flex-col items-center justify-center text-center py-8 px-4 max-w-md mx-auto font-cairo",
        className
      )}
    >
      {Icon && (
        <div className="size-14 rounded-2xl bg-muted/70 text-muted-foreground flex items-center justify-center mb-4">
          {isValidElement(Icon) ? (
            Icon
          ) : (
            <Icon className="size-6" strokeWidth={1.75} />
          )}
        </div>
      )}

      {title && (
        <h2 className="text-lg sm:text-xl font-bold text-foreground mb-1.5 leading-snug">
          {title}
        </h2>
      )}

      {description && <p className="mb-6">{description}</p>}

      {action}
    </div>
  );
}
