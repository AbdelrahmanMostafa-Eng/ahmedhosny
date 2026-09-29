"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Mail, Lock, User, Sigma, Gift } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

export function AuthForm({
  mode,
  dict,
  locale,
}: {
  mode: "sign-in" | "sign-up";
  dict: Dictionary;
  locale: Locale;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isSignUp = mode === "sign-up";

  async function onGoogleSignIn() {
    setError(null);
    setGoogleLoading(true);
    try {
      const res = await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/${locale}/account`,
      });
      if (res.error) throw new Error(res.error.message);
      if (res.data?.url) {
        window.location.assign(res.data.url);
      }
    } catch (err) {
      console.error("[auth/google]", err);
      setError("Google sign-in is unavailable for this preview until its callback URL is added to the Google OAuth client.");
      setGoogleLoading(false);
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const name = String(data.get("name") || "");

    try {
      if (isSignUp) {
        const res = await signUp.email({ email, password, name });
        if (res.error) throw new Error(res.error.message);
      } else {
        const res = await signIn.email({ email, password });
        if (res.error) throw new Error(res.error.message);
      }
      router.push(`/${locale}/account`);
      router.refresh();
    } catch (err) {
      setError(
        isSignUp
          ? "Could not create account. The email may already be in use."
          : "Invalid email or password."
      );
      console.error("[auth]", err);
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-card py-3 ps-11 pe-4 text-sm outline-none placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-md"
    >
      <div className="rounded-3xl border border-border bg-card p-8 shadow-xl shadow-primary/5">
        <div className="flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Sigma className="h-7 w-7" />
          </span>
          <h1 className="font-display mt-5 text-2xl font-bold">
            {isSignUp ? dict.auth.createAccount : dict.auth.welcome}
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Gift className="h-4 w-4 text-accent" />
            {dict.auth.freeNote}
          </p>
        </div>

        <button
          type="button"
          onClick={onGoogleSignIn}
          disabled={loading || googleLoading}
          className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-background py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-60"
        >
          {googleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full border border-border text-xs font-bold">G</span>
          )}
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          <span>or use email</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {isSignUp && (
            <div className="relative">
              <User className="absolute start-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
              <input
                name="name"
                required
                placeholder={dict.auth.name}
                className={inputCls}
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute start-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
            <input
              name="email"
              type="email"
              required
              placeholder={dict.auth.email}
              className={inputCls}
            />
          </div>
          <div className="relative">
            <Lock className="absolute start-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder={dict.auth.password}
              className={inputCls}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading
              ? isSignUp
                ? dict.auth.signingUp
                : dict.auth.signingIn
              : isSignUp
                ? dict.auth.signUp
                : dict.auth.signIn}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isSignUp ? dict.auth.haveAccount : dict.auth.noAccount}{" "}
          <Link
            href={`/${locale}/${isSignUp ? "sign-in" : "sign-up"}`}
            className="font-semibold text-accent hover:underline"
          >
            {isSignUp ? dict.auth.signIn : dict.auth.signUp}
          </Link>
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        {dict.auth.memberPerks}
      </p>
    </motion.div>
  );
}
