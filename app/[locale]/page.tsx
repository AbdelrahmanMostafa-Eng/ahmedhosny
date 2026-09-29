import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/hero";
import { Sections } from "@/components/home/sections";
import { LibraryShowcase, type LibraryCategory } from "@/components/home/library-showcase";
import { countHtmlFiles } from "@/lib/library";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  const categories: LibraryCategory[] = [
    {
      id: "books",
      count: countHtmlFiles("books"),
      href: `/${locale}/library/books`,
      featured: true,
    },
    { id: "exams", count: countHtmlFiles("exams"), href: `/${locale}/library/exams` },
    { id: "worksheets", count: countHtmlFiles("worksheets"), href: `/${locale}/library/worksheets` },
    {
      id: "lesson-games",
      count: countHtmlFiles("lesson-games"),
      href: `/${locale}/library/lesson-games`,
    },
    {
      id: "presentations",
      count: countHtmlFiles("presentations"),
      href: `/${locale}/library/presentations`,
    },
    {
      id: "american",
      count:
        countHtmlFiles("american-lessons") +
        countHtmlFiles("american-exams") +
        countHtmlFiles("american-worksheets"),
      href: `/${locale}/library/american-lessons`,
    },
  ];

  return (
    <>
      <Hero dict={dict} locale={locale as Locale} />
      <LibraryShowcase dict={dict} locale={locale as Locale} categories={categories} />
      <Sections dict={dict} locale={locale as Locale} />
    </>
  );
}
