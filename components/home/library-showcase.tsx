"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, FileText, ClipboardCheck, MonitorPlay, Gamepad2, Flag } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { AnimatedCard } from "@/components/ui/animated-card";
import { AnimatedLinkButton } from "@/components/ui/animated-button";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export type LibraryCategory = {
  id: "books" | "worksheets" | "exams" | "presentations" | "lesson-games" | "american";
  count: number;
  href: string;
  featured?: boolean;
};

const ICONS: Record<LibraryCategory["id"], React.ElementType> = {
  books: BookOpen,
  worksheets: FileText,
  exams: ClipboardCheck,
  presentations: MonitorPlay,
  "lesson-games": Gamepad2,
  american: Flag,
};

function AnimatedCount({ value }: { value: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {value.toLocaleString()}
    </motion.span>
  );
}

export function LibraryShowcase({
  dict,
  locale,
  categories,
}: {
  dict: Dictionary;
  locale: Locale;
  categories: LibraryCategory[];
}) {
  const isRtl = locale === "ar";
  const labels = dict.library.home.categories;

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.library.home.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{dict.library.home.subtitle}</p>
        </div>
      </Reveal>

      <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const Icon = ICONS[cat.id];
          return (
            <StaggerItem key={cat.id} className={cn(cat.featured && "lg:col-span-2 lg:row-span-2")}>
              <Link href={cat.href} className="block h-full">
                <AnimatedCard
                  className={cn(
                    "h-full",
                    cat.featured && "bg-primary text-primary-foreground border-primary"
                  )}
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <span
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-xl",
                        cat.featured ? "bg-primary-foreground/15" : "bg-primary/10 text-primary"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <p
                        className={cn(
                          "font-display text-4xl font-bold tracking-tight sm:text-5xl",
                          cat.featured && "text-primary-foreground"
                        )}
                      >
                        <AnimatedCount value={cat.count} />
                        <span className="ms-1 text-lg font-medium opacity-70">
                          {dict.library.home.unit}
                        </span>
                      </p>
                      <p
                        className={cn(
                          "mt-2 text-base font-semibold",
                          cat.featured ? "text-primary-foreground/90" : "text-foreground"
                        )}
                      >
                        {labels[cat.id]}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 text-sm font-semibold",
                        cat.featured ? "text-primary-foreground/80" : "text-accent"
                      )}
                    >
                      {dict.sections.explore}
                      <ArrowRight className={cn("h-4 w-4", isRtl && "-scale-x-100")} />
                    </span>
                  </div>
                </AnimatedCard>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal>
        <div className="mt-10 flex justify-center">
          <AnimatedLinkButton href={`/${locale}/library`} variant="outline">
            {dict.library.home.cta}
            <ArrowRight className={cn("h-4 w-4", isRtl && "-scale-x-100")} />
          </AnimatedLinkButton>
        </div>
      </Reveal>
    </section>
  );
}
