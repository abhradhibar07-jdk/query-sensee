import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import type { DemoMetric } from "@/features/queriesense/data";
import { cn } from "@/lib/utils";

const toneTileClasses: Record<DemoMetric["tone"], string> = {
  emerald: "qs-icon-emerald",
  amber: "qs-icon-amber",
  coral: "qs-icon-coral",
  teal: "qs-icon-teal",
};

const sparklineToneClasses: Record<DemoMetric["tone"], string> = {
  emerald: "text-brand-mint",
  amber: "text-[#e0aa5c]",
  coral: "text-[#e68c81]",
  teal: "text-brand-teal",
};

const trendTextClasses: Record<DemoMetric["tone"], string> = {
  emerald: "text-brand-mint",
  amber: "text-[#e0aa5c]",
  coral: "text-[#e68c81]",
  teal: "text-brand-mint",
};

export function MetricCard({ metric, icon: Icon }: { metric: DemoMetric; icon: LucideIcon }) {
  const isUp = metric.trend === "up";
  const TrendIcon = isUp ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="qs-panel-interactive flex min-h-[132px] items-center justify-between gap-4 rounded-xl p-5 sm:p-6 hover:-translate-y-0.5">
      <div className="flex min-w-0 items-center gap-3.5">
        <span className={cn("qs-icon-tile size-11 shrink-0", toneTileClasses[metric.tone])}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-muted-foreground">{metric.label}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {metric.value}
          </p>
          <p
            className={cn(
              "mt-2 flex items-center gap-1 font-mono text-[11px] tabular-nums",
              trendTextClasses[metric.tone],
            )}
          >
            <TrendIcon className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{metric.change}</span>
            <span className="font-sans text-[11px] text-muted-foreground">vs last week</span>
          </p>
        </div>
      </div>
      <svg
        className={cn("qs-sparkline h-10 w-20 shrink-0 sm:w-22", sparklineToneClasses[metric.tone])}
        viewBox="0 0 100 40"
        role="img"
        aria-label={`${metric.label} ${isUp ? "upward" : "downward"} trend`}
      >
        <path d={metric.sparklinePath} />
      </svg>
    </article>
  );
}
