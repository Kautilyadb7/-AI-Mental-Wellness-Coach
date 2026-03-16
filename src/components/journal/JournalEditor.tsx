import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MoodSelector } from "@/components/mood/MoodSelector";
import { Card, CardContent } from "@/components/ui/card";
import { Save, Sparkles } from "lucide-react";

interface JournalEditorProps {
  onSave: (title: string, content: string, mood?: number) => void;
}

const prompts = [
  "What's on your mind right now?",
  "What are you grateful for today?",
  "What's one thing that brought you joy recently?",
  "What challenge are you facing, and what's one small step you can take?",
  "How do you want to feel by the end of today?",
];

export function JournalEditor({ onSave }: JournalEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<number | undefined>();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!content.trim()) return;
    onSave(title.trim() || "Untitled Entry", content.trim(), mood);
    setTitle("");
    setContent("");
    setMood(undefined);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const insertPrompt = () => {
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    setContent((prev) => (prev ? prev + "\n\n" + prompt : prompt));
  };

  return (
    <Card className="border-primary/10">
      <CardContent className="p-4 space-y-4">
        <Input
          placeholder="Give your entry a title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border-0 bg-transparent text-base font-medium placeholder:text-muted-foreground/60 focus-visible:ring-0 px-0"
        />

        <Textarea
          placeholder="Start writing... What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="border-0 bg-transparent resize-none placeholder:text-muted-foreground/60 focus-visible:ring-0 px-0"
        />

        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">How are you feeling?</p>
          <MoodSelector onSelect={(v) => setMood(v)} selected={mood} />
        </div>

        <div className="flex items-center justify-between pt-2">
          <Button variant="ghost" size="sm" onClick={insertPrompt} className="text-muted-foreground gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Prompt me
          </Button>
          <Button onClick={handleSave} disabled={!content.trim()} className="rounded-full gap-2">
            <Save className="w-4 h-4" />
            {saved ? "Saved!" : "Save Entry"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
