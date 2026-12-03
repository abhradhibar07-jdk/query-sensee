import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { DistributionItem } from "@/features/queriesense/data";
import { cn } from "@/lib/utils";

type ChartTooltipPayloadItem = {
  name?: string;
  value?: number;
  payload?: DistributionItem;
};

function DistributionTooltip({
  active,
  payload,
  total,
}: {
  active?: boolean;
  payload?: ChartTooltipPayloadItem[];
  total: number;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  const value = typeof item?.value === "number" ? item.value : 0;
  const name = item?.name ?? item?.payload?.name ?? "";
  const color = item?.payload?.color ?? "var(--brand-teal)";
  const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : "0.0";

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-lg">
      <div className="flex items-center gap-2">
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        <span className="font-medium text-foreground">{name}</span>
      </div>
      <p className="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
        {value.toLocaleString()} queries ({percentage}%)
      </p>
    </div>
  );
}

export function ChartPanel({
  title,
  subtitle,
  icon: Icon,
  iconTone = "emerald",
  data,
  centerValue,
  centerLabel,
  headerAction,
  compact = false,
  className,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  iconTone?: "amber" | "teal" | "emerald";
  data: DistributionItem[];
  centerValue: string;
  centerLabel: string;
  headerAction?: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const iconColorClass =
    iconTone === "amber"
      ? "text-[#e0aa5c]"
      : iconTone === "emerald"
        ? "text-brand-mint"
        : "text-brand-teal";

  return (
    <section
      className={cn(
        "qs-panel flex min-w-0 flex-col justify-between rounded-xl p-5 sm:p-6",
        className,
      )}
      aria-label={title}
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <Icon className={cn("size-[18px] shrink-0", iconColorClass)} aria-hidden="true" />
          )}
          <div>
            <h2 className="text-sm font-semibold text-foreground sm:text-[15px]">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        {headerAction}
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-col items-center gap-6 sm:flex-row",
          compact ? "sm:gap-5" : "sm:gap-7",
        )}
      >
        <div
          className={cn(
            "relative shrink-0",
            compact ? "h-40 w-40 sm:h-44 sm:w-44" : "h-44 w-44 sm:h-48 sm:w-48",
          )}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="name"
                innerRadius="64%"
                outerRadius="90%"
                paddingAngle={2}
                cornerRadius={3}
                stroke="var(--card)"
                strokeWidth={1.5}
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip content={<DistributionTooltip total={total} />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-semibold tracking-tight text-foreground tabular-nums sm:text-2xl">
              {centerValue}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
              {centerLabel}
            </span>
          </div>
        </div>

        <ul className="w-full min-w-0 flex-1 space-y-3" aria-label={`${title} legend`}>
          {data.map((item) => {
            const percentage = total > 0 ? ((item.count / total) * 100).toFixed(1) : "0.0";
            return (
              <li
                key={item.name}
                className="flex min-w-0 items-center gap-2.5 text-xs sm:text-[13px]"
              >
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate text-foreground/90">{item.name}</span>
                <span className="shrink-0 font-mono text-xs font-medium text-foreground tabular-nums">
                  {percentage}%
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
