import fs from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const dynamic = "force-static";

type AnswerKey = {
  title?: string;
  grade?: string;
  chapter?: string;
  items?: Array<{ question?: string; answer?: string }>;
};

async function getAnswerKey(slug: string) {
  const file = path.join(process.cwd(), "public", "answer-keys.json");
  const data = JSON.parse(await fs.readFile(file, "utf8")) as Record<string, AnswerKey>;
  return data[slug];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = await getAnswerKey(slug).catch(() => undefined);
  return { title: key?.title ? `${key.title} · Answer key` : "Answer key" };
}

export default async function AnswerKeyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = await getAnswerKey(slug).catch(() => undefined);
  if (!key) notFound();

  return (
    <main className="min-h-screen bg-background px-4 py-16 text-foreground sm:px-6">
      <article className="mx-auto max-w-3xl">
        <Link href="/en/library/american-lessons" className="text-sm font-semibold text-accent hover:underline">
          ← Back to resources
        </Link>
        <header className="mt-8 border-b border-border pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Answer key</p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{key.title ?? slug}</h1>
          <p className="mt-3 text-muted-foreground">{[key.grade, key.chapter].filter(Boolean).join(" · ")}</p>
        </header>
        <ol className="mt-8 space-y-5">
          {(key.items ?? []).map((item, index) => (
            <li key={`${slug}-${index}`} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <h2 className="font-semibold">{index + 1}. {item.question ?? "Question"}</h2>
              <p className="mt-3 whitespace-pre-wrap text-muted-foreground">{item.answer ?? "No answer provided."}</p>
            </li>
          ))}
        </ol>
      </article>
    </main>
  );
}
