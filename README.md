# Niriq — Frontend (Version One)

**Remember Less. Find More.**

This is the complete Version One frontend for Niriq, built strictly against
`AI_CONTEXT.md` (product constitution) and `UI_SPEC.md` (visual language).
No backend, indexing, or Tauri Rust code is implemented — this is a
frontend-only build running on realistic mock data, ready to run and click
through today, and ready to wire up to a real Tauri backend later.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:1420`).

To type-check without emitting files:

```bash
npm run lint
```

To produce a production build:

```bash
npm run build
```

## Tech stack (as locked)

- React 19 + TypeScript (strict mode)
- Vite 6
- Tauri v2 (frontend scaffolding only — no Rust backend in this build)
- Tailwind CSS, with every color/spacing token taken from `UI_SPEC.md`
- shadcn/ui-style primitives (Radix UI underneath: Dialog, Tooltip, Slot)
- Lucide React icons
- Framer Motion (subtle transitions only — 150–250ms, no bounce/overshoot)
- React Context for state (no external state library — app is small enough)

## How the app is structured

```
src/
  types/file.ts            Domain types (DownloadedFile, FileCategory, ...)
  data/mockFiles.ts         ~20 realistic mock downloaded files
  context/AppContext.tsx    Single source of truth: query, filters,
                             selection, settings, mocked index status
  hooks/useFilteredFiles.ts Derives filtered + timeline-grouped results
  lib/utils.ts               cn(), formatFileSize, formatDate, timeline bucketing

  components/
    ui/          Reusable primitives: Button, Input, Badge, Dialog,
                 Tooltip, FileIcon, FolderIllustration
    layout/      TopBar (logo, name, tagline, settings, window controls)
    home/        HomeScreen — the minimal first-launch experience
    search/      SearchBar, QuickFilters, Timeline, SearchResults,
                 ResultItem, SearchScreen (results + preview layout)
    preview/     PreviewPanel — file details + Open / Show in Folder / Copy Path
    settings/    SettingsDialog — Indexed Folder, Theme, Reindex, About
    states/      LoadingState, ErrorState, NoResultsState
```

## Behavior notes

- **Home → Search transition.** The app starts on the minimal Home Screen
  (logo, tagline, search bar, helper text, shortcut hint — nothing else).
  The moment the user types, selects a Quick Filter, or picks a Timeline
  bucket, the app transitions to the two-column Search Screen. This mirrors
  today's session brief exactly.
- **Preview panel collapse.** The results column is 100% wide until a file
  is selected, then animates to the spec's 40/60 split as the preview panel
  slides in. Deselecting (no file selected) collapses it back out.
- **Live filtering.** Search, category filter, and timeline filter all
  combine (AND) via `useFilteredFiles`. There is intentionally no search
  button — filtering is instant, per `UI_SPEC.md`.
- **Reindex.** Settings → Reindex simulates a ~1.1s indexing pass (loading
  skeleton state in the results list) before returning to "Indexed". This
  is a mock of the real behavior a Tauri backend will eventually drive.
- **Open / Show in Folder / Copy Path.** These are wired as real button
  handlers with stub implementations (console output), since the actual
  filesystem actions require the Tauri backend that is out of scope today.

## Explicitly out of scope (per AI_CONTEXT.md)

No AI search, semantic search, embeddings, OCR, vector DB, cloud sync, user
accounts, automatic organization, duplicate detection, browser extensions,
mobile apps, plugins, or themes. Dark mode is intentionally excluded from
Version One per `UI_SPEC.md`.
