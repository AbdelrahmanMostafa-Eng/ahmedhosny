import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Competitions" };

export default async function CompetitionsPage({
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
      title: ar ? "المسابقات" : "Competitions",
      desc: ar
        ? "مسابقات وأولمبيادات رياضية لكل المستويات."
        : "Math competitions and olympiads for every level.",
      href: "/competitions.html",
      badge: dict.common.free,
    },
    {
      title: ar ? "نماذج المسابقات" : "Competition Mocks",
      desc: ar
        ? "نماذج محاكاة للمسابقات مع توقيت حقيقي."
        : "Timed mock competition simulations.",
      href: "/competition-mocks.html",
    },
    {
      title: ar ? "إجابات المسابقات" : "Competition Answers",
      desc: ar
        ? "حلول مشروحة لمسائل المسابقات."
        : "Worked solutions for competition problems.",
      href: "/competition-answers.html",
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.sections.items[2].title}
        subtitle={dict.sections.items[2].desc}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <LegacyGrid links={links} />
        </Reveal>
      </section>
    </>
  );
}
