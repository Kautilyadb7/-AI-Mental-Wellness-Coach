import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BreathingPhase, BreathingPattern } from "@/types";

const patterns: BreathingPattern[] = [
  { name: "4-7-8 Relaxation", inhale: 4, hold: 7, exhale: 8, rest: 0, cycles: 4 },
  { name: "Box Breathing", inhale: 4, hold: 4, exhale: 4, rest: 4, cycles: 4 },
  { name: "Simple Calm", inhale: 4, hold: 0, exhale: 6, rest: 0, cycles: 6 },
  { name: "Energizing", inhale: 6, hold: 0, exhale: 2, rest: 0, cycles: 8 },
];

const phaseLabels: Record<BreathingPhase, string> = {
  inhale: "Breathe In",
  hold: "Hold",
  exhale: "Breathe Out",
  rest: "Rest",
};

const phaseColors: Record<BreathingPhase, string> = {
  inhale: "from-primary/20 to-calm/20",
  hold: "from-serenity/20 to-primary/20",
  exhale: "from-calm/20 to-primary/10",
  rest: "from-primary/5 to-primary/10",
};

export function BreathingExercise() {
  const [selectedPattern, setSelectedPattern] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<BreathingPhase>("inhale");
  const [timeLeft, setTimeLeft] = useState(0);
  const [cycle, setCycle] = useState(1);
  const [totalPhaseTime, setTotalPhaseTime] = useState(0);

  const pattern = patterns[selectedPattern];

  const getPhaseTime = useCallback((p: BreathingPhase) => {
    switch (p) {
      case "inhale": return pattern.inhale;
      case "hold": return pattern.hold;
      case "exhale": return pattern.exhale;
      case "rest": return pattern.rest;
    }
  }, [pattern]);

  const getNextPhase = useCallback((current: BreathingPhase): { phase: BreathingPhase; newCycle: boolean } => {
    const sequence: BreathingPhase[] = ["inhale", "hold", "exhale", "rest"];
    const idx = sequence.indexOf(current);
    for (let i = 1; i <= 4; i++) {
      const nextIdx = (idx + i) % 4;
      const next = sequence[nextIdx];
      if (getPhaseTime(next) > 0) {
        return { phase: next, newCycle: nextIdx <= idx };
      }
    }
    return { phase: "inhale", newCycle: true };
  }, [getPhaseTime]);

  const startExercise = () => {
    setIsRunning(true);
    setPhase("inhale");
    setCycle(1);
    const time = getPhaseTime("inhale");
    setTimeLeft(time);
    setTotalPhaseTime(time);
  };

  const reset = () => {
    setIsRunning(false);
    setPhase("inhale");
    setCycle(1);
    setTimeLeft(0);
    setTotalPhaseTime(0);
  };

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const { phase: nextPhase, newCycle } = getNextPhase(phase);
          if (newCycle) {
            if (cycle >= pattern.cycles) {
              setIsRunning(false);
              return 0;
            }
            setCycle((c) => c + 1);
          }
          setPhase(nextPhase);
          const nextTime = getPhaseTime(nextPhase);
          setTotalPhaseTime(nextTime);
          return nextTime;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, timeLeft, phase, cycle, pattern.cycles, getNextPhase, getPhaseTime]);

  const progress = totalPhaseTime > 0 ? (totalPhaseTime - timeLeft) / totalPhaseTime : 0;
  const circleScale = phase === "inhale" ? 1 + progress * 0.5 : phase === "exhale" ? 1.5 - progress * 0.5 : phase === "hold" ? 1.5 : 1;

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Pattern selector */}
      <div className="flex flex-wrap justify-center gap-2">
        {patterns.map((p, i) => (
          <button
            key={p.name}
            onClick={() => { setSelectedPattern(i); reset(); }}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
              i === selectedPattern
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/30"
            )}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Breathing circle */}
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Background glow */}
        <div
          className={cn(
            "absolute inset-0 rounded-full bg-gradient-to-br opacity-50 transition-all duration-1000",
            phaseColors[phase]
          )}
          style={{ transform: `scale(${circleScale * 1.2})`, transition: "transform 1s ease-in-out" }}
        />
        {/* Main circle */}
        <div
          className="relative w-40 h-40 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/20 flex flex-col items-center justify-center transition-transform duration-1000 ease-in-out"
          style={{ transform: `scale(${circleScale})` }}
        >
          <span className="text-lg font-semibold text-foreground">
            {isRunning ? phaseLabels[phase] : "Ready"}
          </span>
          {isRunning && (
            <span className="text-3xl font-bold text-primary mt-1">{timeLeft}</span>
          )}
        </div>

        {/* SVG progress ring */}
        {isRunning && (
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="hsl(163, 40%, 40%)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={753.98}
              strokeDashoffset={753.98 * (1 - progress)}
              className="transition-all duration-1000 ease-linear"
              opacity={0.5}
            />
          </svg>
        )}
      </div>

      {/* Cycle counter */}
      {isRunning && (
        <p className="text-sm text-muted-foreground animate-fade-in">
          Cycle {cycle} of {pattern.cycles}
        </p>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isRunning ? (
          <Button onClick={startExercise} className="rounded-full px-6 gap-2">
            <Play className="w-4 h-4" />
            Start
          </Button>
        ) : (
          <>
            <Button variant="outline" onClick={() => setIsRunning(false)} className="rounded-full px-6 gap-2">
              <Pause className="w-4 h-4" />
              Pause
            </Button>
            <Button variant="ghost" onClick={reset} className="rounded-full" size="icon">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>

      {/* Pattern info */}
      <div className="text-center text-xs text-muted-foreground">
        <p>{pattern.inhale}s inhale{pattern.hold > 0 ? ` · ${pattern.hold}s hold` : ""} · {pattern.exhale}s exhale{pattern.rest > 0 ? ` · ${pattern.rest}s rest` : ""}</p>
      </div>
    </div>
  );
}
