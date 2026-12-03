import { useState } from "react";
import { Filter, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchField } from "@/features/queriesense/components/header";
import { SectionHeading } from "@/features/queriesense/components/section-heading";
import { TicketTable } from "@/features/queriesense/components/ticket-table";
import { categories, ticketStatuses, type DemoTicket } from "@/features/queriesense/data";

export function TicketsView({
  tickets,
  searchValue,
  onSearchChange,
  onOpenTicket,
}: {
  tickets: DemoTicket[];
  searchValue: string;
  onSearchChange: (value: string) => void;
  onOpenTicket: (ticket: DemoTicket) => void;
}) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const hasActiveFilters =
    searchValue.trim() !== "" || categoryFilter !== "all" || statusFilter !== "all";

  const filteredTickets = tickets.filter((ticket) => {
    const query = searchValue.trim().toLowerCase();
    const matchesSearch =
      !query || `${ticket.id} ${ticket.subject} ${ticket.query}`.toLowerCase().includes(query);
    const matchesCategory = categoryFilter === "all" || ticket.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  function resetFilters() {
    onSearchChange("");
    setCategoryFilter("all");
    setStatusFilter("all");
  }

  return (
    <div>
      <SectionHeading
        eyebrow="Support queue"
        title="Ticket Management"
        description="Search by ticket ID or subject, filter by category or status, and review or override classifications."
      />

      <section className="qs-panel rounded-xl p-5 sm:p-6" aria-labelledby="all-tickets-heading">
        <div className="mb-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 id="all-tickets-heading" className="text-sm font-semibold text-foreground">
              All Tickets
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Showing {filteredTickets.length} of {tickets.length}{" "}
              {tickets.length === 1 ? "ticket" : "tickets"}
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3 xl:flex xl:flex-wrap xl:items-center">
            <div className="sm:col-span-3 xl:w-64">
              <SearchField
                value={searchValue}
                onChange={onSearchChange}
                placeholder="Search by ID or subject"
                ariaLabel="Search tickets by ID or subject"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger
                aria-label="Filter by category"
                className="qs-recessed h-9 rounded-lg px-3 text-xs xl:w-48"
              >
                <div className="flex items-center gap-2 truncate">
                  <Filter className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <SelectValue placeholder="All categories" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger
                aria-label="Filter by status"
                className="qs-recessed h-9 rounded-lg px-3 text-xs xl:w-40"
              >
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                {ticketStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="qs-btn-secondary h-9 rounded-lg px-3 text-xs"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Reset</span>
              </Button>
            )}
          </div>
        </div>

        <TicketTable
          tickets={filteredTickets}
          dateColumnLabel="Created Date"
          onOpen={onOpenTicket}
          emptyTitle={
            tickets.length === 0 ? "No tickets in queue" : "No tickets match these filters"
          }
          emptyDescription={
            tickets.length === 0
              ? "Submit a new customer query to see records populate here."
              : "Try clearing one or more filters or adjusting your search keywords."
          }
          emptyActionLabel={hasActiveFilters ? "Reset filters" : undefined}
          onEmptyAction={hasActiveFilters ? resetFilters : undefined}
        />
      </section>
    </div>
  );
}
