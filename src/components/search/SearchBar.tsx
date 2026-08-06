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
 *
 * The hero variant additionally gets a slightly larger radius, a softer
 * resting shadow, and a subtle accent-tinted glow + lift on focus — all
 * built from the existing palette (no new colors). The compact variant's
 * classes are unchanged from before.
 */
export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ variant = "hero", autoFocus = false }, ref) => {
    const { query, setQuery, clearQuery } = useApp();
    const isHero = variant === "hero";

    return (
      <div
        className={cn(
          "group relative flex w-full items-center border border-border bg-white transition-all duration-200 ease-out",
          isHero
            ? "h-16 rounded-xl px-5 shadow-panel focus-within:-translate-y-px focus-within:border-accent focus-within:shadow-[0_0_0_5px_rgba(37,99,235,0.08),0_12px_28px_rgba(17,17,17,0.09)]"
            : "h-11 rounded-lg px-4 shadow-panel focus-within:border-accent focus-within:shadow-popover"
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-text-secondary transition-colors duration-200",
            isHero ? "h-5 w-5 group-focus-within:text-accent" : "h-4 w-4"
          )}
          strokeWidth={1.75}
        />
        <input
          ref={ref}
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isHero ? "What are you trying to remember?" : "Search your downloads..."}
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
      </div>
    );
  }
);
SearchBar.displayName = "SearchBar";
