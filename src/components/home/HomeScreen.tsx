import { motion } from "framer-motion";
import { SearchBar } from "@/components/search/SearchBar";

/**
 * First-launch experience, scoped tightly per today's session brief:
 * ONLY the logo, app name, tagline, a centered search bar, small helper
 * text and a keyboard shortcut hint. No file list, sidebar, preview,
 * timeline or filters — those only appear once the user starts typing.
 */
export function HomeScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex w-full max-w-xl flex-col items-center"
      >
        <NiriqWordmark />

        <p className="mt-3 text-[15px] text-text-secondary">
          Remember Less. Find More.
        </p>

        <div className="mt-10 w-full">
          <SearchBar variant="hero" autoFocus />
        </div>

        <p className="mt-4 text-[13px] text-text-secondary">
          Start typing a filename to search instantly.
        </p>

        <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-text-secondary">
          <span>Press</span>
          <kbd className="rounded-sm border border-border bg-surface-secondary px-1.5 py-0.5 font-medium">
            Ctrl
          </kbd>
          <span>+</span>
          <kbd className="rounded-sm border border-border bg-surface-secondary px-1.5 py-0.5 font-medium">
            K
          </kbd>
          <span>to search from anywhere</span>
        </div>
      </motion.div>
    </div>
  );
}

function NiriqWordmark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent">
        <svg width="20" height="20" viewBox="0 0 12 12" fill="none">
          <path d="M2 10V2h1.4l5.2 6.4V2H10v8H8.6L3.4 3.6V10H2z" fill="white" />
        </svg>
      </div>
      <span className="text-[26px] font-semibold tracking-tight text-text-primary">
        Niriq
      </span>
    </div>
  );
}
