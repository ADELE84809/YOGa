import { getExerciseById } from '@/services/exerciseService';
import { PageHeader, DemoModeBadge, Disclaimer, EmptyState } from '@/components/Shared';
import { storage } from '@/services/storageService';
import { recommendExercises } from '@/services/recommendationService';
import { ExerciseCard } from '@/components/ExerciseCard';
import { ProgressRing } from '@/components/ProgressRing';
import { Link } from 'react-router-dom';
import { Sparkles, Target, Clock, TrendingUp, ArrowRight } from 'lucide-react';

export function GlobalYogaAIPage() {
  const profile = storage.getProfile();
  const sessions = storage.getSessions();
  const assessments = storage.getAssessments();
  const goals = storage.getGoals();
  const rec = recommendExercises({ goal: profile.goal, difficulty: profile.experience, limit: 4 });
  return (
    <div className="pb-20">
      <PageHeader
        title="Practice recommendations"
        subtitle="Find movements based on your practice goals and experience."
        badge="Practice tool"
      />
      <div className="section-padding space-y-6">
        <DemoModeBadge />
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass p-5">
            <Sparkles className="w-5 h-5 text-sage-700 mb-2" />
            <p className="text-sm text-ink-600">
              Profile: {profile.goal || 'Not set'} • {profile.experience || 'Not set'}
            </p>
          </div>
          <div className="glass p-5">
            <Clock className="w-5 h-5 text-ocean-600 mb-2" />
            <p className="text-sm text-ink-600">{sessions.length} sessions completed</p>
          </div>
          <div className="glass p-5">
            <Target className="w-5 h-5 text-sage-600 mb-2" />
            <p className="text-sm text-ink-600">
              {goals.length} goals set • {assessments.length} assessments
            </p>
          </div>
        </div>
        {sessions.length === 0 && assessments.length === 0 ? (
          <EmptyState
            title="No data yet"
            message="Complete an assessment or a few exercises to unlock personalized recommendations."
          />
        ) : (
          <>
            <div className="glass p-6">
              <h3 className="font-display font-semibold text-ink-800 mb-3">Today's Recommendation</h3>
              <p className="text-sm text-ink-600 mb-4">
                Based on your profile and activity, here are recommended exercises:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {rec.exercises.map((ex) => (
                  <ExerciseCard key={ex.id} exercise={ex} />
                ))}
              </div>
            </div>
            <div className="glass p-6">
              <h3 className="font-display font-semibold text-ink-800 mb-3">Quick Actions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Link
                  to="/wellness-assessment"
                  className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
                >
                  Take Assessment
                </Link>
                <Link
                  to="/session-builder"
                  className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
                >
                  Build Session
                </Link>
                <Link
                  to="/goal-planner"
                  className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
                >
                  Set Goal
                </Link>
                <Link
                  to="/wellness-os"
                  className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
                >
                  Open Dashboard
                </Link>
              </div>
            </div>
          </>
        )}
        <Disclaimer />
      </div>
    </div>
  );
}

export function WellnessOSPage() {
  const sessions = storage.getSessions();
  const assessments = storage.getAssessments();
  const goals = storage.getGoals();
  const routines = storage.getRoutines();
  const profile = storage.getProfile();
  const favorites = storage.getFavorites();

  const totalMinutes = Math.round(sessions.reduce((s, ses) => s + ses.duration, 0) / 60);
  return (
    <div className="pb-20">
      <PageHeader
        title="Wellness OS"
        subtitle="Your sessions, routines and favorites are saved in this browser."
        badge="Dashboard"
      />
      <div className="section-padding space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass p-5 text-center">
            <p className="font-display text-2xl font-bold text-ink-800">{sessions.length}</p>
            <p className="text-xs text-ink-400">Sessions</p>
          </div>
          <div className="glass p-5 text-center">
            <p className="font-display text-2xl font-bold text-ink-800">{totalMinutes}</p>
            <p className="text-xs text-ink-400">Minutes</p>
          </div>
          <div className="glass p-5 text-center">
            <p className="font-display text-2xl font-bold text-ink-800">{goals.length}</p>
            <p className="text-xs text-ink-400">Goals</p>
          </div>
          <div className="glass p-5 text-center">
            <p className="font-display text-2xl font-bold text-ink-800">{routines.length}</p>
            <p className="text-xs text-ink-400">Saved Routines</p>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-ink-800 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/goal-planner" className="glass-card p-3 text-center text-sm text-ink-600">
                Set a goal
              </Link>
              <Link to="/progress-intelligence" className="glass-card p-3 text-center text-sm text-ink-600">
                See progress
              </Link>
              <Link
                to="/ai-yoga-coach"
                className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
              >
                Practice planner
              </Link>
              <Link
                to="/session-builder"
                className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
              >
                Build Session
              </Link>
              <Link
                to="/breathing-lab"
                className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
              >
                Breathing
              </Link>
              <Link
                to="/meditation-studio"
                className="glass-card p-3 text-center text-sm text-ink-600 hover:text-sage-700"
              >
                Meditate
              </Link>
            </div>
          </div>
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-ink-800 mb-3">Profile</h3>
            <p className="text-sm text-ink-600">Goal: {profile.goal || 'Not set'}</p>
            <p className="text-sm text-ink-600">Experience: {profile.experience || 'Not set'}</p>
            <p className="text-sm text-ink-600">
              Preferred duration:{' '}
              {profile.preferredDuration ? `${Math.floor(profile.preferredDuration / 60)} min` : 'Not set'}
            </p>
          </div>
        </div>
        {goals.length > 0 && (
          <section className="glass p-6">
            <h2 className="font-display font-semibold mb-4">Your goal plans</h2>
            {goals.map((g) => (
              <details key={g.id} className="py-2">
                <summary className="cursor-pointer font-medium">
                  {g.goal} · {g.targetDate || g.difficulty} · {g.timeAvailable} min
                </summary>
                <ol className="text-sm mt-3 space-y-2">
                  {g.milestones.map((m) => (
                    <li key={m.title}>
                      <strong>{m.title}</strong> · {m.description}
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap gap-2 my-3">
                  {g.recommendedExercises.map((id) => (
                    <Link key={id} className="badge-sage" to={'/exercise/' + id}>
                      {getExerciseById(id)?.name || id}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
          </section>
        )}
        {routines.length > 0 && (
          <section className="glass p-6">
            <h2 className="font-display font-semibold mb-4">Saved routines</h2>
            {routines.map((r) => (
              <details key={r.id} className="py-2">
                <summary className="cursor-pointer font-medium break-words">{r.name}</summary>
                <ol className="mt-3 space-y-2">
                  {r.exercises.map(({ exerciseId }) => (
                    <li key={exerciseId}>
                      <Link to={'/exercise/' + exerciseId} className="text-sm text-sage-700 underline">
                        {getExerciseById(exerciseId)?.name || exerciseId}
                      </Link>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </section>
        )}
        {sessions.length > 0 && (
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-ink-800 mb-3">Recent Activity</h3>
            <div className="space-y-2">
              {sessions.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between glass-card p-3">
                  <span className="text-sm text-ink-800/80">{s.exerciseName}</span>
                  <span className="text-xs text-ink-400">
                    {new Date(s.date).toLocaleDateString()} • {Math.floor(s.duration / 60)}min
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        {favorites.length > 0 && (
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-ink-800 mb-3">Favorites</h3>
            <div className="flex flex-wrap gap-2">
              {favorites.slice(0, 10).map((id) => {
                const ex = getExerciseById(id);
                return ex ? (
                  <Link key={id} to={`/exercise/${id}`} className="badge-sage text-xs">
                    {ex.name}
                  </Link>
                ) : null;
              })}
            </div>
          </div>
        )}
        {assessments.length > 0 && (
          <div className="glass p-6">
            <h3 className="font-display font-semibold text-ink-800 mb-3">Latest Assessment</h3>
            <div className="flex flex-wrap items-center gap-4">
              <ProgressRing value={assessments[0].movement} size={98} label="Movement" />
              <ProgressRing value={assessments[0].energy} size={98} label="Energy" />
              <ProgressRing value={assessments[0].sleep} size={98} label="Sleep" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
