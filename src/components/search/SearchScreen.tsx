import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { useFilteredFiles } from "@/hooks/useFilteredFiles";
import { SearchBar } from "@/components/search/SearchBar";
import { QuickFilters } from "@/components/search/QuickFilters";
import { Timeline } from "@/components/search/Timeline";
import { SearchResults } from "@/components/search/SearchResults";
import { PreviewPanel } from "@/components/preview/PreviewPanel";

/**
 * Per UI_SPEC.md "APPLICATION LAYOUT": two columns once results exist —
 * results at 40%, preview at 60% — with the preview panel collapsing
 * automatically when nothing is selected.
 */
export function SearchScreen() {
  const { selectedFile } = useApp();
  const { resultCount } = useFilteredFiles();

  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 border-b border-border bg-white px-6 py-4">
        <SearchBar variant="compact" />
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <QuickFilters />
          <Timeline />
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <div
          className="min-w-0 overflow-y-auto px-4 py-4"
          style={{ width: selectedFile ? "40%" : "100%" }}
        >
          <div className="mb-2 px-1 text-[12px] text-text-secondary">
            {resultCount} {resultCount === 1 ? "result" : "results"}
          </div>
          <SearchResults />
        </div>

        {selectedFile && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "60%", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="shrink-0 overflow-y-auto border-l border-border bg-white"
          >
            <PreviewPanel />
          </motion.aside>
        )}
      </div>
    </div>
  );
}
