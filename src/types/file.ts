/**
 * Domain types for Version One.
 *
 * These model exactly what AI_CONTEXT.md scopes in: a locally indexed
 * downloaded file with filename, path, type, size and dates — plus an
 * optional download source. Nothing here implies tagging, folders,
 * embeddings, or any V1-excluded capability.
 */

export type FileCategory =
  | "document"
  | "image"
  | "video"
  | "archive"
  | "program"
  | "other";

export interface DownloadedFile {
  /** Stable identifier for the indexed row. */
  id: string;
  /** Filename including extension, e.g. "Resume.pdf". */
  name: string;
  /** Lowercase extension without the dot, e.g. "pdf". */
  extension: string;
  /** Broad category used for quick filters. */
  category: FileCategory;
  /** Folder the file lives in, e.g. "C:\\Users\\Divyanshu\\Downloads". */
  folderPath: string;
  /** File size in bytes. */
  sizeBytes: number;
  /** ISO 8601 timestamp of when the file was created. */
  createdAt: string;
  /** ISO 8601 timestamp of when the file was last modified/downloaded. */
  modifiedAt: string;
  /** Optional download source, e.g. "github.com". Only shown if reliably known. */
  source?: string;
}

/** Buckets used by the Timeline grouping in the results view. */
export type TimelineBucket = "today" | "yesterday" | "lastWeek" | "lastMonth" | "older";

export const QUICK_FILTERS: { label: string; value: FileCategory }[] = [
  { label: "Documents", value: "document" },
  { label: "Images", value: "image" },
  { label: "Videos", value: "video" },
  { label: "Archives", value: "archive" },
  { label: "Programs", value: "program" },
];
