import { courses } from '@/data/courses';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/Shared';
import { aiTools, ToolCard } from '@/data/aiTools';

const labels: Record<string, { name: string; desc: string }> = {
  'ai-yoga-coach': { name: 'Yoga practice planner', desc: 'Choose practice days and explore a weekly plan.' },
  'globalyoga-ai': {
    name: 'Practice recommendations',
    desc: 'Find exercises based on your saved preferences.',
  },
  'posture-lab': { name: 'Posture check-in', desc: 'Review your desk setup and movement habits.' },
  'movement-visualizer': {
    name: 'Movement visualizer',
    desc: 'Follow exercise cues alongside an illustrative sketch.',
  },
};

export function AIToolsPage() {
  return (
    <div className="pb-20">
      <PageHeader
        title="Practice tools"
        subtitle="Plan a session, choose a breathing exercise or review your practice. Suggestions use your answers and saved activity."
        badge="GlobalYogaCourse"
      />
      <div className="section-padding">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiTools.map((tool) => (
            <ToolCard key={tool.id} tool={labels[tool.id] ? { ...tool, ...labels[tool.id] } : tool} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProgramsPage() {
  return (
    <div className="pb-20">
      <PageHeader title="Programs" subtitle="Structured wellness programs and courses." badge="Programs" />
      <div className="section-padding space-y-6">
        {courses.map((c) => (
          <Link key={c.id} to={'/courses/' + c.id} className="glass-card p-6 block">
            <h2 className="font-display text-xl font-bold text-ink-800 mb-2">{c.title}</h2>
            <p className="text-ink-400 text-sm mb-4">{c.subtitle}</p>
            <p className="text-sage-700">
              {c.duration} · {c.audience} · Preview curriculum
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
