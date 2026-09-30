"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function AnimatedCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 200, damping: 25 });
  const sy = useSpring(my, { stiffness: 200, damping: 25 });
  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const rotateY = useTransform(sx, [0, 1], [-6, 6]);

  function onMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "group relative h-full rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10 [perspective:1000px]",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--gx,50%) var(--gy,50%), color-mix(in srgb, var(--accent) 12%, transparent), transparent 40%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-60">
        <div className="absolute -right-5 -top-7 font-serif text-7xl font-bold text-primary/5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
          ∑
        </div>
        <div className="absolute bottom-3 right-5 font-mono text-[10px] tracking-[0.22em] text-accent/35">
          π · √x · ∫
        </div>
        <div className="absolute bottom-0 left-0 h-px w-24 bg-gradient-to-r from-accent/30 to-transparent" />
        <div className="absolute right-0 top-0 h-20 w-20 opacity-30" style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "9px 9px" }} />
      </div>
      <div className="relative z-10 h-full" style={{ transform: "translateZ(20px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
