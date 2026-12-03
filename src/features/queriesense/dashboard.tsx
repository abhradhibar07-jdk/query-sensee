import { useState } from "react";

import { GlobalHeader } from "@/features/queriesense/components/header";
import { DesktopSidebar } from "@/features/queriesense/components/sidebar";
import { TicketReviewDialog } from "@/features/queriesense/components/ticket-review-dialog";
import {
  initialDemoTickets,
  type DemoTicket,
  type QueryCategory,
  type TicketStatus,
} from "@/features/queriesense/data";
import type { ViewKey } from "@/features/queriesense/types";
import { MyTicketsView } from "@/features/queriesense/views/my-tickets-view";
import { OverviewView } from "@/features/queriesense/views/overview-view";
import { QueryClassificationView } from "@/features/queriesense/views/query-classification-view";
import {
  AnalyticsView,
  CategoryManagementView,
  InsightsView,
  SettingsView,
} from "@/features/queriesense/views/secondary-views";
import { TicketsView } from "@/features/queriesense/views/tickets-view";

export function QuerySenseDashboard() {
  const [activeView, setActiveView] = useState<ViewKey>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [tickets, setTickets] = useState<DemoTicket[]>(initialDemoTickets);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const selectedTicket = tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;

  const searchedTickets = tickets.filter((ticket) => {
    const query = searchValue.trim().toLowerCase();
    return !query || `${ticket.id} ${ticket.subject} ${ticket.query}`.toLowerCase().includes(query);
  });

  function openTicket(ticket: DemoTicket) {
    setSelectedTicketId(ticket.id);
  }

  function handleTicketCreated(newTicket: DemoTicket) {
    setTickets((current) => [newTicket, ...current]);
  }

  function handleSaveTicket(ticketId: string, category: QueryCategory, status: TicketStatus) {
    setTickets((current) =>
      current.map((ticket) => (ticket.id === ticketId ? { ...ticket, category, status } : ticket)),
    );
  }

  function renderActiveView() {
    switch (activeView) {
      case "tickets":
        return (
          <TicketsView
            tickets={tickets}
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            onOpenTicket={openTicket}
          />
        );
      case "my-tickets":
        return (
          <MyTicketsView tickets={tickets} onOpenTicket={openTicket} onNavigate={setActiveView} />
        );
      case "query":
        return (
          <QueryClassificationView
            tickets={tickets}
            onTicketCreated={handleTicketCreated}
            onOpenTicket={openTicket}
            onNavigate={setActiveView}
          />
        );
      case "categories":
        return <CategoryManagementView />;
      case "analytics":
        return <AnalyticsView />;
      case "insights":
        return <InsightsView />;
      case "settings":
        return <SettingsView />;
      case "overview":
      default:
        return (
          <OverviewView
            tickets={searchedTickets}
            searchValue={searchValue}
            onClearSearch={() => setSearchValue("")}
            onNavigate={setActiveView}
            onOpenTicket={openTicket}
          />
        );
    }
  }

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <div className="qs-ambient-backdrop" aria-hidden="true" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1760px]">
        <DesktopSidebar
          activeView={activeView}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onNavigate={setActiveView}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <GlobalHeader
            activeView={activeView}
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            onNavigate={setActiveView}
          />

          <main
            id="main-content"
            className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col justify-between gap-8 px-5 py-7 md:px-8"
          >
            <div>{renderActiveView()}</div>

            <footer className="border-t border-border pt-4 text-[11px] text-muted-foreground">
              QuerySense AI · v1.0 · Preview environment with local placeholder data (connect Flask
              API in Settings)
            </footer>
          </main>
        </div>
      </div>

      <TicketReviewDialog
        key={selectedTicket?.id ?? "closed"}
        ticket={selectedTicket}
        onClose={() => setSelectedTicketId(null)}
        onSave={handleSaveTicket}
      />
    </div>
  );
}
