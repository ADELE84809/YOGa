import { useMemo, useRef, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExerciseCard } from '@/components/ExerciseCard';
import { PageHeader, EmptyState } from '@/components/Shared';
import {
  filterExercises,
  getCategories,
  getDifficulties,
  getGoals,
  getBodyAreas,
  getAllExercises,
} from '@/services/exerciseService';
import { storage } from '@/services/storageService';
import { ArrowLeft, ArrowRight, Bookmark, Search, SlidersHorizontal, X } from 'lucide-react';

const size = 24;
const options = [
  ['category', 'Category', getCategories()],
  ['difficulty', 'Difficulty', getDifficulties()],
  ['goal', 'Goal', getGoals()],
  ['bodyArea', 'Body area', getBodyAreas()],
] as const;
const all = getAllExercises();
const isSequence = (e: (typeof all)[number]) => Boolean(e.sequence);
const guided = all.filter(isSequence).length;

export function ExerciseLibraryPage() {
  const [params, setParams] = useSearchParams();
  // Most visits continue to the timer. Warm its module once the list has painted.
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const handle = window.setTimeout(() => {
      void import('./ExerciseDetailPage').catch(() => {});
    }, 350);
    return () => window.clearTimeout(handle);
  }, []);
  const saved = params.get('saved') === '1';
  const search = params.get('q') || '';
  const kind = params.get('kind');
  const category = params.get('category') || '';
  const difficulty = params.get('difficulty') || '';
  const goal = params.get('goal') || '';
  const bodyArea = params.get('bodyArea') || '';
  const maxDuration = Number(params.get('maxDuration')) || undefined;
  const [filters, setFilters] = useState(false);
  const activeFilters = [
    ...options.map(([key, label]) => ({ key, label, value: params.get(key) })),
    { key: 'maxDuration', label: 'Duration', value: maxDuration ? 'Up to ' + maxDuration / 60 + ' min' : '' },
  ].filter((filter) => filter.value);
  const resultsTop = useRef<HTMLDivElement>(null);
  const results = useMemo(() => {
    const favorites = saved ? new Set(storage.getFavorites()) : null;
    const list = filterExercises({
      category,
      difficulty,
      goal,
      bodyArea,
      maxDuration,
      query: search,
      kind: kind === 'single' || kind === 'sequence' ? kind : '',
    });
    return favorites ? list.filter((ex) => favorites.has(ex.id)) : list;
  }, [saved, search, category, difficulty, goal, bodyArea, maxDuration, kind]);
  const pages = Math.max(1, Math.ceil(results.length / size));
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(params.get('page')) || 1)));
  const start = (page - 1) * size;
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (key !== 'page') next.delete('page');
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: key === 'q' });
    if (key === 'page') {
      resultsTop.current?.scrollIntoView();
      resultsTop.current?.focus({ preventScroll: true });
    }
  };
  return (
    <div className="pb-20">
      <PageHeader
        title="Exercise library"
        badge="Practice at your pace"
        subtitle={
          (all.length - guided).toLocaleString('en-US') +
          ' individual movements and ' +
          guided.toLocaleString('en-US') +
          ' guided pairs. Save your favorites in this browser.'
        }
      />
      <div className="section-padding">
        <div className="flex gap-2 sm:gap-4">
          <label className="flex-1 min-w-0 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" />
            <input
              type="search"
              aria-label="Search exercises"
              className="input-field pl-11"
              placeholder="Search"
              value={search}
              onChange={(e) => update('q', e.target.value)}
            />
          </label>
          <button
            aria-label="Filters"
            aria-expanded={filters}
            onClick={() => setFilters(!filters)}
            className="btn-secondary px-3 sm:px-5"
          >
            <SlidersHorizontal size={18} />
            <span className="hidden sm:inline">Filters</span>
            {activeFilters.length > 0 && <span className="text-xs font-semibold">{activeFilters.length}</span>}
          </button>
          <button
            aria-label="Saved only"
            aria-pressed={saved}
            onClick={() => update('saved', saved ? '' : '1')}
            className="btn-secondary aria-pressed:bg-sage-100 px-3 sm:px-5"
          >
            <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">Saved</span>
          </button>
        </div>
        {filters && (
          <div className="glass p-4 my-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
            {options.map(([key, label, choices]) => (
              <label className="min-w-0" key={key}>
                {label}
                <select
                  className="input-field mt-1"
                  value={params.get(key) || ''}
                  onChange={(e) => update(key, e.target.value)}
                >
                  <option value="">All</option>
                  {choices.map((c) => (
                    <option value={c} key={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <label>
              Duration
              <select
                className="input-field mt-1"
                value={maxDuration || ''}
                onChange={(e) => update('maxDuration', e.target.value)}
              >
                <option value="">Any length</option>
                {[1, 2, 5].map((n) => (
                  <option value={n * 60} key={n}>
                    Up to {n} min
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        {!filters && activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {activeFilters.map(({ key, label, value }) => (
              <button
                key={key}
                type="button"
                className="inline-flex gap-2 items-center rounded-full px-3 py-2 bg-sage-100 text-sage-800 text-sm hover:bg-sage-200"
                aria-label={'Remove ' + label.toLowerCase() + ' filter ' + value}
                onClick={() => update(key, '')}
              >
                {value}
                <X size={14} />
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap py-4 text-sm">
          {[
            ['', 'All'],
            ['single', 'Movements'],
            ['sequence', 'Guided pairs'],
          ].map(([key, label]) => (
            <button
              key={label}
              aria-pressed={(kind || '') === key}
              onClick={() => update('kind', key)}
              className="rounded-full px-3 py-2 aria-pressed:bg-sage-800 aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
          {params.size > 0 && (
            <button className="ml-auto text-sage-700 underline" onClick={() => setParams({})}>
              Clear all
            </button>
          )}
        </div>
        <div
          ref={resultsTop}
          tabIndex={-1}
          className="flex justify-between flex-wrap gap-3 text-sm text-ink-500 mb-4 py-2 focus:outline-none"
        >
          <span role="status">
            {results.length
              ? String(start + 1) +
                '–' +
                Math.min(start + size, results.length) +
                ' of ' +
                results.length.toLocaleString('en-US')
              : 'No results'}
            {saved ? ' saved' : ''}
          </span>
          <a className="underline text-sage-700" href="/sitemap">
            Exercise index
          </a>
        </div>
        {!results.length ? (
          <EmptyState
            title={saved ? 'No matching favorites' : 'No matches'}
            message={
              saved
                ? 'Open a movement and select its heart to save it.'
                : 'Try another phrase or clear the filters.'
            }
          />
        ) : (
          <>
            <div className="exercise-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.slice(start, start + size).map((ex) => (
                <ExerciseCard exercise={ex} key={ex.id} />
              ))}
            </div>
            {pages > 1 && (
              <nav
                aria-label="Exercise pages"
                className="flex items-center flex-wrap justify-center gap-3 mt-8 text-sm"
              >
                <button
                  className="btn-secondary px-3"
                  disabled={page <= 1}
                  aria-label="Previous page"
                  onClick={() => update('page', String(page - 1))}
                >
                  <ArrowLeft size={18} />
                </button>
                <label>
                  Page{' '}
                  <select
                    className="rounded-lg border bg-white p-2"
                    value={page}
                    onChange={(e) => update('page', e.target.value)}
                  >
                    {Array.from({ length: pages }, (_, i) => (
                      <option key={i + 1}>{i + 1}</option>
                    ))}
                  </select>{' '}
                  of {pages}
                </label>
                <button
                  className="btn-secondary px-3"
                  disabled={page === pages}
                  aria-label="Next page"
                  onClick={() => update('page', String(page + 1))}
                >
                  <ArrowRight size={18} />
                </button>
              </nav>
            )}
          </>
        )}
        <nav aria-label="Browse practices by type" className="mt-10 border-t pt-6">
          <h2 className="font-display text-2xl mb-4">Browse practices by type</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 text-sm text-sage-800">
            {Object.entries({
              yoga: 'Yoga poses', breathing: 'Breathing', meditation: 'Meditation',
              'chair-sequence': 'Chair sequences', 'standing-sequence': 'Standing sequences',
              'supine-sequence': 'Lying down', 'tabletop-sequence': 'Tabletop sequences',
              'movement-break': 'Movement breaks', mobility: 'Mobility', posture: 'Posture',
              recovery: 'Recovery', strength: 'Strength',
            }).map(([key, label]) => (
              <a key={key} href={'/sitemap/' + key + '-1'} className="py-3 underline underline-offset-4">{label}</a>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
