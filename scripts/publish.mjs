import { publishJournal } from './journal.mjs';
import { publishChoices } from './choices.mjs';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const require = createRequire(import.meta.url);
// Both the React pages and standalone journal pages need the same browser entry.
await build({
  stdin: {
    contents: `import { inject } from '@vercel/analytics';
      inject({mode: 'production'}, clientConfig);`,
    resolveDir: process.cwd(),
  },
  define: {
    clientConfig: JSON.stringify(process.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG ||
      process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG || ''),
  },
  outfile: 'dist/web-analytics.js',
  bundle: true,
  minify: true,
});
await build({
  entryPoints: ['scripts/routes.tsx'],
  outfile: 'dist-ssr/routes.cjs',
  bundle: true,
  platform: 'node',
  packages: 'external',
  tsconfig: 'tsconfig.app.json',
  jsx: 'automatic',
  alias: { '@': './src' },
});
const {
  fixed,
  base,
  describe,
  renderPage,
  courses,
  exercises,
  images,
  stations,
  parseMovements,
  renderNote,
  starts,
  collectionFor,
  noteFor,
} = require('../dist-ssr/routes.cjs');
const shell = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const warm = new Map();
for (const [route, page] of Object.entries({
  '/': 'HomePage',
  '/exercises': 'ExerciseLibraryPage',
  '/exercise/': 'ExerciseDetailPage',
  '/courses': 'CoursePages',
})) {
  const resources = new Set();
  function add(key) {
    if (resources.has(key) || key === 'index.html') return;
    resources.add(key);
    for (const dep of manifest[key].imports || []) add(dep);
  }
  add('src/pages/' + page + '.tsx');
  warm.set(
    route,
    [...resources]
      .map((key) => '<link rel="modulepreload" crossorigin href="/' + manifest[key].file + '">')
      .join(''),
  );
}
const esc = (v) =>
  String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const a = (path, label) => '<a href="' + esc(path) + '">' + esc(label) + '</a>';
const list = (rows) => '<ul>' + rows.map(([path, name]) => '<li>' + a(path, name) + '</li>').join('') + '</ul>';
const directoryShell =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GlobalYogaCourse</title><link rel="icon" href="/lotus.svg"><link rel="stylesheet" href="/directory.css"></head><body><div id="root"></div></body></html>';
const layout = (html) =>
  '<header><a href="/" class="logo"><img src="/lotus.svg" width="34" height="34" alt="">GlobalYogaCourse</a>' +
  a('/exercises', 'Exercise library') +
  '</header><main>' +
  html +
  '</main>';
// Initialise the queue before the async container can run on either page template.
const analytics = `<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-59QN58ND"></script>`;
const adsense = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3887788320608127" crossorigin="anonymous"></script>';
const paths = new Set(),
  titles = new Set();
for (const dir of ['exercise', 'courses', 'sitemap', 'blog', 'blog-index'])
  await mkdir('dist/' + dir, { recursive: true });
async function save(path, meta, body, directory = false) {
  if (paths.has(path) || !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?$/.test(path) || meta.url !== base + path)
    throw Error('Invalid path ' + path);
  if (titles.has(meta.title)) throw Error('Duplicate title ' + meta.title);
  paths.add(path);
  titles.add(meta.title);
  const schema = {
    '@context': 'https://schema.org',
    '@type': path === '/' ? 'WebSite' : directory ? 'CollectionPage' : 'WebPage',
    name: meta.title,
    url: meta.url,
    description: meta.summary,
    ...meta.schema,
  };
  const head =
    (meta.solar ? '<link rel="stylesheet" href="/daylight.css">' : '') +
    '<title>' +
    esc(meta.title) +
    '</title><meta name="description" content="' +
    esc(meta.summary) +
    '"><link rel="canonical" href="' +
    meta.url +
    '"><meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:url" content="' +
    meta.url +
    '"><meta property="og:title" content="' +
    esc(meta.title) +
    '"><meta property="og:description" content="' +
    esc(meta.summary) +
    '"><meta property="og:type" content="' +
    (meta.schema?.['@type'] === 'BlogPosting' ? 'article' : 'website') +
    '">' +
    (meta.image
      ? '<meta property="og:image" content="' +
        esc(meta.image) +
        '"><meta name="twitter:card" content="summary_large_image">'
      : '') +
    '<script type="application/ld+json" data-schema>' +
    JSON.stringify(schema).replaceAll('<', '\\u003c') +
    '</script>';
  const html = (
    directory
      ? path.startsWith('/blog')
        ? directoryShell.replace('/directory.css', '/journal.css')
        : directoryShell
      : shell
  )
    .replace(/<meta charset="[^"]+"\s*\/?>/i, (charset) =>
      charset + analytics + adsense + '<script defer src="/web-analytics.js"></script>')
    .replace(
      '<title>GlobalYogaCourse</title>',
      () => head + (warm.get(path.startsWith('/exercise/') ? '/exercise/' : path) || ''),
    )
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  if (!html.includes('rel="canonical"') || !html.includes('<h1')) throw Error('Missing content ' + path);
  await writeFile(path === '/' ? 'dist/index.html' : 'dist' + path + '.html', html);
}
const main = Object.entries(fixed).map(([path, [title]]) => [path, title]);
for (const [path] of main) {
  console.log('Building', path);
  const group = starts.find(s => path === '/'+s.slug);
  const meta = describe(path);
  if (group) {
    meta.schema = {'@type':'CollectionPage', mainEntity:{'@type':'ItemList', itemListElement:group.items.map(([id,name],i)=>{
      const entry = exercises.find(e => e.id === id);
      if (!entry || entry.duration !== 120 || entry.difficulty !== 'Beginner') throw Error('Check practice '+id);
      return {'@type':'ListItem',position:i+1,name,url:base+'/exercise/'+id};
    })}};
  }
  await save(path, meta, renderPage(path));
}
const journal = await publishJournal({ save, base, exercises, images, noteFor, stations, parseMovements });
await publishChoices({ save, base });
main.push(['/blog', 'Practice journal'], ['/yoga-for', 'Questions to ask before class']);
for (const c of courses) {
  const path = '/courses/' + c.id;
  main.push([path, c.title]);
  await save(path, describe(path, undefined, c), renderPage(path));
}
// Pre-render the guide before the interactive timer and movement viewer load.
const byId = new Map(exercises.map((e) => [e.id, e]));
const groups = new Map(),
  queue = [];
for (const e of exercises) {
  const path = '/exercise/' + e.id,
    group = e.sequence ? e.subcategory : e.category;
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push([path, e.name]);
  const related = e.relatedExercises.map((id) => ['/exercise/' + id, byId.get(id).name]);
  const groupGuide = collectionFor(e.id);
  const body =
    '<main class="mx-auto max-w-3xl pt-24 px-6 pb-16"><a href="/exercises">← Exercise library</a><p class="mt-6">' +
    esc(e.category + ' · ' + e.difficulty + ' · ' + e.duration + ' sec') +
    '</p><h1 class="font-display text-4xl mt-3">' +
    esc(e.name) +
    '</h1><p class="mt-5">' +
    esc(e.instructions) +
    '</p><h2 class="text-xl mt-6">Instructions</h2><ol class="list-decimal space-y-3 pl-5 mt-4">' +
    e.steps.map((s) => '<li>' + esc(s) + '</li>').join('') +
    '</ol><p class="mt-6">' +
    esc(e.breathing) +
    '</p><p class="mt-4">' +
    esc(e.safetyNotes) +
    '</p>' +
    renderNote(e) +
    (groupGuide ? '<p>'+a('/'+groupGuide.slug,groupGuide.title)+'</p>' : '') +
    (related.length ? '<h2 class="text-xl mt-6">Related exercises</h2>' + list(related) : '') +
    '<p class="mt-6">' +
    a('/sitemap', 'All exercises') +
    '</p></main>';
  queue.push(save(path, describe(path, e), body));
  if (queue.length === 32) await Promise.all(queue.splice(0));
}
await Promise.all(queue);
const index = [],
  size = 100;
for (const [name, rows] of groups) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  rows.sort((a, b) => a[1].localeCompare(b[1], 'en'));
  const parts = Math.ceil(rows.length / size);
  for (let i = 0; i < parts; i++) {
    const page = (n) => '/sitemap/' + slug + '-' + (n + 1);
    const path = page(i),
      label = name + (parts > 1 ? ' · ' + (i + 1) + ' of ' + parts : '');
    const subset = rows.slice(i * size, (i + 1) * size);
    index.push([path, label + ' (' + subset.length + ')']);
    const title = label + ' | GlobalYogaCourse exercise index';
    const nav =
      '<nav>' +
      [
        i > 0 ? a(page(i - 1), '← Previous') : '',
        a('/sitemap', 'Full index'),
        i + 1 < parts ? a(page(i + 1), 'Next →') : '',
      ].join(' ') +
      '</nav>';
    await save(
      path,
      {
        url: base + path,
        title,
        summary: label + ' practice guides from ' + subset[0][1] + ' to ' + subset.at(-1)[1] + '.',
      },
      layout(nav + '<h1>' + esc(label) + '</h1>' +
        (parts > 1 ? '<details><summary>Browse ' + esc(name) + ' by name</summary>' +
          list(Array.from({length:parts}, (_, j) => [
            page(j), rows[j*size][1] + ' – ' + rows[Math.min((j+1)*size,rows.length)-1][1]
          ])) + '</details>' : '') + list(subset) + nav),
      true,
    );
  }
}
await save(
  '/sitemap',
  {
    url: base + '/sitemap',
    title: 'Site map and exercise index | GlobalYogaCourse',
    summary: 'Browse the practice tools, courses, individual exercises and guided sequences by category.',
  },
  layout(
    '<h1>Site map</h1><p>' +
      exercises.length.toLocaleString('en-US') +
      ' exercises and guided sequences. ' +
      a('/sitemap.xml', 'XML sitemap') +
      '</p><h2>Practice tools and courses</h2>' +
      list(main) +
      '<h2>Journal articles</h2>' +
      list(journal) +
      '<h2>Exercise index</h2>' +
      list(index),
  ),
  true,
);
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...paths].map((p) => '<url><loc>' + base + p + '</loc></url>').join('\n') +
    '\n</urlset>\n',
);
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n');
await writeFile(
  'dist/404.html',
  directoryShell
    .replace(
      '<title>GlobalYogaCourse</title>',
      '<title>Page not found</title><meta name="robots" content="noindex">',
    )
    .replace('<div id="root"></div>', layout('<h1>Page not found</h1>' + a('/sitemap', 'Browse all practices'))),
);
console.log(exercises.length, 'exercises and sequences.', paths.size, 'canonical URLs.');
