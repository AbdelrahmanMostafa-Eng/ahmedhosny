import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHeader title={dict.faq.title} subtitle={dict.faq.subtitle} />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <FaqAccordion items={dict.faq.items} />
        </Reveal>
      </section>
    </>
  );
}
