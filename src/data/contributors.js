/**
 * Placeholder data for the home page Contributors section.
 *
 * To customize:
 * 1. Replace batch logos in `public/contributors/batches/` and update `participatingBatches`.
 * 2. Replace contributor photos in `public/contributors/people/` and update `individualContributors`.
 * 3. Leave `image` empty (`""`) to show the `fallback` initials automatically.
 * 4. Add an optional external URL in `href` to make an avatar clickable.
 */

export const participatingBatches = [
  {
    id: 1,
    name: "الدفعة 01 — علوم الحاسوب — المستوى الأول",
    subtitle: "علوم الحاسوب",
    image: "/contributors/batches/cs-batch-1.svg",
    fallback: "CS",
    href: "",
  },
  {
    id: 2,
    name: "الدفعة 01 — تقنية المعلومات — المستوى الأول",
    subtitle: "تقنية المعلومات",
    image: "/contributors/batches/it-batch-1.svg",
    fallback: "IT",
    href: "",
  },
  {
    id: 3,
    name: "الدفعة 02 — علوم الحاسوب — المستوى الثاني",
    subtitle: "علوم الحاسوب",
    image: "/contributors/batches/cs-batch-2.svg",
    fallback: "CS",
    href: "",
  },
  {
    id: 4,
    name: "الدفعة 02 — تقنية المعلومات — المستوى الثاني",
    subtitle: "تقنية المعلومات",
    image: "/contributors/batches/it-batch-2.svg",
    fallback: "IT",
    href: "",
  },
];

export const individualContributors = [
  {
    id: 1,
    name: "مطور المنصة",
    subtitle: "تطوير وتصميم",
    image: "/contributors/people/person-1.svg",
    fallback: "م م",
    href: "",
  },
  {
    id: 2,
    name: "منسق المحتوى",
    subtitle: "تنظيم المقررات",
    image: "/contributors/people/person-2.svg",
    fallback: "م ح",
    href: "",
  },
  {
    id: 3,
    name: "مندوب دفعة علوم الحاسوب",
    subtitle: "رفع الملازم",
    image: "",
    fallback: "أ م",
    href: "",
  },
  {
    id: 4,
    name: "مندوب دفعة تقنية المعلومات",
    subtitle: "مراجعة الملفات",
    image: "",
    fallback: "س ع",
    href: "",
  },
  {
    id: 5,
    name: "مساهم في التوثيق",
    subtitle: "أدلة إرشادية",
    image: "",
    fallback: "خ ب",
    href: "",
  },
  {
    id: 6,
    name: "مساهم في الأرشفة",
    subtitle: "فهرسة Google Drive",
    image: "",
    fallback: "م ر",
    href: "",
  },
];
