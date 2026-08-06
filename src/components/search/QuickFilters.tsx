import { QUICK_FILTERS } from "@/types/file";
import { useApp } from "@/context/AppContext";
import { FileIcon } from "@/components/ui/FileIcon";
import { cn } from "@/lib/utils";

/** Per UI_SPEC.md "HOME SCREEN": Documents, Images, Videos, Archives, Programs. */
export function QuickFilters() {
  const { activeCategory, toggleCategory } = useApp();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {QUICK_FILTERS.map((filter) => {
        const isActive = activeCategory === filter.value;
        return (
          <button
            key={filter.value}
            onClick={() => toggleCategory(filter.value)}
            aria-pressed={isActive}
            className={cn(
              "flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors duration-150",
              isActive
                ? "border-accent bg-accent-hover text-accent"
                : "border-border bg-white text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
            )}
          >
            <FileIcon category={filter.value} className="h-3.5 w-3.5" />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
