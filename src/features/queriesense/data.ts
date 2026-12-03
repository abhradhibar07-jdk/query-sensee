export const categories = [
  "Billing",
  "Technical Support",
  "Account Management",
  "Product Information",
  "Service Related",
] as const;

export type QueryCategory = (typeof categories)[number];

export const ticketStatuses = ["Open", "In Progress", "Resolved"] as const;

export type TicketStatus = (typeof ticketStatuses)[number];

export type TimeRangeKey = "7d" | "30d";

export type DemoTicket = {
  id: string;
  subject: string;
  query: string;
  /** Original category assigned at submission time (distinct from admin overrides). */
  predictedCategory: QueryCategory;
  /** Current active category after optional admin review/correction. */
  category: QueryCategory;
  status: TicketStatus;
  createdAt: string;
  /** Marks tickets submitted or owned in the My Tickets queue. */
  isMyTicket?: boolean;
};

export type DistributionItem = {
  name: string;
  count: number;
  color: string;
};

export type DemoMetric = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  tone: "emerald" | "amber" | "coral" | "teal";
  sparklinePath: string;
};

export type DailyTrendPoint = {
  day: string;
  incoming: number;
  resolved: number;
};

// Local preview dataset separated from UI components for easy replacement by Flask API responses.
export const demoCategoryDistributions: Record<TimeRangeKey, DistributionItem[]> = {
  "7d": [
    { name: "Billing", count: 3544, color: "var(--category-billing)" },
    { name: "Technical Support", count: 3083, color: "var(--category-technical)" },
    { name: "Account Management", count: 2508, color: "var(--category-account)" },
    { name: "Product Information", count: 1947, color: "var(--category-product)" },
    { name: "Service Related", count: 1398, color: "var(--category-service)" },
  ],
  "30d": [
    { name: "Billing", count: 13920, color: "var(--category-billing)" },
    { name: "Technical Support", count: 12610, color: "var(--category-technical)" },
    { name: "Account Management", count: 9640, color: "var(--category-account)" },
    { name: "Product Information", count: 7590, color: "var(--category-product)" },
    { name: "Service Related", count: 5640, color: "var(--category-service)" },
  ],
};

export const demoCategoryDistribution: DistributionItem[] = demoCategoryDistributions["7d"];

export const demoStatusDistribution: DistributionItem[] = [
  { name: "Resolved", count: 11428, color: "var(--status-resolved)" },
  { name: "In Progress", count: 728, color: "var(--status-progress)" },
  { name: "Open", count: 324, color: "var(--status-open)" },
];

export const demoThroughputTrend: DailyTrendPoint[] = [
  { day: "Mon", incoming: 1640, resolved: 1490 },
  { day: "Tue", incoming: 1820, resolved: 1660 },
  { day: "Wed", incoming: 1910, resolved: 1745 },
  { day: "Thu", incoming: 1790, resolved: 1650 },
  { day: "Fri", incoming: 2040, resolved: 1885 },
  { day: "Sat", incoming: 1710, resolved: 1560 },
  { day: "Sun", incoming: 1570, resolved: 1438 },
];

export const demoMetrics: readonly DemoMetric[] = [
  {
    id: "total",
    label: "Total Queries",
    value: "12,480",
    change: "+12.4%",
    trend: "up",
    tone: "teal",
    // Upward incoming volume curve
    sparklinePath:
      "M2 33 C12 31 16 24 25 25 S36 31 44 21 53 14 61 19 70 25 78 15 86 8 92 11 96 8 98 5",
  },
  {
    id: "open",
    label: "Open Tickets",
    value: "324",
    change: "-6.4%",
    trend: "down",
    tone: "coral",
    // Backlog declining toward bottom-right
    sparklinePath: "M2 8 C12 10 18 15 26 14 S38 11 46 19 56 24 64 21 74 28 82 29 90 32 98 35",
  },
  {
    id: "progress",
    label: "In Progress",
    value: "728",
    change: "-3.2%",
    trend: "down",
    tone: "amber",
    // Mid-day spike settling downward as queue clears
    sparklinePath: "M2 18 C12 14 19 20 28 16 S40 9 49 14 59 23 68 21 78 26 87 28 93 29 98 31",
  },
  {
    id: "resolved",
    label: "Resolved",
    value: "11,428",
    change: "+16.2%",
    trend: "up",
    tone: "emerald",
    // Steady upward resolution throughput
    sparklinePath:
      "M2 35 C12 33 16 25 25 26 S35 28 43 19 52 13 60 17 69 22 77 13 85 6 92 9 96 6 98 3",
  },
];

export const initialDemoTickets: DemoTicket[] = [
  {
    id: "QS-001",
    subject: "Payment not reflected",
    query:
      "My card was charged yesterday for the monthly invoice, but the payment still is not showing in my billing statement.",
    predictedCategory: "Billing",
    category: "Billing",
    status: "Open",
    createdAt: "2 Dec, 10:45 AM",
    isMyTicket: true,
  },
  {
    id: "QS-002",
    subject: "Router not connecting",
    query:
      "The router has stopped connecting to the network after restarting it twice and resetting the WAN port.",
    predictedCategory: "Technical Support",
    category: "Technical Support",
    status: "In Progress",
    createdAt: "2 Dec, 09:32 AM",
    isMyTicket: true,
  },
  {
    id: "QS-003",
    subject: "Update account details",
    query:
      "I need help updating the primary administrator email address and billing phone number associated with my account.",
    predictedCategory: "Account Management",
    category: "Account Management",
    status: "Resolved",
    createdAt: "1 Dec, 08:20 PM",
  },
  {
    id: "QS-004",
    subject: "Product features",
    query:
      "Could you share more details about which export formats and team seat limits are included in my current plan?",
    predictedCategory: "Product Information",
    category: "Product Information",
    status: "Resolved",
    createdAt: "1 Dec, 05:17 PM",
  },
  {
    id: "QS-005",
    subject: "Scheduled service window inquiry",
    query:
      "We saw a maintenance notice for our region and want to confirm whether live phone support remains available during the window.",
    predictedCategory: "Service Related",
    category: "Service Related",
    status: "Open",
    createdAt: "1 Dec, 02:40 PM",
  },
  {
    id: "QS-006",
    subject: "Duplicate invoice receipt",
    query:
      "Two separate PDF receipts were emailed for the November cycle; please confirm only one charge was posted.",
    predictedCategory: "Billing",
    category: "Billing",
    status: "In Progress",
    createdAt: "1 Dec, 11:15 AM",
  },
  {
    id: "QS-007",
    subject: "Two-factor recovery code help",
    query:
      "A team member replaced their phone and needs guidance on regaining access using backup recovery codes.",
    predictedCategory: "Technical Support",
    category: "Account Management",
    status: "Resolved",
    createdAt: "30 Nov, 04:05 PM",
  },
  {
    id: "QS-008",
    subject: "Onboarding service walkthrough",
    query:
      "Our support leads would like to book the standard onboarding walkthrough included with our service tier.",
    predictedCategory: "Service Related",
    category: "Service Related",
    status: "Resolved",
    createdAt: "30 Nov, 10:12 AM",
  },
];

export const categoryDescriptions: Record<QueryCategory, string> = {
  Billing: "Invoices, payment confirmations, refunds, and subscription charges.",
  "Technical Support": "Connectivity issues, device errors, and troubleshooting requests.",
  "Account Management": "Profile updates, access permissions, and account credentials.",
  "Product Information": "Feature availability, plan comparisons, and specification questions.",
  "Service Related": "Service availability, onboarding sessions, and maintenance schedules.",
};

export const categoryClassNames: Record<QueryCategory, string> = {
  Billing: "qs-category-billing",
  "Technical Support": "qs-category-technical",
  "Account Management": "qs-category-account",
  "Product Information": "qs-category-product",
  "Service Related": "qs-category-service",
};

export const statusClassNames: Record<TicketStatus, string> = {
  Open: "qs-status-open",
  "In Progress": "qs-status-progress",
  Resolved: "qs-status-resolved",
};
