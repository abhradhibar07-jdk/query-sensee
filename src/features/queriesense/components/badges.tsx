import { CheckCircle2, CircleAlert, Clock3, type LucideIcon } from "lucide-react";

import {
  categoryClassNames,
  statusClassNames,
  type QueryCategory,
  type TicketStatus,
} from "@/features/queriesense/data";
import { cn } from "@/lib/utils";

const statusIcons: Record<TicketStatus, LucideIcon> = {
  Open: CircleAlert,
  "In Progress": Clock3,
  Resolved: CheckCircle2,
};

export function CategoryBadge({
  category,
  className,
}: {
  category: QueryCategory;
  className?: string;
}) {
  return <span className={cn("qs-pill", categoryClassNames[category], className)}>{category}</span>;
}

export function StatusBadge({ status, className }: { status: TicketStatus; className?: string }) {
  const Icon = statusIcons[status];
  return (
    <span className={cn("qs-pill", statusClassNames[status], className)}>
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
