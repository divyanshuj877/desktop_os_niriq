import { useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { getTimelineBucket } from "@/lib/utils";
import type { DownloadedFile } from "@/types/file";

export interface TimelineGroup {
  bucket: string;
  label: string;
  files: DownloadedFile[];
}

const BUCKET_ORDER = ["today", "yesterday", "lastWeek", "lastMonth", "older"];
const BUCKET_LABELS: Record<string, string> = {
  today: "Today",
  yesterday: "Yesterday",
  lastWeek: "Last Week",
  lastMonth: "Last Month",
  older: "Older",
};

/**
 * Filters the indexed file list by the live search query, the active
 * quick filter (file category) and the active timeline bucket, then
 * groups the results by timeline for display.
 */
export function useFilteredFiles() {
  const { files, query, activeCategory, activeTimeline } = useApp();

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return files.filter((file) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        file.name.toLowerCase().includes(normalizedQuery) ||
        file.folderPath.toLowerCase().includes(normalizedQuery) ||
        (file.source?.toLowerCase().includes(normalizedQuery) ?? false);

      const matchesCategory =
        activeCategory === null || file.category === activeCategory;

      const matchesTimeline =
        activeTimeline === null || getTimelineBucket(file.modifiedAt) === activeTimeline;

      return matchesQuery && matchesCategory && matchesTimeline;
    });
  }, [files, query, activeCategory, activeTimeline]);

  const grouped = useMemo<TimelineGroup[]>(() => {
    const buckets = new Map<string, DownloadedFile[]>();
    for (const file of filtered) {
      const bucket = getTimelineBucket(file.modifiedAt);
      const existing = buckets.get(bucket) ?? [];
      existing.push(file);
      buckets.set(bucket, existing);
    }

    return BUCKET_ORDER.filter((bucket) => buckets.has(bucket)).map((bucket) => ({
      bucket,
      label: BUCKET_LABELS[bucket] ?? bucket,
      files: (buckets.get(bucket) ?? []).sort(
        (a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime()
      ),
    }));
  }, [filtered]);

  return { results: filtered, grouped, resultCount: filtered.length };
}
