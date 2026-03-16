import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";
import type { JournalEntry } from "@/types";

export function useJournal() {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>("wellness-journal-entries", []);

  const addEntry = useCallback((title: string, content: string, mood?: number) => {
    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      title,
      content,
      mood,
      timestamp: Date.now(),
    };
    setEntries((prev) => [entry, ...prev]);
    return entry;
  }, [setEntries]);

  const deleteEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, [setEntries]);

  return { entries, addEntry, deleteEntry };
}
