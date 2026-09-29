import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Curricula" };

export default async function CurriculaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const ar = locale === "ar";

  const links: LegacyLink[] = [
    {
      title: ar ? "المنهج المصري" : "Egyptian Curriculum",
      desc: ar
        ? "كتب وأوراق عمل وعروض وأنشطة المنهج الوطني المصري لكل الصفوف."
        : "Books, worksheets, presentations and activities for the Egyptian national curriculum across all grades.",
      href: ar ? "/books/egyptian-ar-series.html" : "/books/egyptian-en-series.html",
      badge: dict.common.free,
    },
    {
      title: ar ? "المنهج الأمريكي" : "American Curriculum",
      desc: ar
        ? "دروس وامتحانات وأوراق عمل البرنامج الأمريكي من الروضة حتى الثانوية."
        : "Lessons, exams and worksheets for the American program from kindergarten through high school.",
      href: `/${locale}/library/american-lessons`,
      badge: dict.common.free,
    },
    {
      title: ar ? "المقررات الجامعية" : "University Courses",
      desc: ar
        ? "مقررات وسلاسل رياضيات جامعية مع شروحات مفصلة."
        : "University-level mathematics courses and series with detailed explanations.",
      href: "/university-course.html",
    },
    {
      title: ar ? "السلاسل الجامعية" : "University Series",
      desc: ar
        ? "سلاسل متكاملة في موضوعات الرياضيات المتقدمة."
        : "Complete series across advanced mathematics topics.",
      href: "/university-series.html",
    },
    {
      title: ar ? "الأدلة الرسمية" : "Official Guides",
      desc: ar
        ? "الأدلة والمواصفات الرسمية للمناهج والامتحانات."
        : "Official guides and specifications for curricula and exams.",
      href: "/official-guides.html",
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.sections.items[0].title}
        subtitle={dict.sections.items[0].desc}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <LegacyGrid links={links} />
        </Reveal>
      </section>
    </>
  );
}
