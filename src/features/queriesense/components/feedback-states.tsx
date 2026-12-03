import { AlertTriangle, Inbox, Loader2, RotateCcw, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: {
  icon?: LucideIcon | undefined;
  title: string;
  description: string;
  actionLabel?: string | undefined;
  onAction?: (() => void) | undefined;
  className?: string | undefined;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-forest-recessed/50 px-6 py-10 text-center",
        className,
      )}
    >
      <span className="qs-icon-tile qs-icon-emerald mb-3 size-10">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">{description}</p>
      {actionLabel && onAction && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onAction}
          className="qs-btn-secondary mt-4 rounded-lg"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function LoadingState({
  label = "Loading data...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border bg-forest-recessed px-4 py-3 text-sm text-muted-foreground",
        className,
      )}
    >
      <Loader2
        className="size-4 shrink-0 animate-spin text-brand-mint motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({
  title = "Unable to complete action",
  message,
  onRetry,
  onDismiss,
  className,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
        <div>
          <p className="font-medium text-foreground">{title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{message}</p>
        </div>
      </div>
      {(onRetry || onDismiss) && (
        <div className="flex shrink-0 items-center gap-2">
          {onRetry && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="qs-btn-secondary h-8 rounded-lg text-xs"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Retry
            </Button>
          )}
          {onDismiss && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              className="h-8 rounded-lg text-xs text-muted-foreground hover:text-foreground"
            >
              Dismiss
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
