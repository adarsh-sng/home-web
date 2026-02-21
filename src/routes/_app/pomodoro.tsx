import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_app/pomodoro")({
  component: RouteComponent,
});

function RouteComponent() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("pomodoro-state");
    if (saved) {
      const {
        minutes: m,
        seconds: s,
        isActive: active,
        lastUpdate,
      } = JSON.parse(saved);
      const elapsed = Math.floor((Date.now() - lastUpdate) / 1000);

      let newSeconds = s - elapsed;
      let newMinutes = m;

      if (newSeconds < 0) {
        newMinutes = Math.max(0, m + Math.floor(newSeconds / 60));
        newSeconds = ((newSeconds % 60) + 60) % 60;
      }

      setMinutes(newMinutes);
      setSeconds(newSeconds);
      setIsActive(active && !(newMinutes === 0 && newSeconds === 0));
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "pomodoro-state",
      JSON.stringify({
        minutes,
        seconds,
        isActive,
        lastUpdate: Date.now(),
      }),
    );
  }, [minutes, seconds, isActive]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((sec) => {
          if (sec === 0) {
            if (minutes === 0) {
              setIsActive(false);
              return 0;
            }
            setMinutes((min) => min - 1);
            return 59;
          }
          return sec - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes]);

  const formatTime = (num: number) => String(num).padStart(2, "0");
  const displayMinutes = formatTime(minutes);
  const displaySeconds = formatTime(seconds);

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    setMinutes(25);
    setSeconds(0);
  };

  return (
    <div className="w-full h-full  flex flex-col items-center justify-center gap-8 p-4 ">
      {/* Big Figlet-style Timer Display */}
      <div className="font-mono text-center">
        <div className="text-8xl md:text-9xl font-bold text-glow leading-none tracking-tighter">
          {displayMinutes}:{displaySeconds}
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={handleStart}
          disabled={isActive}
          className="px-6 py-3 bg-accent-green hover:bg-accent-green/90 disabled:bg-accent-green/50 text-app font-semibold rounded-lg transition"
        >
          Start
        </button>
        <button
          onClick={handlePause}
          disabled={!isActive}
          className="px-6 py-3 bg-accent-yellow hover:bg-accent-yellow/90 disabled:bg-accent-yellow/50 text-app font-semibold rounded-lg transition"
        >
          Pause
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-accent-red hover:bg-accent-red/90 text-app font-semibold rounded-lg transition"
        >
          Reset
        </button>
      </div>

      {/* Status */}
      <div className="text-fg-muted text-center">
        <p className="text-lg">
          {isActive
            ? "⏱️ Session Active"
            : minutes === 0 && seconds === 0
              ? "✓ Session Complete!"
              : "⏸️ Paused"}
        </p>
      </div>
    </div>
  );
}
