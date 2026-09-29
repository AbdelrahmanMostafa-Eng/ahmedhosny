import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Exam Studio" };

export default async function ExamStudioPage({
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
      title: ar ? "استوديو الامتحانات" : "Exam Studio",
      desc: ar
        ? "أنشئ وتدرّب على امتحانات مخصصة بظروف حقيقية."
        : "Create and practice custom exams under real conditions.",
      href: `/${locale}/library/generators`,
      badge: dict.common.free,
    },
    {
      title: ar ? "امتحانات القبول" : "Admission Exams",
      desc: ar
        ? "نماذج امتحانات قبول جامعية مع الإجابات."
        : "University admission exam models with answers.",
      href: "/admission-exams.html",
    },
    {
      title: ar ? "نماذج القبول التجريبية" : "Admission Mocks",
      desc: ar
        ? "امتحانات تجريبية محاكية للقبول الجامعي."
        : "Simulated mock exams for university admission.",
      href: "/admission-mocks.html",
    },
    {
      title: ar ? "إجابات القبول" : "Admission Answers",
      desc: ar
        ? "مفاتيح إجابات نماذج القبول مشروحة."
        : "Explained answer keys for admission models.",
      href: "/admission-answers.html",
    },
    {
      title: ar ? "بنك الأسئلة" : "Question Bank",
      desc: ar
        ? "بنوك أسئلة مولّدة ومتنوعة لكل الموضوعات."
        : "Generated and diverse question banks across all topics.",
      href: `/${locale}/library/exams`,
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.sections.items[1].title}
        subtitle={dict.sections.items[1].desc}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <LegacyGrid links={links} />
        </Reveal>
      </section>
    </>
  );
}
