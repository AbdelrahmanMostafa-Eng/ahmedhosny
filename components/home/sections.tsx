"use client";

import Link from "next/link";
import {
  BookOpen,
  FileText,
  Trophy,
  Gamepad2,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  curricula: BookOpen,
  exams: FileText,
  competitions: Trophy,
  games: Gamepad2,
  teachers: GraduationCap,
  assistant: Sparkles,
};

export function Sections({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {dict.sections.title}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{dict.sections.subtitle}</p>
      </Reveal>

      <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dict.sections.items.map((item) => {
          const Icon = icons[item.id] ?? BookOpen;
          return (
            <StaggerItem key={item.id}>
              <Link href={`/${locale}${item.href}`} className="block h-full">
                <AnimatedCard>
                  <div className="flex h-full flex-col">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-display mt-5 text-xl font-bold">{item.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      {dict.sections.explore}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                    </span>
                  </div>
                </AnimatedCard>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
