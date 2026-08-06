import { AnimatePresence, motion } from "framer-motion";
import { FolderOpen, Copy, ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { FileIcon } from "@/components/ui/FileIcon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FolderIllustration } from "@/components/ui/FolderIllustration";
import { formatDateTime, formatFileSize } from "@/lib/utils";

/**
 * Per UI_SPEC.md "PREVIEW PANEL": large file icon, filename, path, size,
 * created/modified dates, type, Open / Show in Folder / Copy Path actions,
 * and download source only when reliably known. Collapses automatically
 * when nothing is selected.
 */
export function PreviewPanel() {
  const { selectedFile } = useApp();

  return (
    <AnimatePresence mode="wait">
      {selectedFile ? (
        <motion.div
          key={selectedFile.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex h-full flex-col px-8 py-10"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-surface-secondary">
              <FileIcon category={selectedFile.category} className="h-9 w-9" />
            </div>
            <h2 className="mt-5 max-w-full truncate text-[16px] font-semibold text-text-primary">
              {selectedFile.name}
            </h2>
            <p className="mt-1 max-w-full truncate text-[12.5px] text-text-secondary">
              {selectedFile.folderPath}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            <Button variant="primary" size="sm" className="flex-1 max-w-[130px]">
              Open
            </Button>
            <Button variant="secondary" size="sm" className="gap-1.5">
              <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
              Show in Folder
            </Button>
            <Button variant="secondary" size="icon" aria-label="Copy path">
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Button>
          </div>

          <div className="mt-10 space-y-0.5">
            <DetailRow label="Size" value={formatFileSize(selectedFile.sizeBytes)} />
            <DetailRow label="Type" value={`.${selectedFile.extension}`} />
            <DetailRow label="Created" value={formatDateTime(selectedFile.createdAt)} />
            <DetailRow label="Modified" value={formatDateTime(selectedFile.modifiedAt)} />
            {selectedFile.source && (
              <DetailRow
                label="Download Source"
                value={
                  <span className="inline-flex items-center gap-1">
                    {selectedFile.source}
                    <ExternalLink className="h-3 w-3 text-text-secondary" strokeWidth={2} />
                  </span>
                }
              />
            )}
          </div>

          <div className="mt-auto flex justify-center pt-8">
            <Badge>{selectedFile.category}</Badge>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex h-full flex-col items-center justify-center px-8 text-center"
        >
          <FolderIllustration className="opacity-70" />
          <p className="mt-4 text-[13px] text-text-secondary">
            Select a file to see its details
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border/70 py-2.5 text-[13px] last:border-none">
      <span className="text-text-secondary">{label}</span>
      <span className="font-medium text-text-primary">{value}</span>
    </div>
  );
}
