import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact-form";
import { Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <PageHeader title={dict.contact.title} subtitle={dict.contact.subtitle} />
      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:grid-cols-[0.8fr_1.2fr] sm:px-6">
        <Reveal>
          <div className="space-y-4 rounded-3xl border border-border bg-card/70 p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold">{dict.contact.title}</h2>
            <a href={`mailto:${dict.contact.emailValue}`} className="flex items-start gap-3 rounded-2xl border border-border p-4 transition-colors hover:border-accent/60">
              <Mail className="mt-0.5 h-5 w-5 text-accent" />
              <span><span className="block text-xs uppercase tracking-widest text-muted-foreground">Email</span><span className="mt-1 block break-all font-medium">{dict.contact.emailValue}</span></span>
            </a>
            <a href="https://wa.me/966545001246" target="_blank" rel="noreferrer" className="flex items-start gap-3 rounded-2xl border border-border p-4 transition-colors hover:border-accent/60">
              <MessageCircle className="mt-0.5 h-5 w-5 text-accent" />
              <span><span className="block text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</span><span className="mt-1 block font-medium">{dict.contact.whatsappValue}</span></span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}><ContactForm dict={dict} /></Reveal>
      </section>
    </>
  );
}
