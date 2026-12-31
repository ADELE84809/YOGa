import { exercises } from '@/data/exercises';
import type { Exercise, Difficulty, Goal, BodyRegion } from '@/data/types';

export function getAllExercises(): Exercise[] { return exercises; }
const byId = new Map(exercises.map(ex => [ex.id, ex]));
export function getExerciseById(id: string): Exercise | undefined {
  return byId.get(id === 'seated-spinal-twist-movement break' ? 'seated-spinal-twist' : id);
}
const normalize = (text:string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const searchTerms = new WeakMap<Exercise, string>();
function matches(ex: Exercise, terms: string[]) {
  let text = searchTerms.get(ex);
  if (!text) {
    text = normalize([ex.name, ex.subcategory, ...ex.tags].join(' '));
    searchTerms.set(ex, text);
  }
  return terms.every(term => text.includes(term));
}
export function searchExercises(query: string): Exercise[] {
  return filterExercises({query});
}
export interface FilterOptions {
  category?: string; difficulty?: string; goal?: string; bodyArea?: string; equipment?: string; maxDuration?: number;
  query?: string; kind?: 'single' | 'sequence' | '';
}
export function filterExercises(opts: FilterOptions): Exercise[] {
  const terms = normalize(opts.query ?? '').split(' ').filter(Boolean);
  return exercises.filter(e => {
    if (opts.kind && (opts.kind === 'sequence') !== !!e.sequence) return false;
    if (opts.category && e.category !== opts.category) return false;
    if (opts.difficulty && e.difficulty !== opts.difficulty) return false;
    if (opts.goal && !e.goals.includes(opts.goal as Goal)) return false;
    if (opts.bodyArea && !e.targetAreas.includes(opts.bodyArea as BodyRegion)) return false;
    if (opts.equipment && !e.equipment.includes(opts.equipment)) return false;
    if (opts.maxDuration && e.duration > opts.maxDuration) return false;
    return !terms.length || matches(e, terms);
  });
}
export function getRelatedExercises(id: string): Exercise[] {
  const ex = getExerciseById(id);
  if (!ex) return [];
  const related = ex.relatedExercises.map(rid => getExerciseById(rid)).filter(Boolean) as Exercise[];
  if (related.length < 6) {
    for (const other of exercises) {
      if (other !== ex && other.category === ex.category && !related.includes(other)) related.push(other);
      if (related.length === 6) break;
    }
  }
  return related;
}
export function getCategories(): string[] { return [...new Set(exercises.map(e => e.category))]; }
export function getDifficulties(): Difficulty[] { return ['Beginner', 'Intermediate', 'Advanced']; }
export function getGoals(): string[] { return [...new Set(exercises.flatMap(e => e.goals))] as string[]; }
export function getBodyAreas(): string[] { return [...new Set(exercises.flatMap(e => e.targetAreas))] as string[]; }
export function getExercisesByCategory(cat: string): Exercise[] { return exercises.filter(e => e.category === cat); }
export function getExercisesByGoal(goal: string): Exercise[] { return exercises.filter(e => e.goals.some(g => g === goal)); }
export function getExercisesByBodyArea(area: string): Exercise[] { return exercises.filter(e => e.targetAreas.some(a => a === area)); }
