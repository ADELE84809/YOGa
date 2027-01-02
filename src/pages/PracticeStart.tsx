import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { starts } from '@/data/starts';

export function PracticeStart({ group }: { group: typeof starts[number] }) {
  return (
    <div className="section-padding pt-24 sm:pt-32 pb-16 text-[#163e33]">
      <Link to="/" className="underline underline-offset-4">← Home</Link>
      <section className="rounded-3xl bg-[#e8eee5] p-6 md:p-12 mt-6">
        <p className="studio-label">Free practice · Two minutes each</p>
        <h1 className="font-display text-4xl sm:text-5xl max-w-3xl mt-4 tracking-tight">{group.title}</h1>
        <p className="text-lg leading-relaxed max-w-2xl mt-5">{group.summary}</p>
      </section>
      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 my-10 lg:my-14">
        <section>
          <h2 className="font-display text-3xl mb-4">{group.question}</h2>
          <p className="leading-7">{group.answer}</p>
        </section>
        <section aria-label="Choose one practice" className="divide-y border-y border-sage-200">
          {group.items.map(([id,title,note]) => (
            <Link key={id} className="flex items-center justify-between gap-3 py-5 hover:bg-sage-50" to={'/exercise/'+id}>
              <div><h2 className="font-display text-2xl">{title}</h2>
                <p className="mt-1 leading-6 text-sm">{note}</p></div>
              <ArrowUpRight className="shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </section>
      </div>
      <section className="max-w-3xl">
        <h2 className="font-display text-3xl">After your practice</h2>
        <p className="leading-7 mt-3">{group.next}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-4 mt-5 underline underline-offset-4">
          <Link to="/exercises?saved=1">Saved practices</Link>
          <Link to="/meditation-studio">Meditation timer</Link>
          <Link to="/exercises">Exercise library</Link>
        </div>
      </section>
      <nav aria-label="Other practice collections" className="flex gap-3 flex-wrap mt-10">
        {starts.filter(item => item.slug !== group.slug).map(item =>
          <Link className="btn-secondary" key={item.slug} to={'/'+item.slug}>{item.label}</Link>)}
      </nav>
    </div>
  );
}
