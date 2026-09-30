export type CurriculumLink = {
  key: "egyptian" | "saudi" | "american" | "british" | "university";
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  href: string;
};

/** Canonical curriculum order. Content remains in its existing public folders. */
export const CURRICULUM_LINKS: CurriculumLink[] = [
  {
    key: "egyptian",
    title: { en: "Egyptian Curriculum", ar: "المنهج المصري" },
    description: {
      en: "Books, worksheets, presentations, activities, and explanations for the Egyptian national curriculum.",
      ar: "كتب وأوراق عمل وعروض وأنشطة وشروحات للمنهج الوطني المصري.",
    },
    href: "/books/egyptian-en-series.html",
  },
  {
    key: "saudi",
    title: { en: "Saudi Curriculum", ar: "المنهج السعودي" },
    description: {
      en: "Saudi curriculum resources organized by stage, grade, chapter, and lesson.",
      ar: "موارد المنهج السعودي مرتبة حسب المرحلة والصف والوحدة والدرس.",
    },
    href: "/library/books",
  },
  {
    key: "american",
    title: { en: "American Curriculum", ar: "المنهج الأمريكي" },
    description: {
      en: "American curriculum lessons, exams, worksheets, presentations, and activities.",
      ar: "دروس وامتحانات وأوراق عمل وعروض وأنشطة للمنهج الأمريكي.",
    },
    href: "/library/american-lessons",
  },
  {
    key: "british",
    title: { en: "British Curriculum", ar: "المنهج البريطاني" },
    description: {
      en: "British curriculum books, lessons, explanations, activities, and assessments.",
      ar: "كتب ودروس وشروحات وأنشطة وتقييمات المنهج البريطاني.",
    },
    href: "/library/books",
  },
  {
    key: "university",
    title: { en: "University Mathematics", ar: "رياضيات الجامعة" },
    description: {
      en: "University mathematics courses and advanced series with explanations and practice.",
      ar: "مقررات وسلاسل الرياضيات الجامعية مع الشروحات والتدريب.",
    },
    href: "/university-course.html",
  },
];

export function getCurriculumLinks(locale: "en" | "ar") {
  return CURRICULUM_LINKS.map((item) => ({
    title: item.title[locale],
    desc: item.description[locale],
    href: item.href,
  }));
}

export const curriculumKeys = CURRICULUM_LINKS.map((item) => item.key);
const curriculumKeySet = new Set(curriculumKeys);

export function isCurriculumKey(value: string): value is CurriculumLink["key"] {
  return curriculumKeySet.has(value as CurriculumLink["key"]);
}

export function getCurriculumByKey(key: string) {
  return isCurriculumKey(key) ? CURRICULUM_LINKS.find((item) => item.key === key) : undefined;
}
