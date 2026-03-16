import { useState } from "react";
import { cn } from "@/lib/utils";

interface MoodSelectorProps {
  onSelect: (value: 1 | 2 | 3 | 4 | 5) => void;
  selected?: number;
}

const moods = [
  { value: 1 as const, emoji: "😣", label: "Awful" },
  { value: 2 as const, emoji: "😞", label: "Bad" },
  { value: 3 as const, emoji: "😐", label: "Okay" },
  { value: 4 as const, emoji: "😊", label: "Good" },
  { value: 5 as const, emoji: "😄", label: "Great" },
];

export function MoodSelector({ onSelect, selected }: MoodSelectorProps) {
  const [animating, setAnimating] = useState<number | null>(null);

  const handleSelect = (value: 1 | 2 | 3 | 4 | 5) => {
    setAnimating(value);
    onSelect(value);
    setTimeout(() => setAnimating(null), 300);
  };

  return (
    <div className="flex items-center justify-center gap-3">
      {moods.map((mood) => (
        <button
          key={mood.value}
          onClick={() => handleSelect(mood.value)}
          className={cn(
            "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
            selected === mood.value
              ? "bg-primary/10 ring-2 ring-primary/30 scale-110"
              : "hover:bg-muted hover:scale-105",
            animating === mood.value && "animate-wiggle"
          )}
        >
          <span className="text-2xl">{mood.emoji}</span>
          <span className="text-[10px] font-medium text-muted-foreground">{mood.label}</span>
        </button>
      ))}
    </div>
  );
}
