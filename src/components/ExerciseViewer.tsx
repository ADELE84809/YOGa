import { useEffect, useState, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { VirtualHuman } from './VirtualHuman';
import type { Exercise } from '@/data/types';

export function ExerciseViewer({ exercise, visualize = false }: { exercise: Exercise; visualize?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [slow, setSlow] = useState(false);
  const [joints, setJoints] = useState(true);
  const [skeleton, setSkeleton] = useState(true);
  const [breath, setBreath] = useState(false);
  const position = useRef(0);
  const sequence = exercise.animationSequence;
  const duration = exercise.duration;
  const labels = exercise.sequence
    ? ['Setup', 'First', 'Second', 'Finish']
    : ['Setup', 'Begin', 'Practice', 'Finish'];
  const offsets = sequence.map((_, i) => sequence.slice(0, i).reduce((n, s) => n + s.duration, 0));
  const current = offsets.reduce((index, t, i) => (t <= time ? i : index), 0);
  const step = sequence[current];
  const done = time >= duration;
  const illustrative =
    visualize &&
    !exercise.sequence &&
    !exercise.subcategory.includes('preview') &&
    !['Breathing', 'Meditation', 'Mindfulness'].includes(exercise.category);
  function seek(value: number) {
    position.current = value;
    setTime(value);
    setPlaying(false);
  }
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const offset = position.current;
    const timer = setInterval(
      () => {
        const elapsed = Math.min(duration, offset + (performance.now() - start) / (slow ? 2000 : 1000));
        position.current = elapsed;
        setTime(illustrative ? elapsed : Math.floor(elapsed));
        if (elapsed >= duration) {
          clearInterval(timer);
          setPlaying(false);
        }
      },
      illustrative ? 80 : 200,
    );
    return () => clearInterval(timer);
  }, [playing, slow, duration, illustrative]);
  const format = (seconds: number) =>
    Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  return (
    <section aria-label="Guided practice" className="glass overflow-hidden">
      {illustrative && (
        <div className="relative aspect-video bg-[#122c29]">
          <VirtualHuman
            exerciseName={exercise.name}
            primitives={exercise.primitives}
            activePhase={step.phase}
            showSkeleton={skeleton}
            showJoints={joints}
            showBreathing={breath}
            playing={playing}
            progress={(current + (time - offsets[current]) / step.duration) * 25}
            highlightedAreas={exercise.targetAreas}
          />
        </div>
      )}
      <div className="bg-[#e8efe7] p-5 sm:p-7 text-[#163e33]">
        <div className="flex items-center justify-between gap-4 mb-4">
          <p className="studio-label" role="status">
            {done ? 'Practice complete' : labels[current]}
          </p>
          <span className="text-sm tabular-nums">
            {format(time)} / {format(duration)}
          </span>
        </div>
        <p aria-live="polite" aria-atomic="true" className="font-display leading-snug text-xl min-h-[5rem]">
          {done ? 'Take a moment to reflect on the practice.' : step.description}
        </p>
        <input
          className="w-full accent-[#1b513f] my-4"
          type="range"
          min={0}
          max={duration}
          value={Math.floor(time)}
          aria-label="Practice position"
          aria-valuetext={`${format(time)} of ${format(duration)}`}
          onChange={(e) => seek(Number(e.target.value))}
        />
        <div className="flex gap-2 items-center flex-wrap text-sm">
          <button
            onClick={() => {
              if (done) seek(0);
              setPlaying(!playing);
            }}
            className="btn-primary px-4"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? 'Pause' : done ? 'Restart' : time ? 'Resume' : 'Start guide'}
          </button>
          <button aria-label="Reset guide" className="btn-secondary p-3" onClick={() => seek(0)}>
            <RotateCcw size={16} />
          </button>
          <button
            className="btn-secondary px-3"
            aria-label="Half speed"
            aria-pressed={slow}
            onClick={() => setSlow(!slow)}
          >
            {slow ? '0.5×' : '1×'}
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-1">
          {sequence.map((item, i) => (
            <button
              key={item.phase}
              aria-pressed={current === i}
              onClick={() => seek(offsets[i])}
              className="flex-1 p-2 rounded-lg text-xs font-medium text-sage-800 aria-pressed:bg-sage-100 hover:bg-sage-50"
            >
              {labels[i]}
            </button>
          ))}
        </div>
        {illustrative && (
          <div className="flex flex-wrap gap-4 text-sm mt-4">
            <label>
              <input type="checkbox" checked={joints} onChange={(e) => setJoints(e.target.checked)} /> Joints
            </label>
            <label>
              <input type="checkbox" checked={skeleton} onChange={(e) => setSkeleton(e.target.checked)} /> Bold
              lines
            </label>
            <label>
              <input type="checkbox" checked={breath} onChange={(e) => setBreath(e.target.checked)} /> Breath
            </label>
          </div>
        )}
        <p className="text-xs leading-relaxed text-ink-500 mt-4">
          {illustrative ? 'The sketch illustrates general movement patterns. ' : ''}Follow the cues at your own
          pace. {exercise.safetyNotes}
        </p>
      </div>
    </section>
  );
}
