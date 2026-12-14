"use client";

import { useState } from "react";
import { Search, Funnel, Loader2, LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function MaterialFilterBar({
  searchQuery,
  setSearchQuery,
  onOpenDrawer,
  activeFilterCount = 0,
  isSearching = false,
  viewMode = "grid",
  setViewMode,
}) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="w-full sm:max-w-md md:max-w-lg font-cairo">
      <div
        className={cn(
          "flex items-center w-full transition-all duration-300",
          isSearchFocused ? "gap-0 sm:gap-2.5" : "gap-2 sm:gap-2.5"
        )}
      >
        <div
          className="flex-1 min-w-0"
          onFocusCapture={() => setIsSearchFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsSearchFocused(false);
            }
          }}
        >
          <Input
            type="text"
            size="default"
            placeholder="ابحث باسم الملزمة، المادة، أو الأستاذ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            startIcon={Search}
            endIcon={
              isSearching ? (
                <Loader2 className="size-4 text-primary animate-spin" />
              ) : null
            }
            onClear={() => setSearchQuery("")}
            clearLabel="مسح نص البحث"
          />
        </div>

        <div
          aria-hidden={isSearchFocused || undefined}
          className={cn(
            "flex items-center gap-2 sm:gap-2.5 shrink-0 transition-all duration-300 ease-out sm:max-w-none sm:opacity-100 sm:overflow-visible sm:pointer-events-auto",
            isSearchFocused
              ? "max-w-0 opacity-0 overflow-hidden pointer-events-none"
              : "max-w-60 opacity-100 overflow-visible"
          )}
        >
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={onOpenDrawer}
            className="relative overflow-visible px-3.5 sm:px-4 shrink-0"
            aria-label="فتح خيارات التصفية"
          >
            <Funnel className="size-4 text-primary" />
            <span className="font-cairo text-xs sm:text-sm">فلتر</span>
            {activeFilterCount > 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-xs bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center leading-none"
              >
                {activeFilterCount}
              </span>
            )}
          </Button>

          {setViewMode && (
            <ToggleGroup
              value={viewMode}
              onValueChange={setViewMode}
              aria-label="طريقة عرض الملازم"
            >
              <ToggleGroupItem value="grid" aria-label="عرض كبطاقات">
                <LayoutGrid />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="عرض كقائمة ملفات">
                <List />
              </ToggleGroupItem>
            </ToggleGroup>
          )}
        </div>
      </div>
    </div>
  );
}
