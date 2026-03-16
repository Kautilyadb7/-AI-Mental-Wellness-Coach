import { useJournal } from "@/hooks/use-journal";
import { JournalEditor } from "@/components/journal/JournalEditor";
import { JournalList } from "@/components/journal/JournalList";
import { Separator } from "@/components/ui/separator";

export default function Journal() {
  const { entries, addEntry, deleteEntry } = useJournal();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Journal</h1>
        <p className="text-sm text-muted-foreground">
          A private space to capture your thoughts and feelings
        </p>
      </div>

      <JournalEditor onSave={addEntry} />

      <Separator />

      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Past Entries ({entries.length})
        </h2>
        <JournalList entries={entries} onDelete={deleteEntry} />
      </div>
    </div>
  );
}
