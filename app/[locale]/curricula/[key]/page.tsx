import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCurriculumByKey, getCurriculumSections, type CurriculumKey } from "@/lib/curricula";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; key: string }> }): Promise<Metadata> {
  const { key } = await params;
  return { title: getCurriculumByKey(key)?.title.en ?? "Curriculum" };
}

export default async function CurriculumDetailPage({ params }: { params: Promise<{ locale: string; key: string }> }) {
  const { locale, key } = await params;
  if (!isLocale(locale)) notFound();
  const curriculum = getCurriculumByKey(key);
  if (!curriculum) notFound();
  const dict = await getDictionary(locale as Locale);
  const currentLocale = locale === "ar" ? "ar" : "en";
  const sections = getCurriculumSections(curriculum.key as CurriculumKey, currentLocale);
  const links: LegacyLink[] = sections.map((section) => ({
    title: section.title,
    desc: `${section.description}${section.roots.length ? ` ${section.roots.length} resource collections available.` : ""}`,
    href: `/${locale}/curricula/${curriculum.key}/${section.key}`,
    badge: section.roots.length ? `${section.roots.length} collections` : undefined,
  }));

  return (
    <>
      <PageHeader title={curriculum.title[currentLocale]} subtitle={curriculum.description[currentLocale]} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="mb-8 max-w-3xl text-muted-foreground">
          {currentLocale === "ar" ? "ابدأ بكل الموارد، ثم انتقل إلى المرحلة والصف والوحدة والدرس." : "Start with all resources, then narrow your path by stage, grade, chapter, and lesson."}
        </p>
        <LegacyGrid links={links} />
      </section>
    </>
  );
}
