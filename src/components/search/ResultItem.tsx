import { motion } from "framer-motion";
import type { DownloadedFile } from "@/types/file";
import { FileIcon } from "@/components/ui/FileIcon";
import { formatDate, formatFileSize, cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

interface ResultItemProps {
  file: DownloadedFile;
}

/**
 * Per UI_SPEC.md "SEARCH RESULTS": each row shows file icon, filename,
 * folder path, file type, modified date and file size. Hover = soft blue
 * background. Selected = blue outline. Click = preview, double-click = open.
 */
export function ResultItem({ file }: ResultItemProps) {
  const { selectedFileId, selectFile } = useApp();
  const isSelected = selectedFileId === file.id;

  return (
    <motion.button
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      onClick={() => selectFile(file.id)}
      onDoubleClick={() => handleOpen(file)}
      aria-selected={isSelected}
      className={cn(
        "flex w-full items-center gap-3 rounded-md border border-transparent px-3 py-2.5 text-left transition-colors duration-150",
        isSelected
          ? "border-accent bg-accent-hover"
          : "hover:bg-accent-hover"
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface-secondary">
        <FileIcon category={file.category} className="h-4.5 w-4.5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13.5px] font-medium text-text-primary">
          {file.name}
        </p>
        <p className="truncate text-[12px] text-text-secondary">{file.folderPath}</p>
      </div>

      <div className="hidden shrink-0 flex-col items-end gap-0.5 text-right sm:flex">
        <span className="text-[12px] text-text-secondary">{formatDate(file.modifiedAt)}</span>
        <span className="text-[11px] uppercase tracking-wide text-text-secondary">
          {file.extension} · {formatFileSize(file.sizeBytes)}
        </span>
      </div>
    </motion.button>
  );
}

function handleOpen(file: DownloadedFile) {
  // Frontend-only stub: Version One's real "Open file" action requires
  // the Tauri backend, which is intentionally out of scope for this build.
  console.info(`Open requested for: ${file.folderPath}\\${file.name}`);
}
