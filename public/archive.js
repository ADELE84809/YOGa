(() => {
  const query = document.querySelector('.archive input'),
    message = document.querySelector('.archive [role="status"]');
  const normal = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const sections = Array.from(document.querySelectorAll('.archive section'), (section) => [
    section,
    Array.from(section.querySelectorAll('li'), (item) => [
      item,
      normal(item.textContent + ' ' + section.querySelector('h2').textContent),
    ]),
  ]);
  function filter() {
    const words = normal(query.value).split(' ').filter(Boolean);
    let count = 0;
    for (const [section, items] of sections) {
      const before = count;
      for (const [item, text] of items) {
        item.hidden = !words.every((w) => text.includes(w));
        if (!item.hidden) count++;
      }
      section.hidden = before === count;
    }
    message.textContent = words.length
      ? count
        ? count + ' matching article' + (count === 1 ? '' : 's')
        : 'No matches. Try a shorter name.'
      : '';
  }
  query.parentElement.hidden = false;
  query.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  filter();
})();
