import { PageHeader, Disclaimer } from '@/components/Shared';
import { Activity, Brain, Heart, Globe, Zap, Eye } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="pb-20">
      <PageHeader
        title="About GlobalYogaCourse"
        subtitle="An intelligent global wellness platform for movement, yoga, recovery, mindfulness, and everyday wellness."
        badge="About"
      />
      <div className="section-padding space-y-8 max-w-3xl">
        <div className="glass p-6">
          <h2 className="font-display text-xl font-bold text-ink-800 mb-3">Our Mission</h2>
          <p className="text-ink-600 text-sm leading-relaxed">
            We built GlobalYogaCourse to put a short yoga practice within reach, whether you have a full morning
            or a few minutes between tasks.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              icon: Brain,
              title: 'Personal planning',
              desc: 'Use your time, energy and goals to plan a practice.',
            },
            {
              icon: Eye,
              title: 'Movement Education',
              desc: 'Explore movement patterns with illustrative diagrams and step-by-step instructions.',
            },
            {
              icon: Heart,
              title: 'Accessibility',
              desc: 'Free tools with no sign-up required. Premium courses for deeper learning.',
            },
            {
              icon: Globe,
              title: 'Global Wellness',
              desc: 'Explore mobility, breathing and meditation alongside traditional yoga.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card p-5">
                <div className="p-3 rounded-xl bg-sage-50 w-fit mb-3">
                  <Icon className="w-5 h-5 text-sage-700" />
                </div>
                <h3 className="font-display font-semibold text-ink-800 mb-1">{item.title}</h3>
                <p className="text-sm text-ink-500">{item.desc}</p>
              </div>
            );
          })}
        </div>
        <div className="glass p-6">
          <h2 className="font-display text-xl font-bold text-ink-800 mb-3">Wellness Philosophy</h2>
          <p className="text-ink-600 text-sm leading-relaxed">
            Choose an activity, record how it felt and use that feedback to decide what you want to try next.
          </p>
        </div>
        <div className="glass p-6">
          <h2 className="font-display text-xl font-bold text-ink-800 mb-3">AI Transparency</h2>
          <p className="text-ink-600 text-sm leading-relaxed">
            These tools use rules and your own answers to suggest practices. There is no live AI or professional
            review. Your saved routines, history and feedback stay in this browser. Clearing its site data will
            erase those records.
          </p>
        </div>
        <Disclaimer />
      </div>
    </div>
  );
}
