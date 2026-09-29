import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { AuthForm } from "@/components/auth-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sign up" };

export default async function SignUpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) redirect(`/${locale}/account`);

  return (
    <section className="bg-grid flex min-h-[calc(100vh-4rem)] items-center px-4 py-16 sm:px-6">
      <AuthForm mode="sign-up" dict={dict} locale={locale as Locale} />
    </section>
  );
}
