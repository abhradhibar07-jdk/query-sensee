import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  ChevronRight,
  Loader2,
  MessageSquareText,
  Plus,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DEMO_PLACEHOLDER_CATEGORY, submitDemoQuery } from "@/features/queriesense/api";
import { CategoryBadge, StatusBadge } from "@/features/queriesense/components/badges";
import { ErrorState, LoadingState } from "@/features/queriesense/components/feedback-states";
import { SectionHeading } from "@/features/queriesense/components/section-heading";
import type { DemoTicket } from "@/features/queriesense/data";
import { validateQuerySubmission } from "@/features/queriesense/query-validation";
import type { ViewKey } from "@/features/queriesense/types";

export function QueryClassificationView({
  tickets,
  onTicketCreated,
  onOpenTicket,
  onNavigate,
}: {
  tickets: DemoTicket[];
  onTicketCreated: (ticket: DemoTicket) => void;
  onOpenTicket: (ticket: DemoTicket) => void;
  onNavigate: (view: ViewKey) => void;
}) {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({ subject: "", description: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [simulateError, setSimulateError] = useState(false);
  const [result, setResult] = useState<DemoTicket | null>(null);

  async function submitForm(forceSuccess = false) {
    const validation = validateQuerySubmission(subject, description);
    setErrors(validation);
    if (validation.subject || validation.description) return;

    setIsSubmitting(true);
    setSubmitError("");
    setResult(null);

    try {
      const createdTicket = await submitDemoQuery(
        {
          subject,
          description,
          simulateError: forceSuccess ? false : simulateError,
        },
        tickets.length + 1,
      );
      onTicketCreated(createdTicket);
      setResult(createdTicket);
      setSubject("");
      setDescription("");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to submit query. Please retry.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitForm(false);
  }

  return (
    <div>
      <SectionHeading
        eyebrow="New customer request"
        title="Query Classification"
        description="Submit a customer query to generate a support ticket and view its assigned category."
      />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(290px,0.75fr)]">
        <div className="space-y-5">
          <section
            className="qs-panel rounded-xl p-5 sm:p-6"
            aria-labelledby="submit-query-heading"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="qs-icon-tile qs-icon-emerald size-10">
                <MessageSquareText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="submit-query-heading" className="text-sm font-semibold text-foreground">
                  Customer Query Submission
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Both subject and description are required before submitting.
                </p>
              </div>
            </div>

            <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-2">
                <label htmlFor="query-subject" className="text-sm font-medium text-foreground">
                  Subject <span className="text-[#e68c81]">*</span>
                </label>
                <Input
                  id="query-subject"
                  value={subject}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    setErrors((current) => ({ ...current, subject: "" }));
                    setSubmitError("");
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "query-subject-error" : undefined}
                  placeholder="e.g. Payment not reflected"
                  className="qs-recessed h-10 rounded-lg"
                />
                {errors.subject && (
                  <p id="query-subject-error" className="text-xs text-destructive" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <label htmlFor="query-description" className="text-sm font-medium text-foreground">
                  Query Description <span className="text-[#e68c81]">*</span>
                </label>
                <Textarea
                  id="query-description"
                  value={description}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setErrors((current) => ({ ...current, description: "" }));
                    setSubmitError("");
                  }}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? "query-description-error" : undefined}
                  placeholder="Describe the customer's question or issue in detail..."
                  className="qs-recessed min-h-36 resize-y rounded-lg"
                />
                {errors.description && (
                  <p id="query-description-error" className="text-xs text-destructive" role="alert">
                    {errors.description}
                  </p>
                )}
              </div>

              {isSubmitting && (
                <LoadingState label="Creating ticket and classifying customer query..." />
              )}

              {submitError && (
                <ErrorState
                  title="Submission error"
                  message={submitError}
                  onRetry={() => void submitForm(true)}
                  onDismiss={() => setSubmitError("")}
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={simulateError}
                    onChange={(event) => setSimulateError(event.target.checked)}
                    className="size-3.5 rounded border-border accent-[#c98f3d]"
                  />
                  <ShieldAlert className="size-3.5 text-[#e0aa5c]" aria-hidden="true" />
                  <span>Simulate submission error</span>
                </label>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="qs-btn-primary h-10 rounded-lg px-5 font-semibold"
                >
                  {isSubmitting ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Plus className="size-4" aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? "Submitting..." : "Submit Query"}</span>
                </Button>
              </div>
            </form>
          </section>

          {result && (
            <section
              className="qs-panel rounded-xl border-brand-emerald/40 p-5 sm:p-6"
              role="status"
              aria-live="polite"
              aria-labelledby="ticket-result-title"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="qs-icon-tile qs-icon-emerald size-10 shrink-0">
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-brand-mint">
                      Submission Confirmed
                    </p>
                    <h3
                      id="ticket-result-title"
                      className="mt-1 text-base font-semibold text-foreground"
                    >
                      Ticket Result — {result.id}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{result.subject}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-4 rounded-lg border border-border bg-forest-recessed p-4 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] text-muted-foreground">Ticket ID</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                    {result.id}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Predicted Category</p>
                  <div className="mt-1.5">
                    <CategoryBadge category={result.predictedCategory} />
                  </div>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Current Status</p>
                  <div className="mt-1.5">
                    <StatusBadge status={result.status} />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onOpenTicket(result)}
                  className="qs-btn-secondary h-9 rounded-lg px-4 text-xs"
                >
                  Review Ticket Details
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onNavigate("my-tickets")}
                  className="qs-btn-primary h-9 rounded-lg px-4 text-xs font-semibold"
                >
                  <span>Go to My Tickets</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              </div>
            </section>
          )}
        </div>

        <div className="space-y-4">
          <section className="qs-panel rounded-xl p-5">
            <div className="mb-3 flex items-center gap-2">
              <BookOpenText className="size-4 text-brand-mint" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-foreground">Classification Routing</h2>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              New submissions are routed to one of the five predefined support queues and queued
              with an initial Open status for admin review.
            </p>
            <div className="mt-4 rounded-lg border border-border bg-forest-recessed p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Default Queue Fallback
              </p>
              <div className="mt-2">
                <CategoryBadge category={DEMO_PLACEHOLDER_CATEGORY} />
              </div>
            </div>
          </section>

          <section className="qs-panel rounded-xl p-5">
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-foreground">Recent Tickets</h2>
            </div>
            <div className="space-y-2">
              {tickets.slice(0, 4).map((ticket) => (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => onOpenTicket(ticket)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-forest-recessed px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-brand-mint/35 hover:bg-forest-elevated focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-foreground">
                      {ticket.subject}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground">
                      {ticket.id} · {ticket.status}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
