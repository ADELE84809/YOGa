import { storage } from '@/services/storageService';
import { useState } from 'react';
import { PageHeader, DemoModeBadge, Disclaimer } from '@/components/Shared';
import { BreathingOrb } from '@/components/BreathingOrb';
import { Timer } from '@/components/Timer';
import { AssessmentFlow, type AssessmentQuestion } from '@/components/AssessmentFlow';

export function BreathingLabPage() {
  const [started, setStarted] = useState(false);
  const [pattern, setPattern] = useState<'box' | '478' | 'coherent'>('coherent');
  const [duration, setDuration] = useState(120);
  const initial = { feel: '', energy: 3, calmness: 3 };
  const [feedback, setFeedback] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState(false);
  function submit() {
    storage.addSession({
      id: 'breath-' + Date.now(),
      exerciseId: 'breathing-lab',
      exerciseName: 'Breathing',
      date: new Date().toISOString(),
      duration,
      difficulty: 3,
      completed: true,
      bodyFeel: feedback.feel,
      energyAfter: feedback.energy,
    });
    setSubmitted(true);
  }
  const questions: AssessmentQuestion[] = [
    {
      id: 'duration',
      question: 'How long do you want to practice?',
      type: 'choice',
      options: [
        { label: '2 minutes', value: 120 },
        { label: '5 minutes', value: 300 },
        { label: '10 minutes', value: 600 },
      ],
    },
  ];
  return (
    <div className="pb-20">
      <PageHeader
        title="Breathing Lab"
        subtitle="Interactive breathing sessions with a visual breathing guide. Choose your pattern and duration."
        badge="Practice tool"
      />
      <div className="section-padding">
        {!started ? (
          <AssessmentFlow
            questions={questions}
            onComplete={(a) => {
              setDuration(a.duration as number);
              setPattern('coherent');
              setStarted(true);
            }}
          />
        ) : !submitted ? (
          <div className="space-y-6">
            <div className="flex justify-center">
              <DemoModeBadge />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {(['box', '478', 'coherent'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    if (pattern !== p) setCompleted(false);
                    setPattern(p);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm capitalize ${pattern === p ? 'bg-sage-500/20 text-sage-700' : 'glass-card text-ink-400'}`}
                >
                  {p === '478' ? '4-7-8' : p}
                </button>
              ))}
            </div>
            <p className="text-center text-sm">
              Follow a comfortable pace. Skip any pause that feels uncomfortable.
            </p>
            <BreathingOrb
              key={pattern}
              duration={duration}
              pattern={pattern}
              onComplete={() => setCompleted(true)}
            />
            {completed && (
              <div className="glass p-6 max-w-md mx-auto space-y-4">
                <h3 className="font-display font-semibold">How was your session?</h3>
                <label className="block text-sm">
                  How do you feel?
                  <select
                    value={feedback.feel}
                    onChange={(e) => setFeedback({ ...feedback, feel: e.target.value })}
                    className="input-field mt-2"
                  >
                    <option value="">Select</option>
                    <option>More relaxed</option>
                    <option>Calmer</option>
                    <option>More focused</option>
                    <option>No change</option>
                    <option>Uncomfortable</option>
                  </select>
                </label>
                {(['energy', 'calmness'] as const).map((field) => (
                  <label className="block text-sm capitalize" key={field}>
                    {field} ({feedback[field]}/5)
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={feedback[field]}
                      onChange={(e) => setFeedback({ ...feedback, [field]: Number(e.target.value) })}
                      className="w-full accent-sage-700"
                    />
                  </label>
                ))}
                <button disabled={!feedback.feel} onClick={submit} className="btn-primary w-full">
                  Save session
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6 max-w-2xl mx-auto">
            <DemoModeBadge />
            <div className="glass p-6">
              <h3 className="font-display font-semibold text-ink-800 mb-3">Personalized Breathing Review</h3>
              <p className="text-sm text-ink-600">
                You reported feeling <span className="text-sage-700">{feedback.feel}</span> after the session.
                Energy: {feedback.energy}/5, Calmness: {feedback.calmness}/5.
              </p>
              <p className="text-sm text-ink-600 mt-2">Your reflection is saved in this browser.</p>
            </div>
            <button
              onClick={() => {
                setStarted(false);
                setFeedback(initial);
                setCompleted(false);
                setSubmitted(false);
              }}
              className="btn-secondary"
            >
              New Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function MeditationStudioPage() {
  const [started, setStarted] = useState(false);
  const [duration, setDuration] = useState(300);
  const [feedback, setFeedback] = useState<string | null>(null);
  const questions: AssessmentQuestion[] = [
    {
      id: 'duration',
      question: 'How long?',
      type: 'choice',
      options: [
        { label: '3 minutes', value: 180 },
        { label: '5 minutes', value: 300 },
        { label: '10 minutes', value: 600 },
      ],
    },
  ];
  return (
    <div className="pb-20">
      <PageHeader
        title="Meditation Studio"
        subtitle="Set a timer, read a short cue and take a few quiet minutes."
        badge="Practice tool"
      />
      <div className="section-padding">
        {!started ? (
          <AssessmentFlow
            questions={questions}
            onComplete={(a) => {
              setDuration(a.duration as number);
              setStarted(true);
            }}
          />
        ) : !feedback ? (
          <div className="space-y-8 max-w-2xl mx-auto text-center">
            <DemoModeBadge />
            <Timer
              totalSeconds={duration}
              label="Meditation"
              onComplete={() => {
                storage.addSession({
                  id: 'meditation-' + Date.now(),
                  exerciseId: 'meditation-studio',
                  exerciseName: 'Meditation',
                  date: new Date().toISOString(),
                  duration,
                  difficulty: 3,
                  completed: true,
                });
                setFeedback('done');
              }}
            />
            <div className="glass p-6 text-left">
              <h3 className="font-display font-semibold text-ink-800 mb-3">Guided Reflection</h3>
              <p className="text-sm text-ink-600">
                Find a comfortable position. Close your eyes or soften your gaze. Breathe naturally. When your
                mind wanders, gently bring attention back to your breath. No judgment — just return.
              </p>
            </div>
            <button onClick={() => setStarted(false)} className="btn-secondary">
              End early
            </button>
          </div>
        ) : (
          <div className="space-y-6 max-w-2xl mx-auto">
            <DemoModeBadge />
            <div className="glass p-6">
              <h3 className="font-display font-semibold text-ink-800 mb-3">Session Reflection</h3>
              <p className="text-sm text-ink-600">
                You completed a {Math.floor(duration / 60)}-minute meditation. Regular practice, even short
                sessions, builds mental clarity over time. Try to practice daily, even for just 3 minutes.
              </p>
            </div>
            <button
              onClick={() => {
                setStarted(false);
                setFeedback(null);
              }}
              className="btn-secondary"
            >
              New Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SleepStudioPage() {
  return (
    <div className="pb-20">
      <PageHeader
        title="Sleep Studio"
        subtitle="An evening wellness experience with wind-down routine, breathing, and gentle movement."
        badge="Practice tool"
      />
      <div className="section-padding space-y-6 max-w-2xl mx-auto">
        <DemoModeBadge />
        <div className="glass p-6">
          <h3 className="font-display font-semibold text-ink-800 mb-3">Wind-Down Routine</h3>
          <div className="space-y-3">
            {[
              {
                time: '5 min',
                title: 'Gentle Movement',
                desc: 'Slow neck rolls, shoulder releases, and seated forward folds to release the day.',
              },
              {
                time: '5 min',
                title: 'Quiet breathing',
                desc: 'Let your breathing settle into a comfortable rhythm.',
              },
              {
                time: '5 min',
                title: 'Body Scan',
                desc: 'Progressive relaxation from head to toe, releasing tension in each area.',
              },
              {
                time: '5 min',
                title: 'Gratitude Reflection',
                desc: 'Three things you are grateful for today.',
              },
            ].map((step, i) => (
              <div key={i} className="glass-card p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ink-800 font-medium text-sm">{step.title}</span>
                  <span className="text-xs text-ink-400">{step.time}</span>
                </div>
                <p className="text-xs text-ink-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass p-6 text-center">
          <h3 className="font-display font-semibold text-ink-800 mb-4">Breathing Exercise</h3>
          <BreathingOrb duration={180} pattern="coherent" />
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}

export function FocusStudioPage() {
  const [duration, setDuration] = useState(1500);
  return (
    <div className="pb-20">
      <PageHeader
        title="Focus Studio"
        subtitle="Focus timer with breathing and movement breaks to maintain deep work."
        badge="Practice tool"
      />
      <div className="section-padding space-y-6 max-w-2xl mx-auto">
        <DemoModeBadge />
        <div className="glass p-6 text-center">
          <h3 className="font-display font-semibold text-ink-800 mb-4">Focus Session</h3>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {[15, 25, 45].map((m) => (
              <button
                key={m}
                onClick={() => setDuration(m * 60)}
                className={`px-4 py-2 rounded-lg text-sm ${duration === m * 60 ? 'bg-sage-500/20 text-sage-700' : 'glass-card text-ink-400'}`}
              >
                {m} min
              </button>
            ))}
          </div>
          <Timer
            totalSeconds={duration}
            label="Focus"
            onComplete={() =>
              storage.addSession({
                id: 'focus-' + Date.now(),
                exerciseId: 'focus-studio',
                exerciseName: 'Focus',
                date: new Date().toISOString(),
                duration,
                difficulty: 3,
                completed: true,
              })
            }
          />
        </div>
        <div className="glass p-6">
          <h3 className="font-display font-semibold text-ink-800 mb-3">
            Movement break after your focus timer
          </h3>
          <p className="text-sm text-ink-600">
            When the timer ends: 1 min shoulder rolls, 1 min seated spinal twist, 1 min standing side stretch,
            30 sec eye palming. Then return to focus.
          </p>
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}
