export type CurriculumKey = "egyptian" | "saudi" | "american" | "british" | "university";

export type CurriculumLink = {
  key: CurriculumKey;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  href: string;
};

export type CurriculumSection = {
  key: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  href: string;
  available: boolean;
};

export const CURRICULUM_LINKS: CurriculumLink[] = [
  { key: "egyptian", title: { en: "Egyptian Curriculum", ar: "المنهج المصري" }, description: { en: "National curriculum resources organized by stage, grade, chapter, and lesson.", ar: "موارد المنهج الوطني مرتبة حسب المرحلة والصف والوحدة والدرس." }, href: "/curricula/egyptian" },
  { key: "saudi", title: { en: "Saudi Curriculum", ar: "المنهج السعودي" }, description: { en: "Saudi resources organized from school stages down to lessons and practice.", ar: "موارد المنهج السعودي من المراحل الدراسية حتى الدروس والتدريب." }, href: "/curricula/saudi" },
  { key: "american", title: { en: "American Curriculum", ar: "المنهج الأمريكي" }, description: { en: "American lessons, books, worksheets, exams, and activities.", ar: "دروس وكتب وأوراق عمل وامتحانات وأنشطة البرنامج الأمريكي." }, href: "/curricula/american" },
  { key: "british", title: { en: "British Curriculum", ar: "المنهج البريطاني" }, description: { en: "British stages, books, lessons, explanations, and assessments.", ar: "مراحل وكتب ودروس وشروحات وتقييمات المنهج البريطاني." }, href: "/curricula/british" },
  { key: "university", title: { en: "University Mathematics", ar: "رياضيات الجامعة" }, description: { en: "University courses grouped by subject, explanation, practice, and assessment.", ar: "المقررات الجامعية مجمعة حسب الموضوع والشرح والتدريب والتقييم." }, href: "/curricula/university" },
];

const generalSections = [
  ["all", "All resources", "Browse every available resource in this curriculum."],
  ["stages", "Stages and grades", "Start with the school stage, grade, or level."],
  ["chapters", "Chapters and topics", "Move from a grade into its chapters and topics."],
  ["lessons", "Lessons", "Open lesson material and guided explanations."],
  ["worksheets", "Worksheets", "Practice sheets and printable exercises."],
  ["exams", "Exams and assessments", "Tests, revision papers, and answer keys."],
  ["presentations", "Presentations", "Visual teaching material for classroom use."],
  ["activities", "Activities and games", "Interactive practice, generators, and learning games."],
] as const;

const roots: Record<CurriculumKey, Record<string, string[]>> = {
  egyptian: { all: ["books", "worksheets", "exams", "presentations", "activities", "explanations"], stages: ["books"], chapters: ["books", "explanations"], lessons: ["books", "explanations"], worksheets: ["worksheets"], exams: ["exams"], presentations: ["presentations"], activities: ["activities", "lesson-games", "generators"] },
  saudi: { all: ["books", "worksheets", "exams", "presentations", "activities", "explanations"], stages: ["books"], chapters: ["books", "explanations"], lessons: ["books", "explanations"], worksheets: ["worksheets"], exams: ["exams"], presentations: ["presentations"], activities: ["activities", "lesson-games", "generators"] },
  american: { all: ["american-lessons", "american-worksheets", "american-exams", "presentations", "activities"], stages: ["american-lessons"], chapters: ["american-lessons"], lessons: ["american-lessons"], worksheets: ["american-worksheets"], exams: ["american-exams"], presentations: ["presentations"], activities: ["activities", "lesson-games", "generators"] },
  british: { all: ["books", "explanations", "worksheets", "exams", "activities"], stages: ["books"], chapters: ["books", "explanations"], lessons: ["books", "explanations"], worksheets: ["worksheets"], exams: ["exams"], presentations: ["presentations"], activities: ["activities", "lesson-games", "generators"] },
  university: { all: ["explanations", "presentations", "worksheets", "exams", "activities"], stages: ["explanations"], chapters: ["explanations"], lessons: ["explanations"], worksheets: ["worksheets"], exams: ["exams"], presentations: ["presentations"], activities: ["activities", "generators"] },
};

export function getCurriculumLinks(locale: "en" | "ar") {
  return CURRICULUM_LINKS.map((item) => ({ title: item.title[locale], desc: item.description[locale], href: item.href }));
}

export function getCurriculumByKey(key: string) {
  return CURRICULUM_LINKS.find((item) => item.key === key);
}

export function getCurriculumSections(key: CurriculumKey, locale: "en" | "ar") {
  return generalSections.map(([sectionKey, enTitle, enDescription]) => ({
    key: sectionKey,
    title: locale === "ar" ? ({ all: "كل الموارد", stages: "المراحل والصفوف", chapters: "الوحدات والموضوعات", lessons: "الدروس", worksheets: "أوراق العمل", exams: "الامتحانات والتقييمات", presentations: "العروض التقديمية", activities: "الأنشطة والألعاب" } as Record<string, string>)[sectionKey] : enTitle,
    description: locale === "ar" ? "تصفح هذا القسم للوصول إلى الموارد المتاحة بوضوح." : enDescription,
    roots: roots[key][sectionKey],
  }));
}
