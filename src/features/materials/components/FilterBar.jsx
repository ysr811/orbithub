"use client";

import { Search, Funnel, Loader2, LayoutGrid, List } from "lucide-react";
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
  return (
    <div className="w-full sm:max-w-md md:max-w-lg font-cairo">
      <div className="flex items-center gap-2 sm:gap-2.5 w-full">
        <div className="flex-1 min-w-0">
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
  );
}
