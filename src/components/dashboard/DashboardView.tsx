import { Link } from "react-router-dom";
import { useMoodHistory } from "@/hooks/use-mood-history";
import { useJournal } from "@/hooks/use-journal";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { MoodSelector } from "@/components/mood/MoodSelector";
import { MoodHistory } from "@/components/mood/MoodHistory";
import { StatsCards } from "./StatsCards";
import { WellnessTip } from "./WellnessTip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Wind, BookOpen, Heart } from "lucide-react";
import type { ChatMessage } from "@/types";

export function DashboardView() {
  const { addMood, getAverageMood, getStreak } = useMoodHistory();
  const { entries: journalEntries } = useJournal();
  const [chatMessages] = useLocalStorage<ChatMessage[]>("wellness-chat-messages", []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">MindfulAI</h1>
          <p className="text-sm text-muted-foreground">Your personal wellness companion</p>
        </div>
      </div>

      {/* Quick mood check */}
      <Card className="border-primary/10">
        <CardContent className="p-5">
          <p className="text-sm font-medium text-center mb-3">How are you feeling right now?</p>
          <MoodSelector onSelect={(v) => addMood(v)} />
        </CardContent>
      </Card>

      {/* Stats */}
      <StatsCards
        streak={getStreak()}
        journalCount={journalEntries.length}
        chatCount={chatMessages.filter((m) => m.role === "user").length}
        averageMood={getAverageMood()}
      />

      {/* Affirmation & Tip */}
      <WellnessTip />

      {/* Mood chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Mood Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <MoodHistory />
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        <Link to="/chat">
          <Card className="card-interactive border-border/50 h-full">
            <CardContent className="p-4 flex flex-col items-center text-center gap-2">
              <MessageCircle className="w-6 h-6 text-primary" />
              <span className="text-xs font-medium">Start Chat</span>
            </CardContent>
          </Card>
        </Link>
        <Link to="/breathe">
          <Card className="card-interactive border-border/50 h-full">
            <CardContent className="p-4 flex flex-col items-center text-center gap-2">
              <Wind className="w-6 h-6 text-calm" />
              <span className="text-xs font-medium">Breathe</span>
            </CardContent>
          </Card>
        </Link>
        <Link to="/journal">
          <Card className="card-interactive border-border/50 h-full">
            <CardContent className="p-4 flex flex-col items-center text-center gap-2">
              <BookOpen className="w-6 h-6 text-serenity" />
              <span className="text-xs font-medium">Journal</span>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
