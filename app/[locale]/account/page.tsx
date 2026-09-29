import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { AnimatedCard } from "@/components/ui/animated-card";
import { CheckCircle2, Gift, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect(`/${locale}/sign-in`);

  const memberSince = new Date(session.user.createdAt).toLocaleDateString(
    locale === "ar" ? "ar-EG" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <>
      <PageHeader title={dict.account.title} subtitle={dict.account.subtitle} />
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/5 px-5 py-4">
            <Gift className="h-5 w-5 shrink-0 text-accent" />
            <p className="text-sm font-medium">{dict.account.freeBanner}</p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          <Reveal delay={0}>
            <AnimatedCard>
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <User className="h-7 w-7" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-lg font-bold">{session.user.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {session.user.email}
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                {dict.account.memberSince}:{" "}
                <span className="font-semibold text-foreground">{memberSince}</span>
              </div>
            </AnimatedCard>
          </Reveal>

          <Reveal delay={1}>
            <AnimatedCard>
              <h2 className="font-display text-lg font-bold">
                {dict.account.perksTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {dict.account.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
                    <span className="text-muted-foreground">{perk}</span>
                  </li>
                ))}
              </ul>
            </AnimatedCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
