"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Languages, Sigma, User, LogOut, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";
import { useSession, signOut } from "@/lib/auth-client";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

export function SiteHeader({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const switchedPath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/curricula`, label: dict.nav.curricula },
    { href: `/${locale}/exam-studio`, label: dict.nav.examStudio },
    { href: `/${locale}/competitions`, label: dict.nav.competitions },
    { href: `/${locale}/games`, label: dict.nav.games },
    { href: `/${locale}/about`, label: dict.nav.about },
  ];

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link href={`/${locale}`} className="group flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <Sigma className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight">
              {dict.brand}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {dict.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                isActive(l.href) && "text-foreground"
              )}
            >
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-secondary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{l.label}</span>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <Link
            href={`/${locale}/assistant`}
            className="hidden items-center gap-1.5 rounded-full bg-accent/15 px-3 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent/25 sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden xl:inline">{dict.nav.assistant}</span>
          </Link>

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          <Link
            href={switchedPath}
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Switch language"
            title={dict.common.language}
          >
            <Languages className="h-4.5 w-4.5" />
          </Link>

          {session?.user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href={`/${locale}/account`}
                className="flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary/70"
              >
                <User className="h-4 w-4" />
                <span className="max-w-24 truncate">{session.user.name}</span>
              </Link>
              <button
                onClick={async () => {
                  await signOut();
                  router.refresh();
                }}
                aria-label={dict.auth.signOut}
                className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </div>
          ) : (
            <Link
              href={`/${locale}/sign-in`}
              className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-transform hover:scale-[1.03] sm:inline-block"
            >
              {dict.auth.signIn}
            </Link>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-full text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-4 py-4">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={l.href}
                    className={cn(
                      "block rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                      isActive(l.href) && "bg-secondary text-foreground"
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="flex gap-2 pt-2">
                {session?.user ? (
                  <>
                    <Link
                      href={`/${locale}/account`}
                      className="flex-1 rounded-xl bg-secondary px-4 py-2.5 text-center text-sm font-semibold"
                    >
                      {dict.auth.account}
                    </Link>
                    <button
                      onClick={async () => {
                        await signOut();
                        router.refresh();
                      }}
                      className="flex-1 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold"
                    >
                      {dict.auth.signOut}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/${locale}/sign-in`}
                      className="flex-1 rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                    >
                      {dict.auth.signIn}
                    </Link>
                    <Link
                      href={`/${locale}/sign-up`}
                      className="flex-1 rounded-xl border border-border px-4 py-2.5 text-center text-sm font-semibold"
                    >
                      {dict.auth.signUp}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
