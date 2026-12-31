import { settings } from './india.mjs';
import { getTimes } from 'suncalc';
import { readFile } from 'node:fs/promises';
const cities = JSON.parse(await readFile('src/data/daylightCities.json', 'utf8'));
const countries = new Intl.DisplayNames(['en'], { type: 'region' });
const year = Math.max(2027, new Date().getUTCFullYear());
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const format = (n) => String(n).padStart(2, '0');
const time = (n) => format(Math.floor(n / 60)) + ':' + format(n % 60);
const date = (i) => {
  const d = new Date(Date.UTC(year, 0, i + 1));
  return d.getUTCDate() + ' ' + months[d.getUTCMonth()];
};
const min = (a, key) => a.reduce((p, c) => (p[key] <= c[key] ? p : c));
const max = (a, key) => a.reduce((p, c) => (p[key] >= c[key] ? p : c));
const span = (n) => Math.floor(n / 60) + ' h ' + (n % 60) + ' min';
const slug = (name) =>
  'outdoor-yoga-' +
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '');
const delta = (a, b) =>
  a === b
    ? 'at the same clock time'
    : Math.abs(a - b) + (Math.abs(a - b) === 1 ? ' minute ' : ' minutes ') + (a > b ? 'later' : 'earlier');
const longest = (days, ok) => {
  let start = 0,
    length = 0,
    end = 0;
  for (const d of days) {
    if (!ok(d)) start = d.i + 1;
    if (d.i + 1 - start > length) {
      length = d.i + 1 - start;
      end = d.i;
    }
  }
  return length ? date(end - length + 1) + ' to ' + date(end) : null;
};
function calendar([name, lat, lng, cc, zone, id]) {
  const tz = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const local = (d) => {
    if (!d) throw Error('No solar event ' + name);
    let t = tz
      .format(new Date(d.getTime() + 30000))
      .split(':')
      .map(Number);
    return t[0] * 60 + t[1];
  };
  const days = [];
  for (let ms = Date.UTC(year, 0, 1); ms < Date.UTC(year + 1, 0, 1); ms += 86400000) {
    const noon = new Date(ms + 43200000 - Math.round(lng * 4) * 60000);
    const { sunrise, sunset } = getTimes(noon, lat, lng);
    const rise = local(sunrise),
      set = local(sunset);
    if (rise >= set || rise > 660 || set < 870)
      throw Error('Check zone ' + name + ' ' + noon + ' ' + rise + ' ' + set);
    days.push({
      i: days.length,
      rise,
      set,
      length: set - rise,
      month: new Date(ms).getUTCMonth(),
      weekday: new Date(ms).getUTCDay(),
    });
  }
  return { name, lat, lng, zone, id, country: countries.of(cc), days };
}
function chart(days) {
  const rows = months.map((m, i) => days.filter((d) => d.month === i)[14]);
  const xy = (d, i, k) => 42 + i * 42 + ',' + (280 - d[k] / 6).toFixed(2);
  const coords = rows
    .map((d, i) => xy(d, i, 'rise'))
    .concat(rows.map((d, i) => xy(d, i, 'set')).reverse())
    .join(' ');
  return (
    '<svg class="solar" viewBox="0 0 548 320" role="img" aria-label="Daylight on the fifteenth of each month, from sunrise to sunset. Local times in the table below."><rect width="548" height="320" rx="22" fill="#143e34"/><polygon points="' +
    coords +
    '" fill="#f6ce91"/>' +
    [6, 12, 18]
      .map(
        (h) =>
          '<path d="M38 ' +
          (280 - h * 10) +
          'h476" stroke="#598874" stroke-dasharray="3 3"/><text x="9" y="' +
          (284 - h * 10) +
          '" fill="white">' +
          format(h) +
          '</text>',
      )
      .join('') +
    rows
      .map(
        (d, i) =>
          '<text x="' +
          (42 + i * 42) +
          '" text-anchor="middle" y="296" fill="white">' +
          months[i] +
          '</text><circle cx="' +
          (42 + i * 42) +
          '" cy="' +
          (280 - d.rise / 6) +
          '" r="3" fill="#fff6e4"/>',
      )
      .join('') +
    '<text x="25" y="29" fill="white">DAYLIGHT  /  ' +
    year +
    '  ·  LOCAL TIME</text></svg>'
  );
}
function schedule(days) {
  return (
    '<div class="daytool" hidden data-year="' +
    year +
    '" data-calendar="' +
    days.map((d) => d.rise + ',' + d.set).join(';') +
    '"></div><script src="/daylight.js" defer></script><table><caption>On the 15th of each month in ' +
    year +
    '</caption><thead><tr><th>Month</th><th>Sunrise</th><th>Sunset</th><th>Daylight</th></tr></thead><tbody>' +
    months
      .map((m, i) => {
        const d = days.filter((r) => r.month === i)[14];
        return (
          '<tr><th>' +
          m +
          '</th><td>' +
          time(d.rise) +
          '</td><td>' +
          time(d.set) +
          '</td><td>' +
          span(d.length) +
          '</td></tr>'
        );
      })
      .join('') +
    '</tbody></table>'
  );
}
export function daylightStories(images) {
  const places = cities.map(calendar);
  return places.map((c) => {
    const { name: n, country, days, zone, lat, lng, id } = c;
    const neighbors = places
      .filter((x) => x !== c)
      .sort(
        (a, b) =>
          Math.hypot(a.lat - lat, (a.lng - lng) * Math.cos((lat * Math.PI) / 180)) -
          Math.hypot(b.lat - lat, (b.lng - lng) * Math.cos((lat * Math.PI) / 180)),
      );
    const nearby = neighbors[0];
    const short = min(days, 'length'),
      long = max(days, 'length'),
      early = min(days, 'rise'),
      late = max(days, 'rise'),
      first = min(days, 'set'),
      last = max(days, 'set');
    const gap = long.length - short.length;
    const dawn = Math.round(((late.rise + early.rise) / 2 + 15) / 5) * 5,
      evening = Math.round(((first.set + last.set) / 2 - 45) / 5) * 5;
    const morning = (d) => d.rise <= dawn - 15,
      after = (d) => d.set >= evening + 45;
    const am = days.filter(morning).length,
      pm = days.filter(after).length;
    const amAll = Math.ceil((late.rise + 15) / 5) * 5,
      pmAll = Math.floor((first.set - 45) / 5) * 5;
    const overlap = days.filter((d) => morning(d) && after(d)).length;
    const earlyClass = days.filter((d) => d.rise <= 405).length,
      lateClass = days.filter((d) => d.set >= 1125).length;
    const changes = days.filter((d, i) => i && Math.abs(d.rise - days[i - 1].rise) > 20);
    const morningBest = earlyClass >= lateClass;
    const chosen = morningBest ? earlyClass : lateClass;
    const example = days.find((d) => morning(d) !== after(d)) || days[14];
    const peer = nearby.days[example.i];
    const run = (ok) => longest(days, ok);
    const primary = 'outdoor yoga in ' + n;
    const title =
      gap >= 240
        ? 'Outdoor yoga in ' + n + ' through the seasons'
        : gap < 75
          ? 'Yoga in ' + n + ' around sunrise and sunset'
          : morningBest
            ? 'Morning yoga in ' + n + ' before work'
            : 'Evening yoga in ' + n + ' after work';
    const summary =
      'In ' +
      n +
      ', a 07:00 yoga class has a 15-minute daylight margin on ' +
      earlyClass +
      ' days in ' +
      year +
      '. A 30-minute class at 18:00 has it on ' +
      lateClass +
      '. Compare your own time.';
    const weekday = days.filter((d) => d.weekday > 0 && d.weekday < 6);
    const counts = (list, fn) => list.filter(fn).length;
    const sunriseOk = (d) => d.rise <= 405,
      sunsetOk = (d) => d.set >= 1125;
    const situations = [
      [
        'Can you keep a sunrise class before work?',
        'If you leave the mat at 07:30 in ' +
          n +
          ', which days give you a full half hour of yoga after sunrise? We also checked the alternative of meeting at 18:00 after work. Our test allows 15 minutes to set up in daylight and another 15 to leave. That makes 06:45 the morning cutoff for sunrise and 18:45 the earliest acceptable sunset.',
      ],
      [
        'How much light is left after work?',
        'A class advertised as sunset yoga in ' +
          n +
          ' could finish in daylight one month and in the dark the next. To compare bookings, we tested a 30-minute session starting at 18:00 against one at 07:00. The plan includes 15 minutes to arrive before class and 15 to pack up afterwards, all between sunrise and sunset.',
      ],
      [
        'Does a fixed class time work all year?',
        'A recurring outdoor yoga booking in ' +
          n +
          ' has two different calendars. Your class starts at the same local time every week, while the light follows the seasons. We tested half-hour classes at 07:00 and 18:00 with a quarter of an hour in daylight either side for setting up and getting away.',
      ],
      [
        'When a few minutes decide the booking',
        'In ' +
          n +
          ', it is easy to overlook a small seasonal change in sunrise when booking an outdoor class. Suppose you need half an hour for practice and 15 minutes either side to arrange your mat and leave. We checked the whole hour against local daylight for both a 07:00 start and an 18:00 start.',
      ],
    ];
    const [question, opening] = situations[gap < 75 ? 3 : gap >= 240 ? 2 : morningBest ? 0 : 1];
    const slot = morningBest ? sunriseOk : sunsetOk;
    const different = weekday.filter((d) => !slot(d));
    const weekend = days.filter((d) => d.weekday === 6);
    const countSaturday = counts(weekend, (d) => d.rise <= 465);
    const limiting = morningBest ? late : first;
    const hardest = months[limiting.month];
    const monthDays = weekday.filter((d) => d.month === limiting.month);
    const classTime = morningBest ? '07:00' : '18:00';
    const rescheduled = morningBest ? (d) => d.rise <= 435 : (d) => d.set >= 1095;
    const gain = counts(different, rescheduled);
    const appointment = morningBest ? '07:30' : '17:30';
    const cases = [];
    if (different.length) {
      cases.push(
        'On a Monday-to-Friday calendar, ' +
          classTime +
          ' misses the daylight target on ' +
          different.length +
          ' of ' +
          weekday.length +
          ' weekdays. Moving the start to ' +
          appointment +
          ' recovers ' +
          gain +
          ' of those dates. In ' +
          hardest +
          ' alone, the original time works on ' +
          counts(monthDays, slot) +
          ' of ' +
          monthDays.length +
          ' weekdays.',
      );
      if (gain === different.length)
        cases.push(
          'That half-hour change covers the entire working week calendar. Before switching every booking, look at ' +
            date(different[0].i) +
            ' and ' +
            date(different.at(-1).i) +
            '. Those are the first and last weekday exceptions in ' +
            year +
            '. The intervening dates can still include long stretches where your original class fits.',
        );
      else if (gain === 0)
        cases.push(
          'A small change in start time buys no extra weekdays here. For a regular weekend alternative, an 08:00 Saturday start clears the morning threshold on ' +
            countSaturday +
            ' of ' +
            weekend.length +
            ' Saturdays. Check the venue’s opening time separately.',
        );
      else
        cases.push(
          'That still leaves ' +
            (different.length - gain) +
            ' working days to plan around. For a weekend alternative, an 08:00 Saturday session fits on ' +
            countSaturday +
            ' of the ' +
            weekend.length +
            ' Saturdays. Try the date of your first weekend below before committing to a block of classes.',
        );
    } else {
      const earlier = morningBest ? (d) => d.rise <= 375 : (d) => d.set >= 1155;
      const trail = weekday.filter((d) => !earlier(d));
      cases.push(
        'The ' +
          classTime +
          ' plan covers all ' +
          weekday.length +
          ' weekdays, including the ' +
          monthDays.length +
          ' in ' +
          hardest +
          '. How much flexibility does that leave? A move to ' +
          (morningBest ? '06:30' : '18:30') +
          ' would cost ' +
          trail.length +
          ' weekday bookings under the same rule.',
      );
      cases.push(
        trail.length
          ? 'The first exception falls on ' +
              date(trail[0].i) +
              '. Use that date to test how much of your arrival or pack-up time would fall outside daylight.'
          : 'Both choices fit on every weekday. You can decide by travel time or space on the mat. For weekend classes, the same test gives an 08:00 start on ' +
              countSaturday +
              ' of ' +
              weekend.length +
              ' Saturdays.',
      );
    }
    const sections = [
      {
        heading: question,
        paragraphs: [
          opening,
          (earlyClass === lateClass
            ? 'Both times cover the same number of dates.'
            : (morningBest ? 'The morning' : 'The evening') +
              ' slot has the edge by ' +
              Math.abs(earlyClass - lateClass) +
              ' calendar days.') +
            ' ' +
            (chosen === days.length
              ? 'You could keep the ' +
                (morningBest ? 'morning' : 'evening') +
                ' booking all year on daylight alone.'
              : 'Even the better option leaves ' +
                (days.length - chosen) +
                ' dates outside the target. Check the date before buying a fixed-time series.') +
            ' These totals include weekends. They describe light at the horizon, so check access, actual visibility and conditions where you plan to go.',
        ],
      },
      { heading: 'Testing another weekday slot in ' + n, paragraphs: cases },
      {
        heading:
          gap < 75
            ? 'Why a similar day length can hide a clock change'
            : 'What shifts between ' + date(short.i) + ' and ' + date(long.i) + '?',
        paragraphs: [
          'The shortest day in this calculation runs from ' +
            time(short.rise) +
            ' to ' +
            time(short.set) +
            ' on ' +
            date(short.i) +
            ' (' +
            span(short.length) +
            '). On ' +
            date(long.i) +
            ' there are ' +
            span(long.length) +
            ' of daylight, from ' +
            time(long.rise) +
            ' to ' +
            time(long.set) +
            '. That is a swing of ' +
            gap +
            ' minutes. The gold band shows how those hours fall across the calendar.',
          'For a dawn practice, the useful extremes are ' +
            time(early.rise) +
            ' on ' +
            date(early.i) +
            ' and ' +
            time(late.rise) +
            ' on ' +
            date(late.i) +
            '. Sunset ranges from ' +
            time(first.set) +
            ' on ' +
            date(first.i) +
            ' to ' +
            time(last.set) +
            ' on ' +
            date(last.i) +
            '. ' +
            (changes.length
              ? 'Watch the jump in the local clock readings around ' +
                changes.map((d) => date(d.i)).join(' and ') +
                '. A recurring booking can sit on the other side of sunrise from one week to the next.'
              : 'A class tied to sunrise would move by as much as ' +
                (late.rise - early.rise) +
                ' minutes across the year. A booking tied to sunset would shift by ' +
                (last.set - first.set) +
                ' minutes.'),
        ],
        extra: schedule(days),
      },
      {
        heading: 'A timetable for ' + n + ' with room to pack up',
        paragraphs: [
          'For a single weekly habit, try ' +
            time(amAll) +
            ' as the earliest fixed morning start or ' +
            time(pmAll) +
            ' as the latest evening start for a 30-minute practice, rounded inward to five minutes. Both leave the planning margin throughout ' +
            year +
            '. To turn the evening session into an hour, move the start back to ' +
            time(pmAll - 30) +
            ' so that the finish stays the same.',
          'If you have more flexibility, a ' +
            time(dawn) +
            ' start fits ' +
            am +
            ' days' +
            (run(morning) ? ', with the longest uninterrupted stretch from ' + run(morning) : '') +
            '. The ' +
            time(evening) +
            ' alternative works on ' +
            pm +
            ' days' +
            (run(after) ? ', with its longest run from ' + run(after) : '') +
            '. ' +
            overlap +
            ' dates accommodate both. On the other dates, use the time checker before agreeing to swap groups.',
        ],
      },
      {
        heading: 'Taking your practice to ' + nearby.name,
        paragraphs: [
          'On ' +
            date(example.i) +
            ', ' +
            n +
            ' has sunrise at ' +
            time(example.rise) +
            ' and sunset at ' +
            time(example.set) +
            '. In ' +
            nearby.name +
            ', ' +
            nearby.country +
            ', those readings are ' +
            time(peer.rise) +
            ' and ' +
            time(peer.set) +
            '. Sunrise there is ' +
            delta(peer.rise, example.rise) +
            ' and sunset is ' +
            delta(peer.set, example.set) +
            ' by the local clocks. Compare the times on your itinerary, especially if your phone switches time zones.',
          'If the available window is too short, split the booking into arrival, practice and departure. Keep the arrival and departure time intact. Move a familiar part of the session indoors or arrange a later start with the teacher. A published sunrise cannot tell you when a gate opens or when light reaches a shaded courtyard.',
        ],
      },
      {
        heading: 'How we worked out the times',
        paragraphs: [
          'We calculated each date using SunCalc at the GeoNames reference point for ' +
            n +
            ' (' +
            lat.toFixed(3) +
            '°, ' +
            lng.toFixed(3) +
            '°) and the ' +
            zone +
            ' time zone. Times are estimates rounded to the nearest minute for an unobstructed horizon. Hills, buildings and weather can change what you see. The 15-minute margin is a scheduling example. It does not establish safe outdoor conditions.',
        ],
      },
    ];
    if (Object.hasOwn(settings, n)) {
      const [heading, text] = settings[n];
      sections.splice(1, 0, { heading, paragraphs: [text] });
    }
    for (const section of sections)
      section.paragraphs = section.paragraphs.map((t) =>
        t
          .replace(
            /\b1 (minutes|dates|working days|days|calendar days|weekdays|weekday bookings|Saturdays)\b/g,
            (_, unit) => '1 ' + unit.slice(0, -1),
          )
          .replace(/\b1 dates? accommodate both/, '1 date accommodates both')
          .replace(' on 0 of ', ' on none of '),
      );
    return {
      title,
      slug: slug(n),
      summary: summary.replace(/\b1 days\b/g, '1 day'),
      group: 'Local guides',
      topic: n + ' · ' + country,
      keywords: [
        primary,
        n + ' sunrise yoga',
        n + ' sunset yoga',
        country + ' yoga timetable',
        n + ' yoga class timings ' + year,
      ],
      sections,
      visual: chart(days),
      recommendations: neighbors.slice(1, 4).map((peer) => '/blog/' + slug(peer.name)),
      picture: images.yogaOutdoor,
      links: [
        { path: '/blog/' + slug(nearby.name), label: nearby.name + ' daylight guide' },
        { path: '/blog/plan-a-week-of-yoga', label: 'Plan a week of yoga' },
        { path: '/blog/yoga-on-a-family-trip-in-india', label: 'Keep a routine while travelling' },
      ],
      sources: [
        {
          url: 'https://www.geonames.org/' + id + '/',
          label: 'GeoNames · ' + n + ' coordinates and time zone (adapted)',
        },
        { url: 'https://creativecommons.org/licenses/by/4.0/', label: 'GeoNames data licence · CC BY 4.0' },
        { url: 'https://github.com/mourner/suncalc', label: 'SunCalc solar calculations' },
      ],
    };
  });
}
