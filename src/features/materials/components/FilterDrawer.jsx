"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { FunnelPlus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select";
import { RadioGroupField } from "@/components/ui/radio-group";
import {
  MAJOR_OPTIONS,
  DEFAULT_LEVELS,
  DEFAULT_SEMESTERS,
  getShortLevelLabel,
  getShortSemesterLabel,
} from "@/lib/academics";

const ALL_MAJORS_OPTIONS = [{ value: "", label: "الكل" }, ...MAJOR_OPTIONS];

const CATEGORY_OPTIONS = [
  { value: "", label: "الكل" },
  { value: "material", label: "ملزمة" },
  { value: "exam", label: "اختبار" },
];

export default function MaterialFilterDrawer({
  isOpen,
  onOpenChange,
  filters,
  setMajor,
  setLevel,
  setSemester,
  setSubject,
  setInstructor,
  setCategory,
  resetAll,
  options,
  activeFilterCount,
  savedPreferences = { major: "", level: "", semester: "" },
}) {
  const availableLevels =
    options?.levels?.length > 0 ? options.levels : DEFAULT_LEVELS;
  const availableSemesters =
    options?.semesters?.length > 0 ? options.semesters : DEFAULT_SEMESTERS;

  const hasSavedMajor = Boolean(savedPreferences?.major);
  const hasSavedLevel = Boolean(savedPreferences?.level);
  const hasSavedSemester = Boolean(savedPreferences?.semester);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>فلتر الملازم</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 sm:gap-5">
          {/* 0. File Category */}
          <RadioGroupField
            label="نوع الملف"
            value={filters.category}
            onChange={setCategory}
            options={CATEGORY_OPTIONS}
          />

          {/* 1. Subject */}
          <SelectField
            variant="secondary"
            label="المادة الدراسية"
            value={filters.subject}
            onChange={setSubject}
            options={[
              { value: "", label: "جميع المواد الدراسية" },
              ...options.subjects.map((sub) => ({
                value: sub,
                label: sub,
              })),
            ]}
          />

          {/* 2. Instructor */}
          <SelectField
            variant="secondary"
            label="الدكتور / الأستاذ"
            value={filters.instructor}
            onChange={setInstructor}
            options={[
              { value: "", label: "جميع الأساتذة" },
              ...options.instructors.map((ins) => ({
                value: ins,
                label: ins,
              })),
            ]}
          />

          {/* 3. Academic Major (hidden when saved in user preferences) */}
          {!hasSavedMajor && (
            <RadioGroupField
              label="التخصص الأكاديمي"
              value={filters.major}
              onChange={setMajor}
              options={ALL_MAJORS_OPTIONS}
            />
          )}

          {/* 4. Semester (hidden when saved in user preferences) */}
          {!hasSavedSemester && (
            <RadioGroupField
              label="الترم الدراسي"
              value={filters.semester}
              onChange={setSemester}
              options={[
                { value: "", label: "الكل" },
                ...availableSemesters.map((sem) => ({
                  value: String(sem),
                  label: getShortSemesterLabel(sem),
                })),
              ]}
            />
          )}

          {/* 5. Academic Level (hidden when saved in user preferences) */}
          {!hasSavedLevel && (
            <RadioGroupField
              label="المستوى الدراسي"
              value={filters.level}
              onChange={setLevel}
              options={[
                { value: "", label: "الكل" },
                ...availableLevels.map((lvl) => ({
                  value: String(lvl),
                  label: getShortLevelLabel(lvl),
                })),
              ]}
            />
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="default"
            onClick={() => onOpenChange(false)}
          >
            تطبيق
          </Button>

          {activeFilterCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={resetAll}
              icon={<RotateCcw />}
            >
              مسح الفلاتر
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
