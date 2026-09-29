import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { LegacyGrid, type LegacyLink } from "@/components/legacy-section";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "For Teachers" };

export default async function ForTeachersPage({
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
      title: ar ? "موارد المعلمين" : "Teacher Resources",
      desc: ar
        ? "عروض دروس وخطط وموارد صفية جاهزة."
        : "Ready lesson decks, plans and classroom resources.",
      href: "/for-teachers.html",
      badge: dict.common.free,
    },
    {
      title: ar ? "العروض التقديمية" : "Presentations",
      desc: ar
        ? "عروض تقديمية تفاعلية لكل الدروس."
        : "Interactive presentations for every lesson.",
      href: "/presentations/",
    },
    {
      title: ar ? "الأنشطة" : "Activities",
      desc: ar
        ? "أنشطة صفية وتفاعلية لإشراك الطلاب."
        : "Classroom and interactive activities to engage students.",
      href: "/activities/",
    },
  ];

  return (
    <>
      <PageHeader
        title={dict.sections.items[4].title}
        subtitle={dict.sections.items[4].desc}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <LegacyGrid links={links} />
        </Reveal>
      </section>
    </>
  );
}
