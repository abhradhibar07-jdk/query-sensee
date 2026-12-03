import {
  Activity,
  BarChart3,
  Lightbulb,
  PieChart as PieChartIcon,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CategoryBadge } from "@/features/queriesense/components/badges";
import { ChartPanel } from "@/features/queriesense/components/chart-panel";
import { SectionHeading } from "@/features/queriesense/components/section-heading";
import {
  categoryDescriptions,
  demoCategoryDistribution,
  demoStatusDistribution,
  demoThroughputTrend,
  type QueryCategory,
} from "@/features/queriesense/data";

export function CategoryManagementView() {
  const total = demoCategoryDistribution.reduce((sum, item) => sum + item.count, 0);

  return (
    <div>
      <SectionHeading
        eyebrow="Classification taxonomy"
        title="Category Management"
        description="Customer support queries are organized into five predefined categories."
      />

      <section className="qs-panel rounded-xl p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Predefined Categories</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Distribution across {total.toLocaleString()} total queries
            </p>
          </div>
          <span className="qs-pill border-border bg-forest-recessed font-mono text-[10px] uppercase text-muted-foreground">
            5 active categories
          </span>
        </div>

        <div className="divide-y divide-border/70">
          {demoCategoryDistribution.map((item) => {
            const category = item.name as QueryCategory;
            const percentage = total > 0 ? ((item.count / total) * 100).toFixed(1) : "0.0";
            return (
              <div
                key={item.name}
                className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <CategoryBadge category={category} />
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {item.count.toLocaleString()} queries
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{categoryDescriptions[category]}</p>
                </div>

                <div className="flex items-center gap-3 sm:w-56">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-forest-recessed">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${percentage}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-xs font-medium text-foreground tabular-nums">
                    {percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function AnalyticsView() {
  const categoryTotal = demoCategoryDistribution.reduce((sum, item) => sum + item.count, 0);
  const statusTotal = demoStatusDistribution.reduce((sum, item) => sum + item.count, 0);
  const resolvedCount = demoStatusDistribution.find((item) => item.name === "Resolved")?.count ?? 0;
  const resolvedPercent =
    statusTotal > 0 ? `${((resolvedCount / statusTotal) * 100).toFixed(1)}%` : "0.0%";

  return (
    <div>
      <SectionHeading
        eyebrow="Reporting"
        title="Analytics & Reports"
        description="Category volume, daily throughput, and ticket resolution breakdowns across support queues."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <ChartPanel
          title="Query Category Distribution"
          icon={BarChart3}
          iconTone="emerald"
          data={demoCategoryDistribution}
          centerValue={categoryTotal.toLocaleString()}
          centerLabel="Total queries"
        />
        <ChartPanel
          title="Ticket Status Overview"
          icon={PieChartIcon}
          iconTone="teal"
          data={demoStatusDistribution}
          centerValue={resolvedPercent}
          centerLabel="Resolved"
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <section className="qs-panel rounded-xl p-5 sm:p-6" aria-label="Category Volume Bar Chart">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="size-4 text-brand-mint" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-foreground">Category Volume Breakdown</h2>
            </div>
            <span className="text-xs text-muted-foreground">Last 7 days</span>
          </div>
          <div className="qs-chart-tooltip h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={demoCategoryDistribution}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid stroke="#26342c" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#89978e"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: "#26342c" }}
                  tickFormatter={(value: string) => value.split(" ")[0] ?? value}
                />
                <YAxis stroke="#89978e" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={42}>
                  {demoCategoryDistribution.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section
          className="qs-panel rounded-xl p-5 sm:p-6"
          aria-label="Daily Query Resolution Line Chart"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-brand-mint" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-foreground">Weekly Query Throughput</h2>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-brand-teal" aria-hidden="true" />
                Incoming
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-brand-emerald" aria-hidden="true" />
                Resolved
              </span>
            </div>
          </div>
          <div className="qs-chart-tooltip h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={demoThroughputTrend}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid stroke="#26342c" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#89978e"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: "#26342c" }}
                />
                <YAxis stroke="#89978e" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="incoming"
                  name="Incoming"
                  stroke="var(--brand-teal)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "var(--brand-teal)" }}
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="var(--brand-emerald)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "var(--brand-emerald)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="qs-panel mt-4 rounded-xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Activity className="size-4 text-brand-mint" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-foreground">Category Totals</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {demoCategoryDistribution.map((item) => (
            <div key={item.name} className="qs-recessed rounded-lg p-3.5">
              <CategoryBadge category={item.name as QueryCategory} />
              <p className="mt-3 text-xl font-semibold text-foreground tabular-nums">
                {item.count.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">queries</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function InsightsView() {
  const billingCount = demoCategoryDistribution.find((item) => item.name === "Billing")?.count ?? 0;
  const total = demoCategoryDistribution.reduce((sum, item) => sum + item.count, 0);
  const percentage = total > 0 ? ((billingCount / total) * 100).toFixed(1) : "0.0";

  return (
    <div>
      <SectionHeading
        eyebrow="Category summary"
        title="AI Insights"
        description="Descriptive category volume highlights prepared for backend NLP reporting integration."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="qs-panel rounded-xl p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Lightbulb className="size-5 text-brand-mint" aria-hidden="true" />
            <h2 className="text-base font-semibold text-foreground">Demo Insight</h2>
          </div>
          <p className="text-xl font-medium leading-snug text-foreground">
            Billing represents {percentage}% of incoming customer queries.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            This summary reflects current queue counts only. Connect the backend reporting endpoint
            to enable automated trend detection across periods.
          </p>
        </section>

        <section className="qs-panel rounded-xl p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="size-5 text-brand-mint" aria-hidden="true" />
            <h2 className="text-base font-semibold text-foreground">NLP Service Status</h2>
          </div>
          <div className="qs-recessed flex items-center gap-3 rounded-lg p-4">
            <span className="size-2.5 shrink-0 rounded-full bg-[#c98f3d]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-foreground">Awaiting Flask API endpoint</p>
              <p className="mt-1 text-xs text-muted-foreground">
                UI flows and API adapter are ready to bind once backend endpoints are deployed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function SettingsView() {
  return (
    <div>
      <SectionHeading
        eyebrow="Workspace"
        title="Settings"
        description="Workspace identity and backend integration configuration."
      />

      <section className="qs-panel max-w-3xl rounded-xl p-5 sm:p-6">
        <div className="divide-y divide-border/70">
          <div className="flex flex-col gap-2 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Product Workspace</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Customer query operations dashboard
              </p>
            </div>
            <span className="text-sm font-medium text-foreground">QuerySense AI</span>
          </div>

          <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Flask API Endpoint</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Isolated in the API adapter module for backend integration
              </p>
            </div>
            <span className="qs-pill qs-status-progress">Pending connection</span>
          </div>

          <div className="flex flex-col gap-2 py-4 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Local Preview Dataset</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Structured placeholder records separated from presentation components
              </p>
            </div>
            <span className="qs-pill qs-status-resolved">Active</span>
          </div>
        </div>
      </section>
    </div>
  );
}
