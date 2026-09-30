"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, Loader2, User, Bot } from "lucide-react";
import { InlineMath, BlockMath } from "react-katex";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";

// Render text with $...$ inline and $$...$$ block math.
function MathText({ text }: { text: string }) {
  const parts = useMemo(() => {
    const out: React.ReactNode[] = [];
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let key = 0;
    while ((m = regex.exec(text)) !== null) {
      if (m.index > last) out.push(<span key={key++}>{text.slice(last, m.index)}</span>);
      if (m[1] !== undefined) {
        try {
          out.push(<BlockMath key={key++} math={m[1]} />);
        } catch {
          out.push(<code key={key++}>{m[1]}</code>);
        }
      } else if (m[2] !== undefined) {
        try {
          out.push(<InlineMath key={key++} math={m[2]} />);
        } catch {
          out.push(<code key={key++}>{m[2]}</code>);
        }
      }
      last = regex.lastIndex;
    }
    if (last < text.length) out.push(<span key={key++}>{text.slice(last)}</span>);
    return out;
  }, [text]);

  return <div className="whitespace-pre-wrap leading-relaxed">{parts}</div>;
}

export function AssistantChat({
  dict,
  locale,
  compact = false,
}: {
  dict: Dictionary;
  locale: Locale;
  compact?: boolean;
}) {
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { locale },
    }),
  });
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const busy = status === "submitted" || status === "streaming";
  const isRtl = locale === "ar";

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, status]);

  function submit(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    sendMessage({ text: t });
    setInput("");
  }

  const empty = messages.length === 0;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-card",
        compact ? "h-full" : "h-[70vh] min-h-[480px] shadow-xl shadow-primary/5"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-secondary/50 px-4 py-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-foreground">
          <MessageCircle className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{dict.assistant.title}</p>
          <p className="truncate text-xs text-muted-foreground">
            {busy ? dict.assistant.thinking : dict.assistant.subtitle}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {empty ? (
          <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/15 text-accent"
            >
              <Bot className="h-8 w-8" />
            </motion.div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {dict.assistant.greeting}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {dict.assistant.suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-accent hover:text-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {messages.map((m) => {
              const isUser = m.role === "user";
              const text = m.parts
                .map((p) => (p.type === "text" ? p.text : ""))
                .join("");
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex gap-3", isUser && "flex-row-reverse")}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg",
                      isUser
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent/15 text-accent"
                    )}
                  >
                    {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </span>
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                      isUser
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
                    ) : (
                      <MathText text={text} />
                    )}
                  </div>
                </motion.div>
              );
            })}
            {busy && messages[messages.length - 1]?.role === "user" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-2 rounded-2xl bg-secondary px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {dict.assistant.thinking}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
        {error && (
          <p role="alert" className="mt-3 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
            {dict.assistant.error}
          </p>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="border-t border-border bg-background/60 p-3"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing &&
                (e as any).keyCode !== 229
              ) {
                e.preventDefault();
                submit(input);
              }
            }}
            placeholder={dict.assistant.placeholder}
            rows={1}
            className="max-h-32 flex-1 resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label={dict.assistant.send}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground shadow-md shadow-accent/25 transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            {busy ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className={cn("h-5 w-5", isRtl && "-scale-x-100")} />
            )}
          </button>
        </div>
        <p className="mt-2 px-1 text-[11px] text-muted-foreground">
          {dict.assistant.disclaimer}
        </p>
      </form>
    </div>
  );
}
