"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileStack,
  FolderSearch,
  RotateCcw,
  SearchX,
} from "lucide-react";
import { useMaterialsFilter, matchesScope } from "@/features/materials/hooks/useMaterialsFilter";
import { Button } from "@/components/ui/button";
import { Card as UiCard } from "@/components/ui/card";
import EmptyState from "@/components/shared/EmptyState";
import Card from "./Card";
import FilterBar from "./FilterBar";
import FilterDrawer from "./FilterDrawer";
import ActiveChips from "./ActiveChips";

export default function MaterialsClient({ summaries = [] }) {
  const [viewMode, setViewMode] = useState("grid");
  const {
    filters,
    searchQuery,
    setSearchQuery,
    isDrawerOpen,
    setIsDrawerOpen,
    setMajor,
    setLevel,
    setSemester,
    setSubject,
    setInstructor,
    clearFilter,
    resetAll,
    options,
    filteredSummaries,
    totalCount,
    activeFilterCount,
    hasActiveFilters,
    isSearching,
    savedPreferences,
  } = useMaterialsFilter(summaries);

  // Detect if there are no materials at all for the selected major and level
  const isLevelEmpty = useMemo(() => {
    if (!filters.level) return false;
    return !summaries.some((s) =>
      matchesScope(s, { major: filters.major, level: filters.level })
    );
  }, [summaries, filters.major, filters.level]);

  return (
    <div className="flex-1 flex flex-col gap-4 sm:gap-5 w-full mt-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenDrawer={() => setIsDrawerOpen(true)}
          isSearching={isSearching}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        <div className="lg:flex items-center gap-1.5 text-xs text-muted-foreground font-medium shrink-0 pt-0.5 sm:pt-0 hidden">
          <FileStack className="size-3.5 text-primary" />
          <span>
            {hasActiveFilters ? (
              <>
                عرض{" "}
                <strong className="text-foreground font-bold">
                  {filteredSummaries.length}
                </strong>{" "}
                من <strong className="text-foreground font-bold">{totalCount}</strong>{" "}
                ملزمة
              </>
            ) : (
              <>
                إجمالي{" "}
                <strong className="text-foreground font-bold">{totalCount}</strong>{" "}
                ملزمة متاحة
              </>
            )}
          </span>
        </div>
      </div>

      <ActiveChips
        filters={filters}
        searchQuery={searchQuery}
        onClearFilter={clearFilter}
        onResetAll={resetAll}
        savedPreferences={savedPreferences}
      />

      <FilterDrawer
        isOpen={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        filters={filters}
        setMajor={setMajor}
        setLevel={setLevel}
        setSemester={setSemester}
        setSubject={setSubject}
        setInstructor={setInstructor}
        resetAll={resetAll}
        options={options}
        activeFilterCount={activeFilterCount}
        savedPreferences={savedPreferences}
      />

      {filteredSummaries.length === 0 ? (
        !hasActiveFilters ? (
          <EmptyState
            icon={FolderSearch}
            title={
              isLevelEmpty
                ? "لا توجد ملازم مضافة لهذا المستوى"
                : "لا توجد ملازم مضافة بعد"
            }
            description="لم يتم رفع أي ملازم لهذا المستوى في Google Drive حتى الآن، وستظهر هنا تلقائياً فور إضافتها."
            ariaLabel="حالة عدم وجود ملازم"
            action={
              <Button
                render={<Link href="/" />}
                icon={<ArrowRight />}
              >
                الرجوع
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={SearchX}
            title="لا توجد نتائج مطابقة"
            description="لم نجد ملازم تطابق معايير البحث الحالية. يمكنك تعديل كلمات البحث أو مسح الفلاتر."
            ariaLabel="حالة عدم وجود نتائج"
            action={
              <Button
                type="button"
                icon={<RotateCcw />}
                onClick={resetAll}
              >
                مسح الفلاتر
              </Button>
            }
          />
        )
      ) : viewMode === "list" ? (
        <UiCard padding="none" className="gap-0 divide-y divide-border/60">
          {filteredSummaries.map((file) => (
            <Card
              key={`${file.major}-${file.level}-${file.semester}-${file.subject}-${file.instructor}-${file.driveId}`}
              file={file}
              viewMode="list"
            />
          ))}
        </UiCard>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
          {filteredSummaries.map((file) => (
            <Card
              key={`${file.major}-${file.level}-${file.semester}-${file.subject}-${file.instructor}-${file.driveId}`}
              file={file}
              viewMode="grid"
            />
          ))}
        </div>
      )}
    </div>
  );
}
