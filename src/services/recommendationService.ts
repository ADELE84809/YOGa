import type { Exercise, Goal, Difficulty, BodyRegion } from '@/data/types';
import { filterExercises } from './exerciseService';

export interface RecommendationResult {
  exercises: Exercise[];
  reasons: Record<string, string>;
}

export function recommendExercises(opts: {
  goal?: string;
  bodyArea?: string;
  difficulty?: string;
  maxDuration?: number;
  energy?: number;
  experience?: string;
  limit?: number;
}): RecommendationResult {
  const level = opts.difficulty || 'Beginner';
  let results = filterExercises({
    goal: opts.goal,
    bodyArea: opts.bodyArea,
    difficulty: level,
    maxDuration: opts.maxDuration,
  });
  // Keep the user's difficulty and duration constraints when broadening a search.
  const constraints = { difficulty: level, maxDuration: opts.maxDuration };
  if (!results.length) results = filterExercises({ ...constraints, goal: opts.goal });
  if (!results.length) results = filterExercises({ ...constraints, bodyArea: opts.bodyArea });
  if (!results.length) results = filterExercises(constraints);
  if (!results.length && opts.difficulty !== 'Beginner')
    results = filterExercises({ difficulty: 'Beginner', maxDuration: opts.maxDuration });
  results = results.filter((e) => !e.subcategory.includes('preview'));
  if (!results.length)
    results = filterExercises({ goal: opts.goal, difficulty: 'Beginner', maxDuration: opts.maxDuration });
  if (!results.length) results = filterExercises({ difficulty: 'Beginner', maxDuration: opts.maxDuration });
  const limit = Math.min(opts.limit ?? 6, results.length);
  // Only shuffle the entries being sampled. Prefer short practices at low energy.
  if (opts.energy && opts.energy < 3) {
    const short = results.filter((e) => e.duration <= 180);
    if (short.length >= limit) results = short;
  }
  for (let i = 0; i < limit; i++) {
    const pick = i + Math.floor(Math.random() * (results.length - i));
    [results[i], results[pick]] = [results[pick], results[i]];
  }
  const selected = results.slice(0, limit);
  const reasons: Record<string, string> = {};
  for (const ex of selected) {
    const parts: string[] = [];
    if (opts.goal && ex.goals.includes(opts.goal as Goal)) parts.push(`supports your goal of ${opts.goal}`);
    if (opts.bodyArea && ex.targetAreas.includes(opts.bodyArea as BodyRegion))
      parts.push(`targets ${opts.bodyArea}`);
    if (opts.difficulty && ex.difficulty === opts.difficulty)
      parts.push(`matches your ${opts.difficulty} level`);
    if (opts.maxDuration && ex.duration <= opts.maxDuration) parts.push(`fits your time budget`);
    if (parts.length === 0) parts.push('offers a beginner alternative');
    reasons[ex.id] = `Selected because it ${parts.join(', ')}.`;
  }
  return { exercises: selected, reasons };
}

export function generateRoutine(opts: {
  goal?: string;
  difficulty?: string;
  duration?: number;
  bodyArea?: string;
}): Exercise[] {
  return generateSession({ ...opts, limit: 6 });
}

export function generateSession(opts: {
  goal?: string;
  duration?: number;
  difficulty?: string;
  bodyArea?: string;
  energy?: number;
  limit?: number;
  equipment?: string;
  experience?: string;
}): Exercise[] {
  let remaining = (opts.duration ?? 20) * 60;
  const limit = opts.limit ?? Math.max(3, Math.floor(remaining / 180));
  const candidates = recommendExercises({ ...opts, maxDuration: remaining, limit: limit * 3 }).exercises;
  const result: Exercise[] = [];
  for (const candidate of candidates) {
    if (candidate.duration > remaining) continue;
    result.push(candidate);
    remaining -= candidate.duration;
    if (result.length === limit) break;
  }
  return result;
}

export function generateExerciseReview(feedback: {
  difficulty: number;
  bodyFeel: string;
  areaFelt: string;
  comfortable: boolean;
  completedFullMovement: boolean;
  energyBefore: number;
  energyAfter: number;
}): {
  whatYouReported: string;
  whatWeLearned: string;
  sessionReview: string;
  nextStep: string;
  recommendedNextType: string;
} {
  const energyChange = feedback.energyAfter - feedback.energyBefore;
  const whatYouReported = `Difficulty: ${feedback.difficulty}/5. Body felt: ${feedback.bodyFeel}. Primary area: ${feedback.areaFelt}. ${feedback.completedFullMovement ? 'Completed full movement.' : 'Did not complete full movement.'} Energy ${energyChange >= 0 ? 'increased' : 'decreased'} by ${Math.abs(energyChange)}/5.`;
  if (!feedback.comfortable || !feedback.completedFullMovement || feedback.bodyFeel === 'Uncomfortable') {
    return {
      whatYouReported,
      whatWeLearned: 'You reported discomfort or a partial movement.',
      sessionReview: 'This review is based on what you shared.',
      nextStep:
        'Pause here. If you experienced pain or discomfort, consult a qualified professional before trying again.',
      recommendedNextType: 'Rest',
    };
  }
  const whatWeLearned = `${feedback.comfortable ? 'The movement felt comfortable for you.' : 'The movement felt challenging.'} ${energyChange > 0 ? 'This type of practice energizes you.' : 'This practice may be more demanding for you right now.'}`;
  const sessionReview =
    feedback.difficulty <= 2
      ? 'This session was relatively easy. Consider progressing to more challenging variations.'
      : feedback.difficulty <= 3
        ? 'Good balanced session. This intensity level suits your current state.'
        : 'This was a demanding session. Consider more recovery before the next challenge.';
  const nextStep =
    feedback.difficulty <= 2
      ? 'Try an intermediate variation or increase duration.'
      : feedback.difficulty <= 3
        ? 'Continue at this level and explore related movements.'
        : 'Add a recovery session before your next intense practice.';
  const recommendedNextType = energyChange >= 0 ? 'Strength' : 'Recovery';
  return { whatYouReported, whatWeLearned, sessionReview, nextStep, recommendedNextType };
}

export function calculateWellnessScore(data: {
  movement: number;
  recovery: number;
  sleep: number;
  mindfulness: number;
  routine: number;
  consistency: number;
  energy?: number;
  stress?: number;
}): { overall: number; breakdown: Record<string, number>; improvements: string[]; nextAction: string } {
  const weights = {
    movement: 0.25,
    recovery: 0.15,
    sleep: 0.2,
    mindfulness: 0.15,
    routine: 0.1,
    consistency: 0.15,
  };
  const core = Math.round(
    data.movement * weights.movement +
      data.recovery * weights.recovery +
      data.sleep * weights.sleep +
      data.mindfulness * weights.mindfulness +
      data.routine * weights.routine +
      data.consistency * weights.consistency,
  );
  const extra = data.energy !== undefined && data.stress !== undefined;
  const overall = extra ? Math.round((6 * core + Number(data.energy) + Number(data.stress)) / 8) : core;
  const breakdown: Record<string, number> = {
    Movement: data.movement,
    Recovery: data.recovery,
    'Sleep Habits': data.sleep,
    Mindfulness: data.mindfulness,
    Routine: data.routine,
    Consistency: data.consistency,
  };
  if (extra) {
    breakdown.Energy = Number(data.energy);
    breakdown['Stress management'] = Number(data.stress);
    breakdown.Activity = breakdown.Consistency;
    delete breakdown.Consistency;
  }
  const improvements: string[] = [];
  for (const [key, val] of Object.entries(breakdown)) {
    if (val < 50) improvements.push(`Focus on improving ${key} — currently ${val}/100`);
    else if (val < 75) improvements.push(`${key} is moderate — small improvements will help`);
  }
  if (improvements.length === 0) improvements.push('All areas are strong — maintain your current routine');
  const lowestArea = Object.entries(breakdown).sort((a, b) => a[1] - b[1])[0];
  const nextAction = `Prioritize ${lowestArea[0]} this week to see the biggest overall improvement.`;
  return { overall, breakdown, improvements, nextAction };
}

export function generateGoalPlan(opts: {
  goal: string;
  experience: string;
  timeAvailable: number;
  targetDate: string;
  preferences: string[];
  difficulty: Difficulty;
}): {
  milestones: { title: string; description: string }[];
  weeklyTargets: { week: number; focus: string; sessions: number }[];
  recommendedExercises: string[];
} {
  const weeks = Number.parseInt(opts.targetDate, 10) || 4;
  const phases = [
    ['Set a rhythm', 'Choose regular days to practise at your own pace.'],
    ['Review the cues', 'Revisit a familiar exercise and record how it felt.'],
    ['Explore', 'Compare two movements that share your goal.'],
    ['Reflect', 'Review your practice history and choose what to repeat.'],
  ];
  const span = weeks / phases.length;
  const milestones = phases.map(([name, description], i) => ({
    title: (span === 1 ? 'Week ' + (i + 1) : 'Weeks ' + (i * span + 1) + '–' + (i + 1) * span) + ' · ' + name,
    description,
  }));
  const weeklyTargets = Array.from({ length: weeks }, (_, i) => ({
    week: i + 1,
    focus: phases[Math.floor(i / span)][0] + ' · ' + opts.goal,
    sessions: opts.experience === 'Beginner' ? 2 : 3,
  }));
  const rec = recommendExercises({
    goal: opts.goal,
    difficulty: opts.difficulty,
    maxDuration: opts.timeAvailable * 60,
    limit: 8,
  });
  const recommendedExercises = rec.exercises.map((e) => e.id);
  return { milestones, weeklyTargets, recommendedExercises };
}

export function generateProgressInsights(sessions: { date: string; duration: number; category: string }[]): {
  totalSessions: number;
  totalMinutes: number;
  categories: Record<string, number>;
  hasData: boolean;
  insights: string[];
} {
  if (sessions.length === 0) {
    return { totalSessions: 0, totalMinutes: 0, categories: {}, hasData: false, insights: [] };
  }
  const totalSessions = sessions.length;
  const totalMinutes = Math.round(sessions.reduce((sum, s) => sum + s.duration, 0) / 60);
  const categories: Record<string, number> = {};
  for (const s of sessions) {
    categories[s.category] = (categories[s.category] || 0) + 1;
  }
  const insights: string[] = [];
  if (totalSessions >= 3)
    insights.push(`You've completed ${totalSessions} sessions — great consistency building.`);
  if (totalMinutes >= 60) insights.push(`Total practice time: ${totalMinutes} minutes. Steady progress.`);
  const topCat = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
  if (topCat)
    insights.push(`Most frequent practice type: ${topCat[0]} (${topCat[1]} sessions). Consider diversifying.`);
  if (totalSessions < 3) insights.push('Complete a few more sessions to unlock deeper progress insights.');
  return { totalSessions, totalMinutes, categories, hasData: true, insights };
}
