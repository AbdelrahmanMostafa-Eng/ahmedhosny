import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Folder, FileText, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { AnimatedCard } from "@/components/ui/animated-card";
import { readLibraryDir, BROWSABLE_ROOTS } from "@/lib/library";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Library" };

const ROOT_LABELS: Record<string, { en: string; ar: string }> = {
  books: { en: "Books", ar: "الكتب" },
  worksheets: { en: "Worksheets", ar: "أوراق العمل" },
  exams: { en: "Exams", ar: "الامتحانات" },
  presentations: { en: "Presentations", ar: "العروض التقديمية" },
  activities: { en: "Activities", ar: "الأنشطة" },
  generators: { en: "Exam Generators", ar: "مولّدات الامتحانات" },
  "lesson-games": { en: "Lesson Games", ar: "ألعاب الدروس" },
  explanations: { en: "Explanations", ar: "الشروحات" },
  "american-lessons": { en: "American Lessons", ar: "دروس أمريكية" },
  "american-exams": { en: "American Exams", ar: "امتحانات أمريكية" },
  "american-worksheets": { en: "American Worksheets", ar: "أوراق عمل أمريكية" },
};

export default async function LibraryPage({
  params,
}: {
  params: Promise<{ locale: string; segments?: string[] }>;
}) {
  const { locale, segments = [] } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);
  const ar = locale === "ar";

  if (segments.length === 0) {
    return (
      <>
        <PageHeader title={dict.library.title} subtitle={dict.library.subtitle} />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Reveal>
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BROWSABLE_ROOTS.map((root) => (
                <StaggerItem key={root}>
                  <Link href={`/${locale}/library/${root}`} className="block h-full">
                    <AnimatedCard>
                      <div className="flex h-full flex-col">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                          <Folder className="h-6 w-6" />
                        </span>
                        <h3 className="font-display mt-5 text-lg font-bold">
                          {ar ? ROOT_LABELS[root]?.ar : ROOT_LABELS[root]?.en}
                        </h3>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                          {dict.sections.explore}
                          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
                        </span>
                      </div>
                    </AnimatedCard>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </section>
      </>
    );
  }

  const dir = readLibraryDir(segments);
  if (!dir) notFound();

  const crumbBase = ROOT_LABELS[segments[0]];
  const title = segments.length === 1 && crumbBase ? (ar ? crumbBase.ar : crumbBase.en) : dir.title;

  return (
    <>
      <PageHeader title={title} subtitle={dict.library.browsing} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          {dir.entries.length === 0 ? (
            <p className="text-muted-foreground">{dict.library.empty}</p>
          ) : (
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dir.entries.map((entry) => {
                const href =
                  entry.type === "dir"
                    ? `/${locale}/library/${segments.join("/")}/${entry.slug}`
                    : `/${segments.join("/")}/${entry.slug}`;
                const external = entry.type === "file";
                return (
                  <StaggerItem key={entry.slug}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="block h-full"
                    >
                      <AnimatedCard>
                        <div className="flex h-full items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                            {entry.type === "dir" ? (
                              <Folder className="h-5 w-5" />
                            ) : (
                              <FileText className="h-5 w-5" />
                            )}
                          </span>
                          <span className="font-medium leading-snug">{entry.name}</span>
                        </div>
                      </AnimatedCard>
                    </a>
                  </StaggerItem>
                );
              })}
            </Stagger>
          )}
        </Reveal>
      </section>
    </>
  );
}
