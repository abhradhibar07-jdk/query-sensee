import { Inbox, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/features/queriesense/components/feedback-states";
import { SectionHeading } from "@/features/queriesense/components/section-heading";
import { TicketTable } from "@/features/queriesense/components/ticket-table";
import type { DemoTicket } from "@/features/queriesense/data";
import type { ViewKey } from "@/features/queriesense/types";

export function MyTicketsView({
  tickets,
  onOpenTicket,
  onNavigate,
}: {
  tickets: DemoTicket[];
  onOpenTicket: (ticket: DemoTicket) => void;
  onNavigate: (view: ViewKey) => void;
}) {
  const myTickets = tickets.filter((ticket) => ticket.isMyTicket);

  return (
    <div>
      <SectionHeading
        eyebrow="Submitted queries"
        title="My Tickets"
        description="Track customer queries you submitted along with their assigned category and live status."
      />

      <section className="qs-panel rounded-xl p-5 sm:p-6" aria-labelledby="my-tickets-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="qs-icon-tile qs-icon-emerald size-10">
              <Inbox className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h2 id="my-tickets-heading" className="text-sm font-semibold text-foreground">
                Tracked Tickets
              </h2>
              <p className="text-xs text-muted-foreground">
                {myTickets.length} {myTickets.length === 1 ? "ticket" : "tickets"}
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => onNavigate("query")}
            className="qs-btn-primary h-9 rounded-lg px-4 text-xs font-semibold"
          >
            <Send className="size-3.5" aria-hidden="true" />
            <span>Submit New Query</span>
          </Button>
        </div>

        {myTickets.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No tickets submitted yet"
            description="Submit a customer query to generate a ticket result and track it here."
            actionLabel="Submit a query"
            onAction={() => onNavigate("query")}
          />
        ) : (
          <TicketTable tickets={myTickets} dateColumnLabel="Created Date" onOpen={onOpenTicket} />
        )}
      </section>
    </div>
  );
}
