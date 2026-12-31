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
  const notes = $('#notes'),
    heading = $('#matches h2');
  let noteData,
    reading = false;
  let group = '',
    catalog,
    timer,
    request = 0,
    shown = 0,
    hits = [];
  function show() {
    const end = Math.min(shown + 6, hits.length);
    const first = shown;
    while (shown < end) {
      const [slug, title, level, , index] = hits[shown++];
      const a = document.createElement('a'),
        em = document.createElement('small');
      a.href = '/exercise/' + slug;
      if (reading) {
        const [label, text] = noteData[index];
        const article = document.createElement('article'),
          h = document.createElement('h3'),
          p = document.createElement('p');
        em.textContent = level + ' · ' + label;
        h.textContent = title;
        p.textContent = text;
        a.textContent = 'Open guide →';
        article.append(em, h, p, a);
        results.append(article);
      } else {
        a.append(title);
        em.textContent = level;
        a.append(em);
        results.append(a);
      }
    }
    if (first) {
      const next = results.children[first];
      (next.querySelector('a') || next).focus();
    }
    more.hidden = shown >= hits.length;
  }
  const panel = $('#articles'),
    shelf = $('#articles div'),
    nextArticles = $('#articles button');
  let library,
    found = [],
    cursor = 0;
  function renderArticles() {
    const first = cursor;
    for (const [slug, title] of found.slice(cursor, cursor + 8)) {
      const a = document.createElement('a');
      a.href = '/blog/' + slug;
      a.textContent = title;
      shelf.append(a);
      cursor++;
    }
    if (first) shelf.children[first]?.focus();
    nextArticles.hidden = cursor >= found.length;
  }
  nextArticles.addEventListener('click', renderArticles);
  async function refresh() {
    const ticket = ++request,
      words = normal(query.value).split(' ').filter(Boolean);
    const hit = (s) => words.every((w) => s.includes(w));
    let count = 0;
    cards.forEach((c, i) => {
      c.hidden = Boolean(group && group !== c.dataset.series) || !hit(corpus[i]);
      if (!c.hidden) count++;
    });
    panel.hidden = true;
    shelf.replaceChildren();
    cursor = 0;
    matches.hidden = true;
    results.replaceChildren();
    shown = 0;
    const intro = count + ' article' + (count === 1 ? '' : 's');
    status.textContent = words.length || group ? intro : '';
    heading.textContent = reading ? 'Practice notes' : 'Practice guides';
    more.textContent = reading ? 'Show more notes' : 'Show more guides';
    results.classList.toggle('reading', reading);
    if (!reading && (!words.length || group)) {
      if (!count) status.textContent = 'No articles in this topic. Try All topics or another search.';
      return;
    }
    if (reading) status.textContent = 'Finding practice notes…';
    try {
      catalog ??= fetch('/practice-index.json')
        .then((r) => {
          if (!r.ok) throw Error();
          return r.json();
        })
        .then((rows) => rows.map((row, i) => [...row.slice(0, 3), normal(row.join(' ')), i]));
      if (!reading) {
        library ??= fetch('/article-index.json')
          .then((r) => {
            if (!r.ok) throw Error();
            return r.json();
          })
          .then((rows) => rows.map((row) => [row[0], row[1], normal(row.join(' '))]));
        const list = await library;
        if (ticket !== request) return;
        found = list.filter((r) => hit(r[2]));
        if (found.length) {
          count += found.length;
          panel.hidden = false;
          renderArticles();
        }
      }
      const data = await catalog;
      if (ticket !== request) return;
      if (reading && !noteData) {
        const response = await fetch('/practice-notes.json');
        if (!response.ok) throw Error();
        const notes = await response.json();
        if (notes.length !== data.length) throw Error();
        noteData = notes;
      }
      if (ticket !== request) return;
      hits = data.filter((r) => hit(r[3]));
      status.textContent =
        !count && !hits.length
          ? 'No results. Try a shorter phrase like “desk” or “chair”.'
          : count +
            ' article' +
            (count === 1 ? '' : 's') +
            ' · ' +
            hits.length.toLocaleString('en-US') +
            ' practice guide' +
            (hits.length === 1 ? '' : 's');
      if (reading && hits.length)
        status.textContent =
          hits.length.toLocaleString('en-US') +
          ' practice note' +
          (hits.length === 1 ? '' : 's') +
          ' · Reflections based on the movement guides';
      matches.hidden = !hits.length;
      if (hits.length) show();
    } catch {
      catalog = null;
      library = null;
      if (ticket === request)
        status.textContent = intro + ' · Some search results are unavailable. Browse the collections above.';
    }
  }
  more.addEventListener('click', show);
  filters.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    reading = e.target === notes;
    history.replaceState(null, '', location.pathname + location.search + (reading ? '#notes' : ''));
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
  if (location.hash === '#notes') notes.click();
  else if (query.value) refresh();
})();
