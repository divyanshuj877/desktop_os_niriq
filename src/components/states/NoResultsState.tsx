import { FolderIllustration } from "@/components/ui/FolderIllustration";

export function NoResultsState({ query }: { query: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
      <FolderIllustration />
      <h3 className="mt-5 text-[15px] font-semibold text-text-primary">
        Nothing matches "{query}"
      </h3>
      <p className="mt-1.5 max-w-xs text-[13px] text-text-secondary">
        Try a different filename, or clear the quick filters and timeline above.
      </p>
    </div>
  );
}
