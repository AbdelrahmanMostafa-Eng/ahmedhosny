"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { AnimatedLinkButton } from "@/components/ui/animated-button";
import { GradientDescentModel } from "@/components/home/gradient-descent-model";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

const symbols = ["∑", "π", "√", "∫", "∞", "θ", "Δ", "≈", "φ", "λ", "∂", "±"];

export function Hero({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const isRtl = locale === "ar";

  return (
    <section
      ref={ref}
      className="bg-grid relative flex min-h-[92vh] items-center overflow-hidden"
    >
      {/* Floating math symbols */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {symbols.map((s, i) => (
          <motion.span
            key={s + i}
            className="absolute font-display text-2xl font-bold text-primary/10 select-none dark:text-primary/20"
            style={{
              left: `${(i * 83) % 100}%`,
              top: `${(i * 47) % 90}%`,
            }}
            animate={{
              y: [0, -24, 0],
              rotate: [0, 8, -8, 0],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            {s}
          </motion.span>
        ))}
        {/* Accent glow */}
        <div className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6"
      >
        <div className={`grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] ${isRtl ? "lg:[&>div:first-child]:order-2 lg:[&>div:last-child]:order-1" : ""}`}>
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            {dict.hero.eyebrow}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {dict.hero.titleA}
            <br />
            <span className="text-gradient">{dict.hero.titleB}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <AnimatedLinkButton href={`/${locale}/curricula`} variant="primary">
              <BookOpen className="h-4 w-4" />
              {dict.hero.ctaPrimary}
              <ArrowRight className={`h-4 w-4 ${isRtl ? "-scale-x-100" : ""}`} />
            </AnimatedLinkButton>
            <AnimatedLinkButton href={`/${locale}/assistant`} variant="outline">
              <Sparkles className="h-4 w-4 text-accent" />
              {dict.hero.ctaSecondary}
            </AnimatedLinkButton>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-14 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {dict.hero.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="border-s-2 border-accent/60 ps-4"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-foreground">
                  {s.value}
                </dd>
                <dd className="text-xs text-muted-foreground">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: isRtl ? -24 : 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="flex justify-center lg:justify-end"
        >
          <GradientDescentModel isRtl={isRtl} />
        </motion.div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="h-9 w-5 rounded-full border-2 border-muted-foreground/40 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
