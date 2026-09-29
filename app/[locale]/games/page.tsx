import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Games" };

export default async function GamesPage({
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
      title: ar ? "ألعاب الرياضيات" : "Math Games",
      desc: ar
        ? "ألعاب تفاعلية تجعل تعلم الرياضيات ممتعاً لكل المراحل."
        : "Interactive games that make learning math fun for every grade.",
      href: "/games.html",
      badge: dict.common.free,
    },
    {
      title: ar ? "ألعاب الدروس" : "Lesson Games",
      desc: ar
        ? "ألعاب مرتبطة بدروس محددة لترسيخ المفاهيم."
        : "Games tied to specific lessons to reinforce concepts.",
      href: "/lesson-games/",
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.sections.items[3].title}
        subtitle={dict.sections.items[3].desc}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <LegacyGrid links={links} />
        </Reveal>
      </section>
    </>
  );
}
