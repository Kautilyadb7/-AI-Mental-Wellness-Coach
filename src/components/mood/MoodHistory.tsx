import { useMoodHistory } from "@/hooks/use-mood-history";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";

export function MoodHistory() {
  const { getRecentMoods } = useMoodHistory();
  const recentMoods = getRecentMoods(14);

  if (recentMoods.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        <p>No mood data yet. Start tracking your mood to see trends!</p>
      </div>
    );
  }

  const chartData = recentMoods.map((entry) => ({
    date: format(new Date(entry.timestamp), "MMM d"),
    mood: entry.value,
    emoji: entry.emoji,
  }));

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(163, 40%, 40%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(163, 40%, 40%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis domain={[1, 5]} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} ticks={[1, 2, 3, 4, 5]} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const data = payload[0].payload;
              return (
                <div className="bg-card border rounded-lg px-3 py-2 shadow-md text-sm">
                  <span className="mr-1">{data.emoji}</span>
                  <span className="text-muted-foreground">{data.date}</span>
                </div>
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="mood"
            stroke="hsl(163, 40%, 40%)"
            strokeWidth={2}
            fill="url(#moodGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
