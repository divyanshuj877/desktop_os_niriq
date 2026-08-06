import { Settings, Minus, Square, X, Search } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/Tooltip";
import { cn } from "@/lib/utils";

/**
 * Per UI_SPEC.md "TOP BAR":
 * Left = logo, name, tagline. Center = whitespace, deliberately empty.
 * Right = settings, minimize, maximize, close. No other buttons.
 *
 * Minimize/maximize/close are presentational in this frontend-only build —
 * they are wired for a future Tauri window API, not implemented here.
 */
export function TopBar() {
  const { openSettings, indexStatus, hasSearched } = useApp();

  return (
    <header
      data-tauri-drag-region
      className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-6"
    >
      <div className="flex items-center gap-2.5">
        <NiriqMark />
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold text-text-primary">Niriq</span>
          <span className="text-[11px] text-text-secondary">
            Remember Less. Find More.
          </span>
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-1">
        <IndexStatusPill status={indexStatus} visible={hasSearched} />

        <TooltipProviderless label="Settings">
          <button
            onClick={openSettings}
            aria-label="Open settings"
            className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors duration-150 hover:bg-surface-secondary hover:text-text-primary"
          >
            <Settings className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </TooltipProviderless>

        <div className="mx-2 h-4 w-px bg-border" />

        <WindowControlButton label="Minimize" icon={Minus} />
        <WindowControlButton label="Maximize" icon={Square} iconClassName="h-3 w-3" />
        <WindowControlButton label="Close" icon={X} hoverClassName="hover:bg-error hover:text-white" />
      </div>
    </header>
  );
}

function IndexStatusPill({ status, visible }: { status: string; visible: boolean }) {
  if (!visible) return null;
  const label =
    status === "indexing" ? "Reindexing…" : status === "error" ? "Index error" : "Indexed";
  return (
    <div className="mr-2 hidden items-center gap-1.5 rounded-sm px-2 py-1 text-[11px] text-text-secondary sm:flex">
      <Search className="h-3 w-3" strokeWidth={2} />
      {label}
    </div>
  );
}

function WindowControlButton({
  label,
  icon: Icon,
  iconClassName,
  hoverClassName,
}: {
  label: string;
  icon: typeof Minus;
  iconClassName?: string;
  hoverClassName?: string;
}) {
  return (
    <button
      aria-label={label}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors duration-150 hover:bg-surface-secondary hover:text-text-primary",
        hoverClassName
      )}
    >
      <Icon className={cn("h-3.5 w-3.5", iconClassName)} strokeWidth={1.75} />
    </button>
  );
}

function NiriqMark() {
  return (
    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M2 10V2h1.4l5.2 6.4V2H10v8H8.6L3.4 3.6V10H2z"
          fill="white"
        />
      </svg>
    </div>
  );
}

/** Lightweight wrapper so callers don't need to think about the Radix Tooltip API. */
function TooltipProviderless({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
