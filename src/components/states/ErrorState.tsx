import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Niriq couldn't read your Downloads folder.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error/10">
        <AlertTriangle className="h-5 w-5 text-error" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 text-[15px] font-semibold text-text-primary">
        Something went wrong
      </h3>
      <p className="mt-1.5 max-w-xs text-[13px] text-text-secondary">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
