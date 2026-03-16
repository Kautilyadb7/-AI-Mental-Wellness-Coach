import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";
import type { MoodEntry } from "@/types";

const MOODS = [
  { value: 1 as const, label: "Awful", emoji: "😣" },
  { value: 2 as const, label: "Bad", emoji: "😞" },
  { value: 3 as const, label: "Okay", emoji: "😐" },
  { value: 4 as const, label: "Good", emoji: "😊" },
  { value: 5 as const, label: "Great", emoji: "😄" },
];

export function useMoodHistory() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>("wellness-mood-history", []);

  const addMood = useCallback((value: 1 | 2 | 3 | 4 | 5, note?: string) => {
    const mood = MOODS.find((m) => m.value === value)!;
    const entry: MoodEntry = {
      id: crypto.randomUUID(),
      value,
      label: mood.label,
      emoji: mood.emoji,
      note,
      timestamp: Date.now(),
    };
    setEntries((prev) => [...prev, entry]);
    return entry;
  }, [setEntries]);

  const getRecentMoods = useCallback((days: number = 14) => {
    const cutoff = Date.now() - days * 86400000;
    return entries.filter((e) => e.timestamp >= cutoff);
  }, [entries]);

  const getAverageMood = useCallback((days: number = 7) => {
    const recent = getRecentMoods(days);
    if (recent.length === 0) return 0;
    return recent.reduce((sum, e) => sum + e.value, 0) / recent.length;
  }, [getRecentMoods]);

  const getStreak = useCallback(() => {
    if (entries.length === 0) return 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let streak = 0;
    let checkDate = new Date(today);

    while (true) {
      const dayStart = checkDate.getTime();
      const dayEnd = dayStart + 86400000;
      const hasEntry = entries.some((e) => e.timestamp >= dayStart && e.timestamp < dayEnd);
      if (!hasEntry) break;
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return streak;
  }, [entries]);

  return { entries, addMood, getRecentMoods, getAverageMood, getStreak, MOODS };
}
