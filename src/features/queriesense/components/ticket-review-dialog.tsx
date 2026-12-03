import { useState } from "react";
import { Check, Loader2, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateDemoTicket } from "@/features/queriesense/api";
import { CategoryBadge, StatusBadge } from "@/features/queriesense/components/badges";
import { ErrorState, LoadingState } from "@/features/queriesense/components/feedback-states";
import {
  categories,
  ticketStatuses,
  type DemoTicket,
  type QueryCategory,
  type TicketStatus,
} from "@/features/queriesense/data";

export function TicketReviewDialog({
  ticket,
  onClose,
  onSave,
}: {
  ticket: DemoTicket | null;
  onClose: () => void;
  onSave: (ticketId: string, category: QueryCategory, status: TicketStatus) => void;
}) {
  const [category, setCategory] = useState<QueryCategory>(ticket?.category ?? "Billing");
  const [status, setStatus] = useState<TicketStatus>(ticket?.status ?? "Open");
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [simulateError, setSimulateError] = useState(false);

  function handleOpenChange(open: boolean) {
    if (!open && !isSaving) {
      setSavedMessage("");
      setErrorMessage("");
      onClose();
    }
  }

  async function handleSave(forceSuccess = false) {
    if (!ticket) return;
    setIsSaving(true);
    setSavedMessage("");
    setErrorMessage("");

    try {
      await updateDemoTicket({
        ticketId: ticket.id,
        category,
        status,
        simulateError: forceSuccess ? false : simulateError,
      });
      onSave(ticket.id, category, status);
      setSavedMessage("Ticket changes saved.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to update ticket. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  const isCategoryCorrected = Boolean(ticket && category !== ticket.predictedCategory);

  return (
    <Dialog open={Boolean(ticket)} onOpenChange={handleOpenChange}>
      <DialogContent className="qs-panel max-h-[90vh] overflow-y-auto rounded-xl p-6 text-card-foreground sm:max-w-xl">
        {ticket && (
          <>
            <DialogHeader>
              <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="rounded-md border border-border bg-forest-recessed px-2 py-0.5 text-foreground">
                  {ticket.id}
                </span>
                <span className="text-border">/</span>
                <span>{ticket.createdAt}</span>
              </div>
              <DialogTitle className="text-left text-lg font-semibold">
                {ticket.subject}
              </DialogTitle>
              <DialogDescription className="text-left text-xs text-muted-foreground">
                Review the full customer query, verify its predicted category, or update the ticket
                status.
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-lg border border-border bg-forest-recessed p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Full Customer Query
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{ticket.query}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-forest-recessed p-3.5">
                <span className="text-xs font-medium text-muted-foreground">
                  Original Predicted Category
                </span>
                <div className="mt-2 flex items-center gap-2">
                  <CategoryBadge category={ticket.predictedCategory} />
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Preserved separately from admin overrides.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-forest-recessed p-3.5">
                <span className="text-xs font-medium text-muted-foreground">
                  Current Active Status
                </span>
                <div className="mt-2">
                  <StatusBadge status={status} />
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {isCategoryCorrected
                    ? `Admin override applied (was ${ticket.predictedCategory}).`
                    : "Matches initial category assignment."}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <label
                  htmlFor="ticket-category"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Admin Category Assignment
                </label>
                <Select
                  value={category}
                  disabled={isSaving}
                  onValueChange={(value) => {
                    setCategory(value as QueryCategory);
                    setSavedMessage("");
                    setErrorMessage("");
                  }}
                >
                  <SelectTrigger id="ticket-category" className="qs-recessed h-9 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <label
                  htmlFor="ticket-status"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Ticket Status
                </label>
                <Select
                  value={status}
                  disabled={isSaving}
                  onValueChange={(value) => {
                    setStatus(value as TicketStatus);
                    setSavedMessage("");
                    setErrorMessage("");
                  }}
                >
                  <SelectTrigger id="ticket-status" className="qs-recessed h-9 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ticketStatuses.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {isSaving && <LoadingState label="Saving ticket changes..." />}

            {errorMessage && (
              <ErrorState
                title="Update failed"
                message={errorMessage}
                onRetry={() => void handleSave(true)}
                onDismiss={() => setErrorMessage("")}
              />
            )}

            {savedMessage && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-lg border border-brand-emerald/35 bg-brand-emerald/12 px-3.5 py-2.5 text-xs font-medium text-brand-mint"
              >
                <Check className="size-4 shrink-0" aria-hidden="true" />
                <span>{savedMessage}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-[11px] text-muted-foreground">
                <input
                  type="checkbox"
                  checked={simulateError}
                  onChange={(event) => setSimulateError(event.target.checked)}
                  className="size-3.5 rounded border-border accent-[#c98f3d]"
                />
                <ShieldAlert className="size-3.5 text-[#e0aa5c]" aria-hidden="true" />
                <span>Simulate save error</span>
              </label>

              <DialogFooter className="gap-2 sm:gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSaving}
                  className="qs-btn-secondary rounded-lg"
                  onClick={onClose}
                >
                  Close
                </Button>
                <Button
                  type="button"
                  disabled={isSaving}
                  className="qs-btn-primary rounded-lg font-semibold"
                  onClick={() => void handleSave(false)}
                >
                  {isSaving && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                  <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </Button>
              </DialogFooter>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
