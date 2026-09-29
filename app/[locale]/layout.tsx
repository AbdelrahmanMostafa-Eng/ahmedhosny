import { notFound } from "next/navigation";
import { isLocale, localeDir, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AssistantWidget } from "@/components/assistant-widget";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const dir = localeDir[locale as Locale];

  return (
    <div dir={dir} lang={locale} className="flex min-h-screen flex-col">
      <ThemeProvider>
        <SmoothScroll>
          <SiteHeader dict={dict} locale={locale as Locale} />
          <main className="flex-1 pt-16">{children}</main>
          <SiteFooter dict={dict} locale={locale as Locale} />
          <AssistantWidget dict={dict} locale={locale as Locale} />
        </SmoothScroll>
      </ThemeProvider>
    </div>
  );
}
