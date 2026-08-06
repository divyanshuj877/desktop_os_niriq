import { AnimatePresence, motion } from "framer-motion";
import { AppProvider, useApp } from "@/context/AppContext";
import { TooltipProvider } from "@/components/ui/Tooltip";
import { TopBar } from "@/components/layout/TopBar";
import { HomeScreen } from "@/components/home/HomeScreen";
import { SearchScreen } from "@/components/search/SearchScreen";
import { SettingsDialog } from "@/components/settings/SettingsDialog";

function AppShell() {
  const { hasSearched } = useApp();

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-background">
      <TopBar />
      <main className="min-h-0 flex-1">
        <AnimatePresence mode="wait">
          {hasSearched ? (
            <motion.div
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              <SearchScreen />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              <HomeScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <SettingsDialog />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <TooltipProvider delayDuration={300}>
        <AppShell />
      </TooltipProvider>
    </AppProvider>
  );
}
