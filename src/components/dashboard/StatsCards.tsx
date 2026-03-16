import { Card, CardContent } from "@/components/ui/card";
import { Flame, BookOpen, MessageCircle, TrendingUp } from "lucide-react";

interface StatsCardsProps {
  streak: number;
  journalCount: number;
  chatCount: number;
  averageMood: number;
}

const moodLabels: Record<number, string> = { 1: "😣", 2: "😞", 3: "😐", 4: "😊", 5: "😄" };

export function StatsCards({ streak, journalCount, chatCount, averageMood }: StatsCardsProps) {
  const stats = [
    { label: "Day Streak", value: streak, icon: Flame, color: "text-energy" },
    { label: "Journal Entries", value: journalCount, icon: BookOpen, color: "text-calm" },
    { label: "Chat Messages", value: chatCount, icon: MessageCircle, color: "text-serenity" },
    {
      label: "Avg Mood",
      value: averageMood > 0 ? moodLabels[Math.round(averageMood)] || averageMood.toFixed(1) : "—",
      icon: TrendingUp,
      color: "text-joy",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border/50">
          <CardContent className="p-4 flex flex-col items-center text-center gap-1">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-1`} />
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            <span className="text-xs text-muted-foreground">{stat.label}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
