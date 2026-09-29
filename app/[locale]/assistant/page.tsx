import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { AssistantChat } from "@/components/assistant-chat";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Assistant" };

export default async function AssistantPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHeader title={dict.assistant.title} subtitle={dict.assistant.subtitle} />
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Reveal>
          <AssistantChat dict={dict} locale={locale as Locale} />
        </Reveal>
      </section>
    </>
  );
}
