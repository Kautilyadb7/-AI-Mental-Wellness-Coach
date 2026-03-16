import { BreathingExercise } from "@/components/breathing/BreathingExercise";

export default function Breathe() {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-2">Breathing Exercises</h1>
        <p className="text-sm text-muted-foreground">
          Take a moment to center yourself with guided breathing
        </p>
      </div>
      <BreathingExercise />
    </div>
  );
}
