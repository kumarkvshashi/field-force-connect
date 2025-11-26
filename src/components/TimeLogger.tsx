import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Square } from "lucide-react";

export const TimeLogger = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setSeconds(0);
  };

  return (
    <Card className="p-6 bg-card">
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Time Logger</h3>
        <div className="text-5xl font-bold text-center py-8 font-mono bg-muted rounded-lg">
          {formatTime(seconds)}
        </div>
        <div className="flex gap-2">
          {!isRunning ? (
            <Button onClick={handleStart} className="flex-1 h-12" size="lg">
              <Play className="h-5 w-5 mr-2" />
              Start Work
            </Button>
          ) : (
            <>
              <Button
                onClick={handlePause}
                variant="secondary"
                className="flex-1 h-12"
                size="lg"
              >
                <Pause className="h-5 w-5 mr-2" />
                {isPaused ? "Resume" : "Pause"}
              </Button>
              <Button
                onClick={handleStop}
                variant="destructive"
                className="flex-1 h-12"
                size="lg"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};
