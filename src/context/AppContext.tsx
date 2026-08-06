import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MOCK_FILES } from "@/data/mockFiles";
import type { DownloadedFile, FileCategory } from "@/types/file";

/** Index lifecycle, mocked on the frontend — no real indexing happens here. */
type IndexStatus = "idle" | "indexing" | "ready" | "error";

interface AppState {
  // Search
  query: string;
  activeCategory: FileCategory | null;
  activeTimeline: string | null;
  hasSearched: boolean;

  // Data
  files: DownloadedFile[];
  indexStatus: IndexStatus;
  indexedFolder: string;

  // Selection
  selectedFileId: string | null;
  selectedFile: DownloadedFile | null;

  // Settings
  isSettingsOpen: boolean;
  theme: "light";
}

interface AppActions {
  setQuery: (query: string) => void;
  clearQuery: () => void;
  toggleCategory: (category: FileCategory) => void;
  toggleTimeline: (bucket: string) => void;
  selectFile: (id: string | null) => void;
  openSettings: () => void;
  closeSettings: () => void;
  reindex: () => void;
}

type AppContextValue = AppState & AppActions;

const AppContext = createContext<AppContextValue | null>(null);

const REINDEX_DURATION_MS = 1100;

export function AppProvider({ children }: { children: ReactNode }) {
  const [query, setQueryState] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FileCategory | null>(null);
  const [activeTimeline, setActiveTimeline] = useState<string | null>(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [indexStatus, setIndexStatus] = useState<IndexStatus>("ready");
  const [indexedFolder] = useState("C:\\Users\\Divyanshu\\Downloads");

  const setQuery = useCallback((next: string) => {
    setQueryState(next);
    if (next.trim().length > 0) {
      setHasSearched(true);
    }
  }, []);

  const clearQuery = useCallback(() => {
    setQueryState("");
  }, []);

  const toggleCategory = useCallback((category: FileCategory) => {
    setHasSearched(true);
    setActiveCategory((current) => (current === category ? null : category));
  }, []);

  const toggleTimeline = useCallback((bucket: string) => {
    setHasSearched(true);
    setActiveTimeline((current) => (current === bucket ? null : bucket));
  }, []);

  const selectFile = useCallback((id: string | null) => {
    setSelectedFileId(id);
  }, []);

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const reindex = useCallback(() => {
    setIndexStatus("indexing");
    window.setTimeout(() => {
      setIndexStatus("ready");
    }, REINDEX_DURATION_MS);
  }, []);

  const selectedFile = useMemo(
    () => MOCK_FILES.find((f) => f.id === selectedFileId) ?? null,
    [selectedFileId]
  );

  const value: AppContextValue = {
    query,
    activeCategory,
    activeTimeline,
    hasSearched,
    files: MOCK_FILES,
    indexStatus,
    indexedFolder,
    selectedFileId,
    selectedFile,
    isSettingsOpen,
    theme: "light",
    setQuery,
    clearQuery,
    toggleCategory,
    toggleTimeline,
    selectFile,
    openSettings,
    closeSettings,
    reindex,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
