import {
  ChartNoAxesCombined,
  FolderKanban,
  Home,
  Inbox,
  Lightbulb,
  MessageSquareText,
  Settings2,
  TicketCheck,
  type LucideIcon,
} from "lucide-react";

import type { NavigationItem } from "@/features/queriesense/types";

export const navigationItems: (NavigationItem & { icon: LucideIcon })[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "tickets", label: "Ticket Management", shortLabel: "Tickets", icon: TicketCheck },
  { id: "my-tickets", label: "My Tickets", icon: Inbox },
  { id: "query", label: "Query Classification", icon: MessageSquareText },
  { id: "categories", label: "Category Management", icon: FolderKanban },
  { id: "analytics", label: "Analytics & Reports", icon: ChartNoAxesCombined },
  { id: "insights", label: "AI Insights", icon: Lightbulb },
  { id: "settings", label: "Settings", icon: Settings2 },
];
