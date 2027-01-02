import type { Course, Exercise } from './data/types';
import { starts } from './data/starts';

export const base = 'https://globalyogacourse.com';
export const fixed: Record<string, [string, string]> = {
  '/': [
    'Free Yoga for Beginners, Poses & Meditation',
    'Practise yoga at home with step-by-step poses, short mobility routines and a free meditation timer. Start alone or invite friends to practise together.',
  ],
  '/exercises': [
    'Yoga Poses, Chair Exercises and Guided Movement Library',
    'Find exercises and guided sequences by position, body area, difficulty or time. Open a movement to follow its steps and cues.',
  ],
  '/courses': [
    'Yoga courses',
    'Preview yoga course outlines, lesson lengths and topics before choosing a practice.',
  ],
  '/ai-tools': [
    'Practice tools',
    'Choose a practice planner, breathing timer, session builder or movement guide.',
  ],
  '/ai-yoga-coach': [
    'Yoga practice planner',
    'Pick a goal and a time window to build a yoga practice from the exercise library.',
  ],
  '/exercise-intelligence': [
    'Exercise finder',
    'Narrow your exercise choices to suit your preferred activity, time and focus.',
  ],
  '/movement-visualizer': [
    'Movement visualizer',
    'Choose a movement and explore its phases with a visual reference and exercise cues.',
  ],
  '/posture-lab': [
    'Posture check-in',
    'Reflect on your posture and explore exercises for your next movement break.',
  ],
  '/flexibility-lab': [
    'Flexibility check-in',
    'Record how comfortable different movements feel and explore flexibility exercises.',
  ],
  '/mobility-lab': ['Mobility check-in', 'Review movement preferences by body area and find mobility exercises.'],
  '/breathing-lab': ['Breathing timer', 'Follow an adjustable visual rhythm for a short breathing practice.'],
  '/meditation-studio': ['Free Meditation Timer for Solo & Group Practice', 'Choose a three, five or ten minute meditation. Share a five-minute group timer with friends across time zones. No sign-up required.'],
  '/wellness-assessment': [
    'Wellness check-in',
    'Reflect on your energy, goals and daily routine before choosing a practice.',
  ],
  '/routine-builder': [
    'Daily routine builder',
    'Select movements and plan your own daily practice. Save routines in this browser.',
  ],
  '/habit-intelligence': [
    'Habit tracker',
    'Record your daily practice habits and review your progress on this device.',
  ],
  '/recovery-lab': [
    'Recovery check-in',
    'Review how you feel after activity and explore gentle movement options.',
  ],
  '/sleep-studio': [
    'Evening wind-down',
    'Choose a quiet evening routine with breathing and relaxation practices.',
  ],
  '/focus-studio': ['Focus timer', 'Set a timed focus session with space for a movement or breathing break.'],
  '/nutrition': ['Nutrition education', 'Read about balanced meals, hydration and nutrition around exercise.'],
  '/wellness-score': ['Wellness reflection', 'Review your self-reported habits and daily practice in one place.'],
  '/progress-intelligence': [
    'Practice history',
    'Look back at completed sessions, practice time and feedback saved in this browser.',
  ],
  '/goal-planner': [
    'Practice goal planner',
    'Choose your focus and plan steps towards a movement or mindfulness goal.',
  ],
  '/session-builder': [
    'Session builder',
    'Create a timed sequence of exercises for your preferred focus and available time.',
  ],
  '/globalyoga-ai': ['Practice assistant', 'Explore guided suggestions for planning a yoga or movement session.'],
  '/wellness-os': ['Practice dashboard', 'See recent sessions and your practice history on this device.'],
  '/programs': [
    'Practice programmes',
    'Browse organised practices and find a starting point for your yoga routine.',
  ],
  '/about': [
    'About GlobalYogaCourse',
    'Learn how GlobalYogaCourse brings movement guides, timers and practice planning together.',
  ],
};
for (const group of starts) fixed['/'+group.slug] = [group.title,group.summary];
export function describe(path: string, ex?: Exercise, course?: Course) {
  let name = fixed[path]?.[0];
  let description = fixed[path]?.[1];
  let canonical = path;
  if (ex) {
    name = ex.name + ' · ' + ex.category;
    description = [ex.name, ex.difficulty, ex.targetAreas.join(', ')].join(' · ') + '. ' + ex.instructions;
    canonical = '/exercise/' + ex.id;
  } else if (course) {
    name = course.title;
    description = course.description;
  }
  const title = (name || 'Page not found') + ' | GlobalYogaCourse';
  const summary = (description || 'Return to the exercise library.').replace(/\s+/g, ' ').trim();
  return {
    title,
    summary: summary.length > 170 ? summary.slice(0, 167).replace(/\s+\S*$/, '') + '…' : summary,
    url: name ? base + canonical : '',
  };
}
export async function updateHead(path: string, signal: AbortSignal) {
  if (signal.aborted || document.querySelector('link[rel=canonical]')?.getAttribute('href') === base + path)
    return;
  const exercise = path.startsWith('/exercise/')
    ? (await import('./services/exerciseService')).getExerciseById(path.slice(10).replace(/%20/g, ' '))
    : undefined;
  const course = path.startsWith('/courses/')
    ? (await import('./data/courses')).courses.find((c) => path === '/courses/' + c.id)
    : undefined;
  if (signal.aborted) return;
  const { title, summary, url } = describe(path, exercise, course);
  document.title = title;
  if (document.querySelector('link[rel=canonical]')?.getAttribute('href') === url) return;
  document.head.querySelector('[data-schema]')?.remove();
  const link = document.head.querySelector('link[rel=canonical]') || document.createElement('link');
  if (url) {
    link.setAttribute('rel','canonical');
    link.setAttribute('href',url);
    if (!link.isConnected) document.head.appendChild(link);
  } else link.remove();
  for (const [key, content] of Object.entries({
    description: summary,
    robots: url ? 'index, follow, max-image-preview:large' : 'noindex',
    'og:url': url,
    'og:title': title,
    'og:description': summary,
  })) {
    document
      .querySelector('meta[' + (key.startsWith('og:') ? 'property' : 'name') + '="' + key + '"]')
      ?.setAttribute('content', content);
  }
}
