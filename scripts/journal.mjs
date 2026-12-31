import { daylightStories } from './daylight.mjs';
import { workshops } from './workshops.mjs';
import { readFile, writeFile, readdir } from 'node:fs/promises';

const safe = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (href, title) => '<a href="' + safe(href) + '">' + safe(title) + '</a>';
const header =
  '<a class="skip" href="#read">Skip to reading</a><header><a class="brand" href="/"><img src="/lotus.svg" width="34" height="34" alt="">GlobalYogaCourse</a><nav><a href="/blog">Journal</a><a href="/courses">Courses</a><a class="action" href="/exercises">Practice →</a></nav></header>';
const footer =
  '<footer><a href="/">GlobalYogaCourse</a><a href="/yoga-for">Before class</a><a href="/sitemap">Site map</a></footer>';
const series = [
  ['practice', 'Everyday India'],
  ['tool', 'Planning'],
  ['comparison', 'Comparisons'],
  ['reader', 'Getting started'],
];
const pictures = [
  [
    'courseFoundations',
    'studioPractice',
    'meditationIndoor',
    'studioBright',
    'studioGroup',
    'breathingIndoor',
    'heroMeditation',
    'studioCalm',
  ],
  [
    'warriorPose',
    'meditationGarden',
    'studioPractice',
    'meditationNature',
    'studioPoses',
    'studioGroup',
    'yogaOutdoor',
    'heroRiver',
  ],
  [
    'studioGroupPoses',
    'studioPractice',
    'studioDownDog',
    'warriorTwilight',
    'studioCalm',
    'warriorBeach',
    'meditationIndoor',
    'studioPoses',
    'studioBright',
    'studioGroup',
    'yogaOutdoor',
    'yogaMeadow',
  ],
  [
    'yogaMeadow',
    'studioBright',
    'studioGroup',
    'meditationGarden',
    'yogaOutdoor',
    'warriorTwilight',
    'breathingIndoor',
    'studioPoses',
    'studioSpacious',
    'meditationNature',
    'studioPractice',
    'courseFoundations',
  ],
];
export async function publishJournal({ save, base, exercises, images, noteFor, stations, parseMovements }) {
  const stories = [];
  for (const [i, [key, group]] of series.entries()) {
    const items = JSON.parse((await readFile('src/data/' + key + 'Stories.json', 'utf8')).replace(/^\uFEFF/, ''));
    for (const [j, s] of items.entries()) {
      const picture = images[pictures[i][j]];
      if (
        !picture ||
        !s.keywords?.length ||
        !s.sections?.length ||
        !s.links?.length ||
        s.sources?.some((t) => !t.url.startsWith('https://'))
      )
        throw Error('Review article ' + s.slug);
      const words = s.sections
        .flatMap((t) => t.paragraphs)
        .join(' ')
        .trim()
        .split(/\s+/).length;
      stories.push({ ...s, group, picture, path: '/blog/' + s.slug, minutes: Math.ceil(words / 205) });
    }
  }
  const collections = [
    [
      '/blog-index/cities',
      'Local yoga guides',
      daylightStories(images),
      'Compare sunrise, sunset and class times by city.',
    ],
    [
      '/blog-index/workshops',
      'Movement workshops',
      await workshops({ stations, parseMovements, images }),
      'Explore technique, common mistakes and practical adjustments.',
    ],
  ];
  const moreArticles = [];
  for (const [path, title, items, summary] of collections) {
    const groups = new Map();
    for (const s of items) {
      const words = s.sections
        .flatMap((t) => t.paragraphs)
        .join(' ')
        .trim()
        .split(/\s+/).length;
      if (!s.picture || words < 300 || !s.keywords.length || !s.links.length)
        throw Error('Review ' + s.slug + ' ' + words);
      s.minutes = Math.ceil(words / 205);
      s.path = '/blog/' + s.slug;
      s.archive = path;
      s.archiveName = title;
      s.words = words;
      const key = s.visual ? s.topic.split(' · ')[1] : s.topic;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(s);
      moreArticles.push(s);
    }
    const contents = [...groups]
      .sort(([a], [b]) => (a === 'India' ? -1 : b === 'India' ? 1 : a.localeCompare(b, 'en')))
      .map(
        ([label, entries]) =>
          '<section><h2>' +
          safe(label) +
          '</h2><ul>' +
          entries
            .sort((a, b) => (a.visual ? a.topic : a.title).localeCompare(b.visual ? b.topic : b.title, 'en'))
            .map((s) => '<li>' + link(s.path, s.visual ? s.topic.split(' · ')[0] : s.title) + '</li>')
            .join('') +
          '</ul></section>',
      )
      .join('');
    await save(
      path,
      { title: title + ' | GlobalYogaCourse journal', summary, url: base + path },
      header +
        '<main id="read" class="archive"><a href="/blog">← Practice journal</a><h1>' +
        title +
        '</h1><p>' +
        items.length +
        ' articles. ' +
        summary +
        '</p><label hidden>Find an article<input type="search" placeholder="Search by ' +
        (path.endsWith('cities') ? 'city or country' : 'topic or movement') +
        '"></label><p role="status"></p>' +
        contents +
        '</main>' +
        footer +
        '<script src="/archive.js" defer></script>',
      true,
    );
  }
  const all = [...stories, ...moreArticles];
  if (new Set(moreArticles.map((s) => s.keywords[0].toLowerCase())).size !== moreArticles.length)
    throw Error('Repeated primary keyword');
  if (new Set(moreArticles.map((s) => s.summary)).size !== moreArticles.length) throw Error('Repeated summary');
  await writeFile(
    'dist/article-index.json',
    JSON.stringify(moreArticles.map((s) => [s.slug, s.title, s.topic, s.keywords.join(' ')])),
  );
  const shelves =
    '<div class="shelves">' +
    collections
      .map(
        ([path, title, items, summary]) =>
          '<a href="' +
          path +
          '"><span class="meta">' +
          items.length +
          ' articles</span><h2>' +
          title +
          ' ↗</h2><span>' +
          summary +
          '</span></a>',
      )
      .join('') +
    '</div>';
  const paths = new Set([...all.map((s) => s.path), ...exercises.map((e) => '/exercise/' + e.id)]);
  for (const article of moreArticles) {
    for (const ref of article.links) if (!paths.has(ref.path)) throw Error('Broken article link ' + ref.path);
  }
  const assets = await readdir('dist/assets');
  const fonts = ['inter', 'fraunces'].map((f) => {
    const file = assets.find((n) => n.startsWith(f + '-latin-wght-normal-') && n.endsWith('.woff2'));
    if (!file) throw Error('Missing ' + f);
    return (
      '@font-face{font-family:' +
      f +
      ';font-weight:100 900;font-display:swap;src:url("/assets/' +
      file +
      '") format("woff2")}'
    );
  });
  await writeFile('dist/journal.css', fonts.join('') + (await readFile('public/journal.css', 'utf8')));
  const index = exercises.map((e) => [
    e.id,
    e.name,
    e.difficulty,
    [...new Set([...e.tags, ...e.goals, ...e.targetAreas])].join(' '),
  ]);
  await writeFile('dist/practice-index.json', JSON.stringify(index));
  await writeFile(
    'dist/practice-notes.json',
    JSON.stringify(
      exercises.map((e) => {
        const { title, prompt } = noteFor(e);
        return [title, prompt];
      }),
    ),
  );
  const byline = (s) => '<span class="meta">' + safe(s.topic) + ' · ' + s.minutes + ' min read</span>';
  const cover = (s) =>
    '<img class="cover" fetchpriority="high" width="940" height="650" src="' + safe(s.picture) + '" alt="">';
  const card = (s, i) =>
    '<a class="card ' +
    (i === 0 ? 'lead' : '') +
    '" href="' +
    s.path +
    '" data-series="' +
    safe(s.group) +
    '" data-search="' +
    safe(s.keywords.join(' ')) +
    '">' +
    (i === 0 ? cover(s) : '') +
    '<div>' +
    byline(s) +
    '<h2>' +
    safe(s.title) +
    '</h2><p>' +
    safe(s.summary) +
    '</p><span class="read">Read article ↗</span></div></a>';
  await save(
    '/blog',
    {
      title: 'Yoga blog | Home practice in India, classes and routines',
      summary:
        'Read practical guides to yoga at home in India. Compare class styles, plan a short routine and explore movement notes by pose, equipment or body area.',
      url: base + '/blog',
      image: stories[0].picture,
      schema: {
        '@type': 'Blog',
        blogPost: stories.map((s) => ({ '@type': 'BlogPosting', headline: s.title, url: base + s.path })),
      },
    },
    header +
      '<main id="read"><section class="intro"><div><span class="meta">Yoga blog · ' +
      all.length.toLocaleString('en-US') +
      ' articles</span><h1>The practice journal</h1><p>Ideas for the space you have and the time you can spare.</p></div><label hidden for="query">Search articles and ' +
      index.length.toLocaleString('en-US') +
      ' practice guides<input type="search" placeholder="Try Mumbai, Tadasana or chair" id="query"></label></section>' +
      shelves +
      '<div id="filters" hidden><button aria-pressed="true">All topics</button>' +
      series.map(([, title]) => '<button aria-pressed="false">' + title + '</button>').join('') +
      '<button aria-pressed="false" id="notes">Practice notes</button></div><p id="status" role="status"></p><section id="articles" hidden><h2>From the collections</h2><div></div><button>More articles</button></section><section id="matches" hidden><h2>Practice guides</h2><div id="results"></div><button id="more">Show more guides</button></section><div class="grid">' +
      stories.map(card).join('') +
      '</div><aside><h2>From the library</h2><p>Browse step-by-step exercises and two-movement sequences with practice notes.</p>' +
      link('/exercises', 'Find a guide →') +
      link('/yoga-for', 'Questions to ask before class →') +
      '</aside></main>' +
      footer +
      '<script src="/journal.js" defer></script>',
    true,
  );
  for (const s of all) {
    const similar = (s.archive ? moreArticles.filter((t) => s.archive === t.archive) : stories)
      .filter((t) => t !== s && !s.links.some((l) => l.path === t.path))
      .map((t) => ({
        t,
        score:
          (s.visual && t.topic.split(' · ')[1] === s.topic.split(' · ')[1] ? 4 : 0) +
          (s.recommendations?.includes(t.path) ? 10 : 0) +
          (t.topic === s.topic ? 5 : 0) +
          (t.group === s.group ? 2 : 0) +
          t.links.filter((a) => s.links.some((b) => a.path === b.path)).length +
          t.keywords.filter((k) => s.keywords.includes(k)).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    const sources = s.sources?.length
      ? '<section class="sources"><h2>Further reading</h2>' +
        s.sources.map((t) => link(t.url, t.label)).join('') +
        '</section>'
      : '';
    const content = s.sections
      .map(
        (t) =>
          '<h2>' +
          safe(t.heading) +
          '</h2>' +
          t.paragraphs.map((p) => '<p>' + safe(p) + '</p>').join('') +
          (t.extra || ''),
      )
      .join('');
    await save(
      s.path,
      {
        solar: Boolean(s.visual),
        title: s.title + ' | GlobalYogaCourse',
        summary: s.summary,
        url: base + s.path,
        image: s.picture,
        schema: {
          '@type': 'BlogPosting',
          headline: s.title,
          wordCount: s.words,
          isPartOf: { '@type': 'Blog', url: base + '/blog' },
          mainEntityOfPage: base + s.path,
          articleSection: s.topic,
          keywords: s.keywords,
          image: s.picture,
          publisher: { '@type': 'Organization', name: 'GlobalYogaCourse', url: base + '/' },
          citation: s.sources?.map((t) => t.url),
        },
      },
      header +
        '<main id="read"><article><div class="opening"><div>' +
        link(s.archive || '/blog', '← ' + (s.archiveName || 'Practice journal')) +
        '<span class="meta">' +
        safe(s.group) +
        ' / ' +
        safe(s.topic) +
        ' · ' +
        s.minutes +
        ' min read</span><h1>' +
        safe(s.title) +
        '</h1><p>' +
        safe(s.summary) +
        '</p></div>' +
        (s.visual || cover(s)) +
        '</div><div class="prose">' +
        content +
        sources +
        '<aside><h2>Explore the practice</h2>' +
        s.links.map((t) => link(t.path, t.label)).join('') +
        '</aside></div></article><section class="next"><h2>Keep reading</h2><div>' +
        similar.map(({ t }) => link(t.path, t.title)).join('') +
        '</div></section></main>' +
        footer,
      true,
    );
  }
  console.log('Journal articles', all.length);
  return [...collections.map(([path, title]) => [path, title]), ...stories.map((s) => [s.path, s.title])];
}
