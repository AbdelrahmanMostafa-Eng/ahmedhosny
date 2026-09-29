"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { AnimatedLinkButton } from "@/components/ui/animated-button";
import { Reveal } from "@/components/ui/reveal";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

export function AssistantCta({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const isRtl = locale === "ar";
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(700px circle at 50% -20%, var(--accent), transparent 60%)",
            }}
          />
          <motion.span
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-accent/30"
          >
            <Sparkles className="h-8 w-8" />
          </motion.span>
          <h2 className="font-display relative mt-6 text-3xl font-bold sm:text-4xl">
            {dict.assistant.title}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-primary-foreground/80">
            {dict.assistant.subtitle}
          </p>
          <div className="relative mt-8 flex justify-center">
            <AnimatedLinkButton href={`/${locale}/assistant`} variant="accent">
              {dict.common.getStarted}
              <ArrowRight className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`} />
            </AnimatedLinkButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
