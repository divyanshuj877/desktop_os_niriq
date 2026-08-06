import { useApp } from "@/context/AppContext";
import { useFilteredFiles } from "@/hooks/useFilteredFiles";
import { ResultItem } from "@/components/search/ResultItem";
import { LoadingState } from "@/components/states/LoadingState";
import { ErrorState } from "@/components/states/ErrorState";
import { NoResultsState } from "@/components/states/NoResultsState";

export function SearchResults() {
  const { indexStatus, query, reindex } = useApp();
  const { grouped, resultCount } = useFilteredFiles();

  if (indexStatus === "indexing") {
    return <LoadingState />;
  }

  if (indexStatus === "error") {
    return <ErrorState onRetry={reindex} />;
  }

  if (resultCount === 0) {
    return <NoResultsState query={query || "your filters"} />;
  }

  return (
    <div className="flex flex-col gap-5">
      {grouped.map((group) => (
        <section key={group.bucket}>
          <h3 className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-wide text-text-secondary">
            {group.label}
          </h3>
          <div className="flex flex-col gap-0.5">
            {group.files.map((file) => (
              <ResultItem key={file.id} file={file} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
