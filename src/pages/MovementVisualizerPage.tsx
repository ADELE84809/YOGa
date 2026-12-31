import { useState } from 'react';
import { PageHeader, DemoModeBadge } from '@/components/Shared';
import { ExerciseViewer } from '@/components/ExerciseViewer';
import { filterExercises } from '@/services/exerciseService';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';

export function MovementVisualizerPage() {
  const [params, setParams] = useSearchParams();
  const exercises = filterExercises({ kind: 'single' }).filter(
    (e) =>
      !e.subcategory.includes('preview') && !['Breathing', 'Meditation', 'Mindfulness'].includes(e.category),
  );
  const selected = exercises.find((ex) => ex.id === params.get('exercise')) || exercises[0];
  const setSelected = (ex: typeof selected) => setParams({ exercise: ex.id }, { replace: true });
  const [search, setSearch] = useState('');
  const [highlightedArea, setHighlightedArea] = useState<string>('');

  const filtered = search
    ? exercises.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())).slice(0, 20)
    : exercises.slice(0, 20);
  const bodyAreas = [
    'Head',
    'Neck',
    'Shoulders',
    'Arms',
    'Chest',
    'Upper Back',
    'Lower Back',
    'Core',
    'Hips',
    'Glutes',
    'Thighs',
    'Knees',
    'Calves',
    'Ankles',
    'Feet',
  ];

  return (
    <div className="pb-20">
      <PageHeader
        title="Movement Visualizer"
        subtitle="Explore a simplified diagram alongside written cues. The sketch is a visual aid and cannot check your form."
        badge="Signature Feature"
      />
      <div className="section-padding">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-display mb-4">{selected.name}</h2>
            <ExerciseViewer key={selected.id} exercise={selected} visualize />
            <Link to={'/exercise/' + selected.id} className="mt-4 inline-block text-sage-700 underline">
              View full instructions
            </Link>
          </div>
          <div className="space-y-4">
            <div>
              <div className="relative mb-3">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search movements..."
                  aria-label="Search movements"
                  className="input-field pl-11 text-sm"
                />
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto scrollbar-hide">
                {!filtered.length && <p>No movements match this search.</p>}
                {filtered.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setSelected(ex)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${selected.id === ex.id ? 'bg-sage-500/10 border border-sage-300' : 'glass-card'}`}
                  >
                    <span className="text-sm text-ink-800">{ex.name}</span>
                    <span className="text-xs text-ink-300 block">{ex.category}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-ink-400 mb-2">Browse by body area</h4>
              <div className="flex flex-wrap gap-1.5">
                {bodyAreas.map((area) => (
                  <button
                    key={area}
                    onClick={() => setHighlightedArea(highlightedArea === area ? '' : area)}
                    className={`px-2 py-1 rounded-md text-xs transition-colors ${highlightedArea === area ? 'bg-ocean-400/20 text-ocean-600' : 'glass-card text-ink-400'}`}
                  >
                    {area}
                  </button>
                ))}
              </div>
              {highlightedArea && (
                <div className="mt-3 glass-card p-3">
                  <p className="text-xs text-ink-500">Exercises targeting {highlightedArea}:</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {exercises
                      .filter((e) => e.targetAreas.includes(highlightedArea as any))
                      .slice(0, 5)
                      .map((ex) => (
                        <button
                          key={ex.id}
                          onClick={() => setSelected(ex)}
                          className="text-xs text-sage-700 hover:underline"
                        >
                          {ex.name}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-8">
          <DemoModeBadge />
        </div>
      </div>
    </div>
  );
}
