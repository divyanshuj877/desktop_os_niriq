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
 * The hero variant additionally gets a slightly larger radius, a two-layer
 * "resting" shadow (tight contact + soft ambient) that settles into a thin
 * accent halo on focus, and a couple of small optical touches — icon
 * micro-scale on focus, a hair tighter letter-spacing, a clear button that
 * eases in rather than popping. All built from the existing palette and
 * the existing fade-in keyframe (no new colors, no new motion primitives).
 * The compact variant's classes are unchanged from before.
 */
export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ variant = "hero", autoFocus = false }, ref) => {
    const { query, setQuery, clearQuery } = useApp();
    const isHero = variant === "hero";

    return (
      <div
        className={cn(
          "group relative flex w-full items-center border bg-white",
          isHero
            ? "h-16 rounded-xl border-border/80 px-5 shadow-hero-rest transition-[box-shadow,border-color,transform] duration-[240ms] ease-premium focus-within:-translate-y-[1px] focus-within:border-accent/60 focus-within:shadow-hero-focus"
            : "h-11 rounded-lg border-border px-4 shadow-panel transition-all duration-200 ease-out focus-within:border-accent focus-within:shadow-popover"
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-text-secondary transition-[color,transform] duration-[240ms] ease-premium",
            isHero
              ? "h-[18px] w-[18px] group-focus-within:scale-110 group-focus-within:text-accent"
              : "h-4 w-4"
          )}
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
            "w-full bg-transparent text-text-primary placeholder:text-text-secondary/90 focus:outline-none",
            isHero ? "ml-3.5 text-[17px] tracking-[-0.01em]" : "ml-3 text-sm"
          )}
        />
        {query.length > 0 && (
          <button
            onClick={clearQuery}
            aria-label="Clear search"
            className="ml-2 flex h-6 w-6 shrink-0 animate-fade-in items-center justify-center rounded-full text-text-secondary transition-colors duration-150 hover:bg-surface-secondary hover:text-text-primary"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        )}
      </div>
    );
  }
);
SearchBar.displayName = "SearchBar";
