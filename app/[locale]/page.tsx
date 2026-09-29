import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/hero";
import { Sections } from "@/components/home/sections";
import { AssistantCta } from "@/components/home/assistant-cta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <Hero dict={dict} locale={locale as Locale} />
      <Sections dict={dict} locale={locale as Locale} />
      <AssistantCta dict={dict} locale={locale as Locale} />
    </>
  );
}
