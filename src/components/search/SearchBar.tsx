import { forwardRef } from "react";
import { Search, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  /** "hero" = large centered home-screen bar. "compact" = docked results-screen bar. */
  variant?: "hero" | "compact";
  autoFocus?: boolean;
}

/**
 * Per UI_SPEC.md "SEARCH BAR": large, rounded corners, instant live
 * filtering, no search button. The hero variant is used on the empty
 * Home Screen; the compact variant docks to the top once results exist.
 */
export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ variant = "hero", autoFocus = false }, ref) => {
    const { query, setQuery, clearQuery } = useApp();
    const isHero = variant === "hero";

    return (
      <div
        className={cn(
          "relative flex w-full items-center rounded-lg border border-border bg-white shadow-panel transition-shadow duration-150 focus-within:border-accent focus-within:shadow-popover",
          isHero ? "h-14 px-5" : "h-11 px-4"
        )}
      >
        <Search
          className={cn("shrink-0 text-text-secondary", isHero ? "h-5 w-5" : "h-4 w-4")}
          strokeWidth={1.75}
        />
        <input
          ref={ref}
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your downloads..."
          aria-label="Search your downloads"
          className={cn(
            "w-full bg-transparent text-text-primary placeholder:text-text-secondary focus:outline-none",
            isHero ? "ml-3.5 text-[17px]" : "ml-3 text-sm"
          )}
        />
        {query.length > 0 && (
          <button
            onClick={clearQuery}
            aria-label="Clear search"
            className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors duration-150 hover:bg-surface-secondary hover:text-text-primary"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        )}
        {query.length === 0 && isHero && (
          <kbd className="ml-2 hidden shrink-0 items-center gap-0.5 rounded-sm border border-border bg-surface-secondary px-1.5 py-0.5 text-[11px] font-medium text-text-secondary sm:flex">
            Ctrl K
          </kbd>
        )}
      </div>
    );
  }
);
SearchBar.displayName = "SearchBar";
