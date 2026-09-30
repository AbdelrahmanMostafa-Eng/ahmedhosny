import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCurriculumByKey, getCurriculumSections, type CurriculumKey } from "@/lib/curricula";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; key: string; section: string }> }): Promise<Metadata> {
  const { key, section } = await params;
  const curriculum = getCurriculumByKey(key);
  const item = curriculum ? getCurriculumSections(curriculum.key, "en").find((entry) => entry.key === section) : undefined;
  return { title: item?.title ?? "Resources" };
}

export default async function CurriculumSectionPage({ params }: { params: Promise<{ locale: string; key: string; section: string }> }) {
  const { locale, key, section } = await params;
  if (!isLocale(locale)) notFound();
  const curriculum = getCurriculumByKey(key);
  if (!curriculum) notFound();
  const currentLocale = locale === "ar" ? "ar" : "en";
  const item = getCurriculumSections(curriculum.key as CurriculumKey, currentLocale).find((entry) => entry.key === section);
  if (!item) notFound();
  const dict = await getDictionary(locale as Locale);
  const links: LegacyLink[] = item.roots.map((root) => ({
    title: root.replaceAll("-", " ").replace(/\b\w/g, (char) => char.toUpperCase()),
    desc: currentLocale === "ar" ? "افتح مجموعة الموارد وتصفح المرحلة والصف والوحدة والدرس." : `Browse the ${root.replaceAll("-", " ")} collection by its available folders and files.`,
    href: `/${locale}/library/${root}`,
    badge: dict.common.free,
  }));

  return (
    <>
      <PageHeader title={`${curriculum.title[currentLocale]} — ${item.title}`} subtitle={item.description} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <LegacyGrid links={links} />
      </section>
    </>
  );
}
