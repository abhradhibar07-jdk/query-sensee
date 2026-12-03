import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  FileText,
  ListChecks,
  PieChart as PieChartIcon,
  Send,
  Sparkles,
  Ticket,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChartPanel } from "@/features/queriesense/components/chart-panel";
import { MetricCard } from "@/features/queriesense/components/metric-card";
import { TicketTable } from "@/features/queriesense/components/ticket-table";
import {
  demoCategoryDistributions,
  demoMetrics,
  demoStatusDistribution,
  type DemoTicket,
  type TimeRangeKey,
} from "@/features/queriesense/data";
import type { ViewKey } from "@/features/queriesense/types";

const metricIcons: LucideIcon[] = [FileText, CircleAlert, Clock3, CheckCircle2];

function formatCompactCount(total: number): string {
  if (total >= 1000) {
    return `${(total / 1000).toFixed(1)}K`;
  }
  return total.toLocaleString();
}

function QuickActionsPanel({ onNavigate }: { onNavigate: (view: ViewKey) => void }) {
  return (
    <section
      className="qs-panel flex flex-col justify-between rounded-xl p-5 sm:p-6 md:col-span-2 xl:col-span-3"
      aria-labelledby="quick-actions-title"
    >
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Zap className="size-4 text-brand-mint" aria-hidden="true" />
          <h2
            id="quick-actions-title"
            className="text-sm font-semibold text-foreground sm:text-[15px]"
          >
            Quick Actions
          </h2>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3 xl:grid-cols-1">
          <Button
            type="button"
            onClick={() => onNavigate("query")}
            className="qs-btn-primary h-10 justify-between rounded-lg px-3.5 text-sm font-semibold"
          >
            <span className="flex items-center gap-2">
              <Send className="size-4 shrink-0" aria-hidden="true" />
              <span>Submit New Query</span>
            </span>
            <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => onNavigate("tickets")}
            className="qs-btn-secondary h-10 justify-start gap-2 rounded-lg px-3.5 text-sm font-medium"
          >
            <ListChecks className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span>View All Tickets</span>
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => onNavigate("analytics")}
            className="qs-btn-secondary h-10 justify-start gap-2 rounded-lg px-3.5 text-sm font-medium"
          >
            <BarChart3 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span>Check Analytics</span>
          </Button>
        </div>
      </div>

      <p className="mt-5 border-t border-border pt-3.5 text-xs text-muted-foreground">
        Route incoming inquiries or inspect active category distribution.
      </p>
    </section>
  );
}

function DemoInsightCard({ onNavigate }: { onNavigate: (view: ViewKey) => void }) {
  return (
    <section
      className="qs-panel flex flex-col justify-between rounded-xl p-5 sm:p-6"
      aria-labelledby="demo-insight-title"
    >
      <div>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="size-4 text-brand-mint" aria-hidden="true" />
          <h2
            id="demo-insight-title"
            className="text-sm font-semibold text-foreground sm:text-[15px]"
          >
            Demo Insight
          </h2>
        </div>

        <div className="flex items-start justify-between gap-3">
          <p className="text-[15px] font-medium leading-snug text-foreground">
            Billing leads volume at <span className="text-[#e0aa5c]">28.4%</span> across this
            week&apos;s incoming queries.
          </p>
          <span className="qs-icon-tile qs-icon-emerald mt-0.5 size-9 shrink-0" aria-hidden="true">
            <TrendingUp className="size-4" />
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Followed by Technical Support (24.7%) and Account Management (20.1%).
        </p>
      </div>

      <div className="mt-6">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onNavigate("insights")}
          className="qs-btn-secondary h-9 rounded-lg px-3.5 text-xs font-medium"
        >
          <span>View Details</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

export function OverviewView({
  tickets,
  searchValue,
  onClearSearch,
  onNavigate,
  onOpenTicket,
}: {
  tickets: DemoTicket[];
  searchValue: string;
  onClearSearch: () => void;
  onNavigate: (view: ViewKey) => void;
  onOpenTicket: (ticket: DemoTicket) => void;
}) {
  const [timeRange, setTimeRange] = useState<TimeRangeKey>("7d");
  const categoryData = demoCategoryDistributions[timeRange];
  const categoryTotal = categoryData.reduce((sum, item) => sum + item.count, 0);

  const statusTotal = demoStatusDistribution.reduce((sum, item) => sum + item.count, 0);
  const resolvedCount = demoStatusDistribution.find((item) => item.name === "Resolved")?.count ?? 0;
  const resolvedPercent =
    statusTotal > 0 ? `${((resolvedCount / statusTotal) * 100).toFixed(1)}%` : "0.0%";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-brand-mint">
            Operations Overview
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-[26px]">
            Support Operations
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Query classification volume, active ticket backlog, and resolution throughput.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => onNavigate("tickets")}
          className="qs-btn-secondary h-9 w-fit rounded-lg px-3.5 text-xs font-medium"
        >
          <span>Open Queue</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {demoMetrics.map((metric, index) => (
          <MetricCard key={metric.id} metric={metric} icon={metricIcons[index] ?? FileText} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <ChartPanel
          title="Query Category Distribution"
          icon={BarChart3}
          iconTone="emerald"
          data={categoryData}
          centerValue={formatCompactCount(categoryTotal)}
          centerLabel="Total"
          className="md:col-span-2 xl:col-span-5"
          headerAction={
            <Select
              value={timeRange}
              onValueChange={(value) => setTimeRange(value as TimeRangeKey)}
            >
              <SelectTrigger
                aria-label="Select category distribution timeframe"
                className="qs-recessed h-8 w-[128px] rounded-lg px-3 text-xs"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          }
        />

        <ChartPanel
          title="Ticket Status Overview"
          icon={PieChartIcon}
          iconTone="teal"
          data={demoStatusDistribution}
          centerValue={resolvedPercent}
          centerLabel="Resolved"
          compact
          className="md:col-span-2 xl:col-span-4"
        />

        <QuickActionsPanel onNavigate={onNavigate} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,2.2fr)_minmax(280px,0.85fr)]">
        <section
          className="qs-panel min-w-0 rounded-xl p-5 sm:p-6"
          aria-labelledby="recent-tickets-title"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="qs-icon-tile qs-icon-emerald size-9">
                <Ticket className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="recent-tickets-title"
                  className="text-sm font-semibold text-foreground sm:text-[15px]"
                >
                  Recent Tickets
                </h2>
                <p className="text-xs text-muted-foreground">
                  {searchValue.trim()
                    ? `Filtered by "${searchValue.trim()}"`
                    : "Latest customer queries across support queues"}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="qs-btn-secondary h-8 shrink-0 rounded-lg px-3 text-xs"
              onClick={() => onNavigate("tickets")}
            >
              <span>View All</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Button>
          </div>

          <TicketTable
            tickets={tickets.slice(0, 4)}
            onOpen={onOpenTicket}
            emptyTitle="No matching tickets"
            emptyDescription="No tickets in the queue match your search query."
            emptyActionLabel={searchValue.trim() ? "Clear search" : undefined}
            onEmptyAction={searchValue.trim() ? onClearSearch : undefined}
          />
        </section>

        <DemoInsightCard onNavigate={onNavigate} />
      </div>
    </div>
  );
}
