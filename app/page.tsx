import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { defaultLocale, locales } from "@/lib/i18n/config";

export default async function RootPage() {
  const accept = (await headers()).get("accept-language") ?? "";
  const preferred = accept.toLowerCase().startsWith("ar") ? "ar" : defaultLocale;
  const locale = (locales as readonly string[]).includes(preferred)
    ? preferred
    : defaultLocale;
  redirect(`/${locale}`);
}
