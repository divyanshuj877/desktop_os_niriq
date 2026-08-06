import { FolderOpen, RefreshCw, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const APP_VERSION = "0.1.0";

export function SettingsDialog() {
  const { isSettingsOpen, closeSettings, indexedFolder, indexStatus, reindex } = useApp();

  return (
    <Dialog open={isSettingsOpen} onOpenChange={(open) => !open && closeSettings()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Niriq keeps things simple — there isn't much to configure.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <SettingsRow
            label="Indexed Folder"
            description="The folder Niriq watches and searches."
          >
            <button className="flex items-center gap-2 rounded-md border border-border bg-white px-3 py-1.5 text-[13px] text-text-primary transition-colors duration-150 hover:bg-surface-secondary">
              <FolderOpen className="h-3.5 w-3.5 text-text-secondary" strokeWidth={1.75} />
              <span className="max-w-[220px] truncate">{indexedFolder}</span>
            </button>
          </SettingsRow>

          <SettingsRow label="Theme" description="Light mode only in Version One.">
            <div className="flex items-center gap-1.5 rounded-md border border-accent bg-accent-hover px-3 py-1.5 text-[13px] font-medium text-accent">
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
              Light
            </div>
          </SettingsRow>

          <SettingsRow
            label="Reindex"
            description="Rescan your Downloads folder for new or changed files."
          >
            <Button
              variant="secondary"
              size="sm"
              onClick={reindex}
              disabled={indexStatus === "indexing"}
              className="gap-1.5"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", indexStatus === "indexing" && "animate-spin")}
                strokeWidth={1.75}
              />
              {indexStatus === "indexing" ? "Reindexing…" : "Reindex now"}
            </Button>
          </SettingsRow>

          <div className="border-t border-border pt-5">
            <SettingsRow label="About" description={`Niriq ${APP_VERSION}`}>
              <div className="flex items-center gap-3 text-[12.5px] text-text-secondary">
                <a href="#" className="hover:text-accent">
                  Website
                </a>
                <span className="text-border">·</span>
                <a href="#" className="hover:text-accent">
                  GitHub
                </a>
              </div>
            </SettingsRow>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function SettingsRow({
  label,
  description,
  children,
}: {
  label: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-[13.5px] font-medium text-text-primary">{label}</p>
        <p className="text-[12px] text-text-secondary">{description}</p>
      </div>
      {children}
    </div>
  );
}
