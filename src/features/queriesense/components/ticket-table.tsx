import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CategoryBadge, StatusBadge } from "@/features/queriesense/components/badges";
import { EmptyState } from "@/features/queriesense/components/feedback-states";
import type { DemoTicket } from "@/features/queriesense/data";
import { cn } from "@/lib/utils";

export function TicketTable({
  tickets,
  onOpen,
  dateColumnLabel = "Date",
  emptyTitle = "No tickets match these filters",
  emptyDescription = "Try a different search term or reset your active filters.",
  emptyActionLabel,
  onEmptyAction,
  className,
}: {
  tickets: DemoTicket[];
  onOpen: (ticket: DemoTicket) => void;
  dateColumnLabel?: string | undefined;
  emptyTitle?: string | undefined;
  emptyDescription?: string | undefined;
  emptyActionLabel?: string | undefined;
  onEmptyAction?: (() => void) | undefined;
  className?: string | undefined;
}) {
  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
        className={className}
      />
    );
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs font-medium text-muted-foreground">
            <th scope="col" className="px-3.5 py-3 font-medium">
              Ticket ID
            </th>
            <th scope="col" className="px-3.5 py-3 font-medium">
              Query Subject
            </th>
            <th scope="col" className="px-3.5 py-3 font-medium">
              Category
            </th>
            <th scope="col" className="px-3.5 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-3.5 py-3 font-medium">
              {dateColumnLabel}
            </th>
            <th scope="col" className="px-3.5 py-3 text-right font-medium">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/70">
          {tickets.map((ticket) => (
            <tr
              key={ticket.id}
              className="group transition-colors duration-150 hover:bg-forest-elevated/60"
            >
              <td className="whitespace-nowrap px-3.5 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                {ticket.id}
              </td>
              <td className="max-w-[260px] px-3.5 py-3.5 font-medium text-foreground">
                <span className="block truncate">{ticket.subject}</span>
              </td>
              <td className="px-3.5 py-3.5">
                <div className="flex items-center gap-1.5">
                  <CategoryBadge category={ticket.category} />
                  {ticket.category !== ticket.predictedCategory && (
                    <span
                      className="font-mono text-[10px] text-[#e0aa5c]"
                      title={`Originally classified as ${ticket.predictedCategory}`}
                    >
                      edited
                    </span>
                  )}
                </div>
              </td>
              <td className="px-3.5 py-3.5">
                <StatusBadge status={ticket.status} />
              </td>
              <td className="whitespace-nowrap px-3.5 py-3.5 text-xs text-muted-foreground">
                {ticket.createdAt}
              </td>
              <td className="px-3.5 py-3.5 text-right">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 rounded-lg text-muted-foreground hover:bg-forest-elevated hover:text-brand-mint"
                  aria-label={`View details for ${ticket.id}`}
                  title="View details"
                  onClick={() => onOpen(ticket)}
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
