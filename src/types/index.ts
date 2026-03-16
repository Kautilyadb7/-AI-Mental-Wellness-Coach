export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface MoodEntry {
  id: string;
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
  emoji: string;
  note?: string;
  timestamp: number;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  mood?: number;
  timestamp: number;
}

export type BreathingPhase = "inhale" | "hold" | "exhale" | "rest";

export interface BreathingPattern {
  name: string;
  inhale: number;
  hold: number;
  exhale: number;
  rest: number;
  cycles: number;
}
