import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Lightbulb, Target, Languages, Gift, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

const valueIcons = [Lightbulb, Target, Languages, Gift];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHeader title={dict.about.title} subtitle={dict.about.subtitle} />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        {dict.about.body.map((p, i) => (
          <Reveal key={i} delay={i}>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{p}</p>
          </Reveal>
        ))}

        <Reveal delay={1}>
          <div className="mt-10 rounded-2xl border border-accent/30 bg-accent/5 p-8">
            <h2 className="font-display flex items-center gap-2 text-2xl font-bold">
              <Target className="h-6 w-6 text-accent" />
              {dict.about.missionTitle}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              {dict.about.mission}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card/70 p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-3xl font-bold">{dict.about.leadershipTitle}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {dict.about.leadership.map((item) => (
                <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold">{dict.about.valuesTitle}</h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.about.values.map((v, i) => {
            const Icon = valueIcons[i] ?? Lightbulb;
            return (
              <StaggerItem key={v.title}>
                <AnimatedCard className="text-center">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
                </AnimatedCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>
    </>
  );
}
