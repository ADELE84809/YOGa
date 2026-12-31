(() => {
  const $ = (selector) => document.querySelector(selector);
  const cards = [...document.querySelectorAll('.card')];
  const query = $('#query'),
    filters = $('#filters'),
    status = $('#status'),
    results = $('#results'),
    matches = $('#matches'),
    more = $('#more');
  const normal = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const corpus = cards.map((c) => normal([c.textContent, c.dataset.series, c.dataset.search].join(' ')));
  let group = '',
    catalog,
    timer,
    request = 0,
    shown = 0,
    hits = [];
  function show() {
    const end = Math.min(shown + 6, hits.length);
    const focus = shown > 0;
    while (shown < end) {
      const [slug, title, level] = hits[shown++];
      const a = document.createElement('a'),
        em = document.createElement('small');
      a.href = '/exercise/' + slug;
      a.append(title);
      em.textContent = level;
      a.append(em);
      results.append(a);
    }
    if (focus) results.children[end - 6 < 0 ? 0 : Math.floor((end - 1) / 6) * 6]?.focus();
    more.hidden = shown >= hits.length;
  }
  async function refresh() {
    const ticket = ++request,
      words = normal(query.value).split(' ').filter(Boolean);
    const hit = (s) => words.every((w) => s.includes(w));
    let count = 0;
    cards.forEach((c, i) => {
      c.hidden = Boolean(group && group !== c.dataset.series) || !hit(corpus[i]);
      if (!c.hidden) count++;
    });
    matches.hidden = true;
    results.replaceChildren();
    shown = 0;
    const intro = count + ' article' + (count === 1 ? '' : 's');
    status.textContent = words.length || group ? intro : '';
    if (!words.length || group) {
      if (!count) status.textContent = 'No articles in this topic. Try All topics or another search.';
      return;
    }
    try {
      catalog ??= fetch('/practice-index.json')
        .then((r) => {
          if (!r.ok) throw Error();
          return r.json();
        })
        .then((rows) => rows.map((row) => [...row.slice(0, 3), normal(row.join(' '))]));
      const data = await catalog;
      if (ticket !== request) return;
      hits = data.filter((r) => hit(r[3]));
      status.textContent =
        !count && !hits.length
          ? 'No results. Try a shorter phrase like “desk” or “chair”.'
          : intro +
            ' · ' +
            hits.length.toLocaleString('en-US') +
            ' practice guide' +
            (hits.length === 1 ? '' : 's');
      matches.hidden = !hits.length;
      if (hits.length) show();
    } catch {
      catalog = null;
      if (ticket === request)
        status.textContent = intro + ' · Guide search unavailable. Browse the exercise library instead.';
    }
  }
  more.addEventListener('click', show);
  filters.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    group = e.target === filters.firstElementChild ? '' : e.target.textContent;
    for (const b of filters.children) b.setAttribute('aria-pressed', String(b === e.target));
    clearTimeout(timer);
    refresh();
  });
  query.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(refresh, 140);
  });
  filters.hidden = false;
  query.parentElement.hidden = false;
  if (query.value) refresh();
})();
