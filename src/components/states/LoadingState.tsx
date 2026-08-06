export function LoadingState() {
  return (
    <div className="flex flex-col gap-1.5 px-1 py-1" role="status" aria-label="Loading results">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-md px-3 py-2.5">
          <div className="h-9 w-9 shrink-0 animate-pulse rounded-md bg-surface-secondary" />
          <div className="flex-1 space-y-1.5">
            <div
              className="h-3 animate-pulse rounded-sm bg-surface-secondary"
              style={{ width: `${55 + ((i * 7) % 30)}%` }}
            />
            <div className="h-2.5 w-1/3 animate-pulse rounded-sm bg-surface-secondary" />
          </div>
        </div>
      ))}
    </div>
  );
}
