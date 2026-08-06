import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

const BUCKETS = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Last Week", value: "lastWeek" },
  { label: "Last Month", value: "lastMonth" },
];

/** Per UI_SPEC.md "HOME SCREEN": Today, Yesterday, Last Week, Last Month. */
export function Timeline() {
  const { activeTimeline, toggleTimeline } = useApp();

  return (
    <div className="flex items-center gap-1 rounded-md border border-border bg-white p-0.5">
      {BUCKETS.map((bucket) => {
        const isActive = activeTimeline === bucket.value;
        return (
          <button
            key={bucket.value}
            onClick={() => toggleTimeline(bucket.value)}
            aria-pressed={isActive}
            className={cn(
              "rounded-sm px-2.5 py-1 text-[12.5px] font-medium transition-colors duration-150",
              isActive
                ? "bg-accent text-white"
                : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
            )}
          >
            {bucket.label}
          </button>
        );
      })}
    </div>
  );
}
