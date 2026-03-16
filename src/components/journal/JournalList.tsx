import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import type { JournalEntry } from "@/types";

const moodEmojis: Record<number, string> = { 1: "😣", 2: "😞", 3: "😐", 4: "😊", 5: "😄" };

interface JournalListProps {
  entries: JournalEntry[];
  onDelete: (id: string) => void;
}

export function JournalList({ entries, onDelete }: JournalListProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        <p>No journal entries yet. Start writing to capture your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <Card key={entry.id} className="card-interactive border-border/50">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {entry.mood && <span className="text-sm">{moodEmojis[entry.mood]}</span>}
                  <h4 className="font-medium text-sm truncate">{entry.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{entry.content}</p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  {format(new Date(entry.timestamp), "MMM d, yyyy · h:mm a")}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(entry.id)}
                className="text-muted-foreground hover:text-destructive flex-shrink-0 h-8 w-8"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
