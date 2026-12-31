(() => {
  const two = (v) => String(v).padStart(2, '0');
  const clock = (minutes) => two(Math.floor(minutes / 60)) + ':' + two(minutes % 60);
  function amount(n) {
    const hours = Math.floor(n / 60);
    if (!hours) return n + (n === 1 ? ' minute' : ' minutes');
    return hours + (hours === 1 ? ' hour' : ' hours') + (n % 60 ? ' ' + amount(n % 60) : '');
  }
  const margin = 15;

  function checker(root) {
    const year = Number(root.dataset.year);
    if (!Number.isInteger(year) || year < 1000 || year > 9999) return;
    const days = (root.dataset.calendar || '').split(';');
    const first = Date.UTC(year, 0, 1);
    const last = Date.UTC(year, 11, 31);
    const today = new Date();
    const initial = Math.max(
      first,
      Math.min(last, Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())),
    );
    const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
    const make = (tag, text) => {
      const item = document.createElement(tag);
      if (text) item.textContent = text;
      return item;
    };
    const controls = make('fieldset');
    controls.append(make('legend', 'Check a class time'));
    controls.append(
      make('p', 'Use local time in this city. Allow 15 minutes of daylight before and after class.'),
    );
    const fields = make('div');
    fields.className = 'day-fields';
    controls.append(fields);
    function field(title, control) {
      const label = make('label', title);
      label.append(control);
      fields.append(label);
      return control;
    }
    const date = field('Date', make('input'));
    date.type = 'date';
    date.min = iso(first);
    date.max = iso(last);
    date.required = true;
    date.value = iso(initial);
    const start = field('Start time', make('input'));
    start.type = 'time';
    start.required = true;
    start.value = '07:00';
    const length = field('Duration', make('select'));
    for (const n of [10, 30, 45, 60]) {
      const choice = make('option', n + ' min');
      choice.value = String(n);
      length.append(choice);
    }
    length.value = '30';
    const result = make('div');
    result.className = 'day-result';
    result.setAttribute('role', 'status');
    result.setAttribute('aria-atomic', 'true');
    const adjust = make('button');
    adjust.type = 'button';
    function update() {
      adjust.hidden = true;
      result.replaceChildren();
      if (!date.value || !date.validity.valid) {
        result.textContent = 'Choose a date in ' + year + '.';
        return;
      }
      if (!start.value || !start.validity.valid) {
        result.textContent = 'Enter a start time in hours and minutes.';
        return;
      }
      // Treat dates as civil day numbers, independent of the reader’s UTC offset.
      const index = (date.valueAsNumber - first) / 86400000;
      const row = days[index] || '';
      const [rise, set] = row.split(',').map(Number);
      if (!/^\d+,\d+$/.test(row) || rise >= set || set > 1440) {
        result.textContent = 'Daylight estimates are unavailable for this date. Try another day.';
        return;
      }
      const minute = start.valueAsNumber / 60000;
      const duration = Number(length.value);
      const earliest = rise + margin;
      const latest = set - margin - duration;
      const ends = minute + duration;
      const detail = make('small', 'Sunrise ' + clock(rise) + ' · Sunset ' + clock(set) + ' · Local estimates');
      if (latest < earliest) {
        const room = set - rise - margin * 2;
        result.append(
          make('strong', 'This class needs more daylight.'),
          make(
            'p',
            room >= 10
              ? 'Choose a class of up to ' + amount(room) + ' or try another date.'
              : 'Try another date or plan an indoor session.',
          ),
          detail,
        );
        return;
      }
      if (minute >= earliest && minute <= latest) {
        result.append(
          make('strong', 'Your class fits in daylight.'),
          make(
            'p',
            'Start ' +
              amount(minute - rise) +
              ' after sunrise and finish at ' +
              clock(ends) +
              ', with ' +
              amount(set - ends) +
              ' left before sunset.',
          ),
          detail,
        );
        return;
      }
      const early = minute < earliest;
      const suggested = early ? earliest : latest;
      const change = amount(Math.abs(minute - suggested));
      result.append(
        make('strong', 'Start ' + change + (early ? ' later' : ' earlier') + ' to keep both margins.'),
        make(
          'p',
          'The closest class time is ' +
            clock(suggested) +
            ' to ' +
            clock(suggested + duration) +
            '. ' +
            (latest > earliest
              ? 'You can start any time from ' + clock(earliest) + ' to ' + clock(latest) + '.'
              : ''),
        ),
        detail,
      );
      adjust.textContent = 'Use ' + clock(suggested);
      adjust.hidden = false;
      adjust.onclick = () => {
        start.value = clock(suggested);
        start.focus();
        update();
      };
    }
    controls.addEventListener('input', update);
    root.append(controls, result, adjust);
    update();
    root.hidden = false;
  }
  const init = () => document.querySelectorAll('.daytool[data-calendar]').forEach(checker);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
