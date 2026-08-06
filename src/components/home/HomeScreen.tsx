import { motion, type Variants } from "framer-motion";
import { SearchBar } from "@/components/search/SearchBar";

/**
 * First-launch experience. ONLY the logo, app name, tagline, a centered
 * hero search bar, and one quiet hint line. No file list, sidebar,
 * preview, timeline or filters — those only appear once the user starts
 * typing. Every element reveals in a short, staggered sequence so the
 * screen feels composed rather than dumped on screen at once.
 */

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function HomeScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex w-full max-w-xl flex-col items-center"
      >
        <motion.div variants={item}>
          <NiriqWordmark />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-4 text-[14.5px] tracking-normal text-text-secondary"
        >
          Remember Less. Find More.
        </motion.p>

        <motion.div variants={item} className="mt-14 w-full">
          <SearchBar variant="hero" autoFocus />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-5 flex items-center gap-2 text-[12.5px] text-text-secondary"
        >
          <span>Start typing to search instantly</span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded-[5px] border border-border bg-surface-secondary px-1.5 py-0.5 font-medium tabular-nums text-text-secondary shadow-keycap">
              Ctrl
            </kbd>
            <span aria-hidden="true" className="text-border">
              +
            </span>
            <kbd className="rounded-[5px] border border-border bg-surface-secondary px-1.5 py-0.5 font-medium tabular-nums text-text-secondary shadow-keycap">
              K
            </kbd>
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function NiriqWordmark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_16px_rgba(37,99,235,0.22)]">
        <svg width="22" height="22" viewBox="0 0 12 12" fill="none">
          <path d="M2 10V2h1.4l5.2 6.4V2H10v8H8.6L3.4 3.6V10H2z" fill="white" />
        </svg>
      </div>
      <span className="text-[28px] font-semibold leading-none tracking-[-0.025em] text-text-primary">
        Niriq
      </span>
    </div>
  );
}
