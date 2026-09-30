import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";
import { getCurriculumLinks } from "@/lib/curricula";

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

  const links: LegacyLink[] = getCurriculumLinks(ar ? "ar" : "en").map((link, index) => ({
    ...link,
    href: index === 0
      ? ar ? "/books/egyptian-ar-series.html" : "/books/egyptian-en-series.html"
      : index === 1
        ? `/${locale}/library/books?curriculum=saudi`
        : index === 3
          ? `/${locale}/library/books?curriculum=british`
          : link.href.startsWith("/library/") ? `/${locale}${link.href}` : link.href,
    badge: dict.common.free,
  }));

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
