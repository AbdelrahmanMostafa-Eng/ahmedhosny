"use client";

import { ExternalLink } from "lucide-react";
import { AnimatedCard } from "@/components/ui/animated-card";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export type LegacyLink = {
  title: string;
  desc: string;
  href: string;
  badge?: string;
};

export function LegacyGrid({ links }: { links: LegacyLink[] }) {
  return (
    <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((l) => (
        <StaggerItem key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="block h-full">
            <AnimatedCard>
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold">{l.title}</h3>
                  {l.badge && (
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      {l.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {l.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <ExternalLink className="h-4 w-4" />
                </span>
              </div>
            </AnimatedCard>
          </a>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
