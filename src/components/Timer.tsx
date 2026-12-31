import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface Props {
  totalSeconds: number;
  onComplete?: () => void;
  label?: string;
}

export function Timer({ totalSeconds, onComplete, label }: Props) {
  const [seconds, setSeconds] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  const finish = useRef(onComplete);
  const remaining = useRef(totalSeconds * 1000);
  const deadline = useRef(0);
  useEffect(() => {
    finish.current = onComplete;
  }, [onComplete]);
  function reset() {
    setRunning(false);
    remaining.current = totalSeconds * 1000;
    setSeconds(totalSeconds);
  }
  useEffect(() => {
    setRunning(false);
    remaining.current = totalSeconds * 1000;
    setSeconds(totalSeconds);
  }, [totalSeconds]);
  function toggle() {
    if (running) {
      remaining.current = Math.max(0, deadline.current - Date.now());
      setRunning(false);
    } else {
      if (!remaining.current) reset();
      deadline.current = Date.now() + remaining.current;
      setRunning(true);
    }
  }
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const next = Math.max(0, deadline.current - Date.now());
      setSeconds(Math.ceil(next / 1000));
      if (!next) {
        clearInterval(timer);
        remaining.current = 0;
        setRunning(false);
        finish.current?.();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [running]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const progress = ((totalSeconds - seconds) / totalSeconds) * 100;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(94, 139, 94, 0.1)" strokeWidth="3" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#timerGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
          />
          <defs>
            <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5e8b5e" />
              <stop offset="100%" stopColor="#4d94a8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-ink-800">
            {mins}:{secs.toString().padStart(2, '0')}
          </span>
          <span role="status" className="text-xs text-ink-400 mt-1">
            {seconds ? label : 'Complete'}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label={running ? 'Pause timer' : 'Start timer'}
          onClick={toggle}
          className="p-3 rounded-xl glass-card text-ink-600 hover:text-sage-700"
        >
          {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>
        <button
          aria-label="Reset timer"
          onClick={reset}
          className="p-3 rounded-xl glass-card text-ink-600 hover:text-sage-700"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
