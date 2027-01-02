import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sun, Wind, CalendarDays, Moon, Flower2 } from 'lucide-react';
import { images } from '@/data/images';
import { starts } from '@/data/starts';

const paths = [
  {
    url: '/exercises?category=Yoga',
    photo: images.warriorBeach,
    title: 'Yoga',
    text: 'Standing poses and short flows',
  },
  {
    url: '/meditation-studio',
    photo: images.meditationGarden,
    title: 'Meditation',
    text: 'A guided pause with a timer',
  },
  {
    url: '/exercises?category=Mobility',
    photo: images.studioGroupPoses,
    title: 'Mobility',
    text: 'Explore your range of motion',
  },
];
const articles = [
  {
    url: '/blog/yoga-in-a-small-indian-flat',
    photo: images.courseFoundations,
    title: 'How to make space for yoga in a small flat',
    label: 'At home',
  },
  {
    url: '/blog/mumbai-monsoon-yoga-setup',
    photo: images.studioPractice,
    title: 'A monsoon yoga setup for a Mumbai flat',
    label: 'Seasonal practice',
  },
  {
    url: '/blog/study-breaks-during-exams',
    photo: images.meditationIndoor,
    title: 'How to take a movement break between exam papers',
    label: 'Student life',
  },
];
const tools = [
  {
    url: '/ai-yoga-coach',
    icon: Sun,
    title: 'Practice planner',
    text: 'Choose a goal and how much time you have.',
  },
  {
    url: '/breathing-lab',
    icon: Wind,
    title: 'Breathing room',
    text: 'Follow a visual rhythm at a comfortable pace.',
  },
  {
    url: '/routine-builder',
    icon: CalendarDays,
    title: 'Daily routine',
    text: 'Save a sequence to return to on this device.',
  },
  {
    url: '/sleep-studio',
    icon: Moon,
    title: 'Evening practice',
    text: 'Wind down with a quiet end to your day.',
  },
];

function Photo({ src, hero = false, wide = false }: { src: string; hero?: boolean; wide?: boolean }) {
  const url = (w: number) => src.replace(/w=\d+/, 'w=' + w);
  return (
    <img
      alt=""
      src={url(hero ? 980 : 550)}
      srcSet={[420, 660, 980, 1280].map((w) => url(w) + ' ' + w + 'w').join(', ')}
      sizes={
        hero || wide
          ? '(min-width:1280px) 640px, (min-width:768px) 50vw, 100vw'
          : '(min-width:1280px) 405px, (min-width:640px) 33vw, 100vw'
      }
      width={960}
      height={800}
      decoding="async"
      loading={hero ? 'eager' : 'lazy'}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
    />
  );
}

export function HomePage() {
  return (
    <>
      <div className="section-padding pt-[88px] sm:pt-[100px] pb-14">
        <section className="relative grid md:grid-cols-[1.02fr_1fr] rounded-[28px] overflow-hidden bg-[#e8eee5] text-[#163e33]">
          <div className="py-9 px-6 sm:px-10 md:px-8 md:py-14 lg:px-14 lg:py-20">
            <p className="studio-label flex gap-2 items-center">
              <Sun size={17} /> Yoga &amp; movement
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.7rem)] tracking-[-.045em] leading-[1.04] mt-6 mb-5">
              Yoga at home,{' '}
              <em className="text-[#456e48]">at your pace.</em>
            </h1>
            <p className="text-base lg:text-lg leading-relaxed text-[#446055] max-w-[25rem]">
              Choose a free two-minute practice, read the steps and start the timer. No account needed.
            </p>
            <div className="flex flex-wrap items-center gap-5 mt-7">
              <Link to="/beginner-yoga-at-home" className="btn-primary text-sm">
                Start with a pose <ArrowRight size={17} />
              </Link>
              <Link
                to="/exercises"
                className="text-sm font-semibold underline underline-offset-4"
              >
                Browse exercises
              </Link>
              <Link className="text-sm font-semibold underline underline-offset-4" to="/meditation-studio?group=plan">
                Meditate with friends
              </Link>
            </div>
          </div>
          <div className="relative aspect-[1.55] md:aspect-auto bg-sage-100">
            <Photo src={images.heroMeditation} hero />
          </div>
        </section>
        <nav aria-label="Quick practice guides" className="flex flex-wrap gap-2 mt-5">
          {starts.map(group => <Link key={group.slug} to={'/'+group.slug} className="btn-secondary text-sm">{group.label}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}
        </nav>
        <section className="mt-14 sm:mt-20">
          <div className="flex flex-wrap justify-between items-end mb-6 gap-4">
            <div>
              <p className="studio-label text-sage-700">Practice library</p>
              <h2 className="text-3xl lg:text-[40px] tracking-tight font-display mt-3 text-[#163e33]">
                Where would you like to start?
              </h2>
            </div>
            <Link to="/exercises" className="inline-flex text-sm items-center gap-2 font-medium text-[#1e5946]">
              All exercises <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {paths.map((p) => (
              <Link key={p.url} to={p.url} className="group">
                <div className="aspect-[1.55] relative rounded-2xl overflow-hidden bg-sage-100">
                  <Photo src={p.photo} />
                </div>
                <h3 className="flex justify-between items-center mt-4 font-display text-2xl text-[#163e33]">
                  {p.title}
                  <ArrowUpRight size={19} />
                </h3>
                <p className="text-ink-500 mt-1 text-sm">{p.text}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="grid md:grid-cols-2 items-center mt-16 sm:mt-24 gap-8 md:gap-16">
          <div className="relative aspect-[1.55] md:aspect-auto md:h-full rounded-2xl overflow-hidden bg-sage-100">
            <Photo src={images.studioBright} wide />
          </div>
          <div className="md:py-6">
            <p className="studio-label text-sage-700">Free practice tools</p>
            <h2 className="text-3xl lg:text-[40px] tracking-tight font-display text-[#163e33] mt-4 mb-6">
              Make it a routine.
            </h2>
            {tools.map(({ url, icon: Icon, title, text }) => (
              <Link
                key={url}
                to={url}
                className="flex gap-4 items-center py-5 border-t border-sage-200 hover:text-sage-700"
              >
                <Icon strokeWidth={1.5} size={23} className="text-sage-700 shrink-0" />
                <span className="flex-1">
                  <strong className="font-medium">{title}</strong>
                  <span className="block text-ink-500 text-sm mt-1">{text}</span>
                </span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <Link to="/ai-tools" className="btn-secondary mt-4 text-sm">
              Browse practice tools <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <section aria-labelledby="reads" className="mt-16 sm:mt-24 pt-9 border-t border-sage-200">
          <div className="flex flex-wrap gap-4 items-end justify-between mb-7">
            <div>
              <p className="studio-label text-sage-700">From the blog</p>
              <h2
                id="reads"
                className="text-3xl lg:text-[40px] tracking-tight font-display mt-3 text-[#163e33]"
              >
                Yoga in everyday spaces
              </h2>
            </div>
            <a
              className="inline-flex text-sm items-center gap-2 font-medium text-[#1e5946] hover:underline"
              href="/blog"
            >
              All articles <ArrowRight size={16} aria-hidden />
            </a>
          </div>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {articles.map(({ url, photo, title, label }, i) => (
              <a
                key={url}
                href={url}
                className={
                  i === 0
                    ? 'group grid row-span-2 rounded-2xl overflow-hidden bg-sand-100'
                    : 'group flex items-center gap-4 sm:gap-6 py-3 last:border-t last:border-sage-200 last:pt-6'
                }
              >
                <div
                  className={
                    i === 0
                      ? 'relative aspect-[2.3] bg-sage-100'
                      : 'relative w-1/4 aspect-square rounded-xl overflow-hidden bg-sage-100 shrink-0'
                  }
                >
                  <Photo src={photo} wide={i === 0} />
                </div>
                <div className={i === 0 ? 'p-5 sm:p-7' : 'flex-1'}>
                  <p className="studio-label text-[#855735]">{label}</p>
                  <h3
                    className={
                      i === 0
                        ? 'font-display text-balance tracking-tight leading-tight text-[#163e33] text-2xl lg:text-3xl mt-2 group-hover:underline underline-offset-4 decoration-1'
                        : 'font-display text-balance tracking-tight leading-tight text-[#163e33] text-xl lg:text-2xl mt-2 group-hover:underline underline-offset-4 decoration-1'
                    }
                  >
                    {title}
                  </h3>
                  {i === 0 && (
                    <span className="mt-4 text-sm inline-flex gap-2 items-center text-sage-700">
                      Read article <ArrowUpRight size={16} aria-hidden />
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
      <footer className="bg-[#173d33] text-white">
        <div className="section-padding flex gap-6 flex-wrap items-center justify-between py-10">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-xl">
            <Flower2 size={26} />
            GlobalYogaCourse
          </Link>
          <div className="flex flex-wrap text-sm gap-5">
            <Link to="/courses">Courses</Link>
            <a href="/blog">Blog</a>
            <Link to="/about">About</Link>
            <Link to="/wellness-os">My practice</Link>
            <a href="/sitemap">Site map</a>
          </div>
        </div>
      </footer>
    </>
  );
}
