import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Lightbulb, Quote } from "lucide-react";
import { getDailyAffirmation, getRandomAffirmation, getDailyTip, getRandomTip } from "@/lib/affirmations";

export function WellnessTip() {
  const [affirmation, setAffirmation] = useState(getDailyAffirmation);
  const [tip, setTip] = useState(getDailyTip);

  return (
    <div className="space-y-3">
      {/* Affirmation */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/10">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Quote className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">Daily Affirmation</p>
                <p className="text-sm text-foreground leading-relaxed italic">{affirmation}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAffirmation(getRandomAffirmation())}
              className="h-7 w-7 text-muted-foreground flex-shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Wellness Tip */}
      <Card className="bg-gradient-to-br from-calm/5 to-calm/10 border-calm/10">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-4 h-4 text-calm mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">Wellness Tip</p>
                <p className="text-sm text-foreground leading-relaxed">{tip}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTip(getRandomTip())}
              className="h-7 w-7 text-muted-foreground flex-shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
