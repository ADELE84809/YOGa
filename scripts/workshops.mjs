import { readFile } from 'node:fs/promises';

// Each workshop brief pairs two editorial shortlists. Numbers refer to the original
// order in movementCues, the same order that determines the existing guide URLs.
// Keep every shortlist tied to its own observation task.
const briefs = {
  Chair: [
    [
      'Seated footwork',
      'the soles',
      '0 1 2 3 4 5 6',
      '1 3 4 5 6 7 8 10 57',
      'How much can you change the print of your foot without moving the chair?',
      'Picture the outline of a footprint on paper. Pick one edge of that outline and follow it through the movement. When you put the foot down again, notice which part of the print fills in last.',
    ],
    [
      'Ankles at a desk',
      'the floor under your desk',
      '0 4 5 6 7 8 14',
      '1 2 3 9 10 11 12 13',
      'Does the desk leave enough space for the route back?',
      'Move the chair clear of the desk before you begin. A reach might fit under the desktop and still catch a chair leg on the return. Find the full route with your eyes before deciding how much space to use.',
    ],
    [
      'Quiet chair steps',
      'quiet landings',
      '7 8 9 11 12 13 14 21',
      '0 4 6 10 15 16 17 57',
      'Can you tell when your weight is back on the seat?',
      'Listen for the instant a foot meets the floor, then feel the weight across the chair. Sound and pressure give different clues. A landing may be silent even as one sitting bone grows quite light.',
    ],
    [
      'Hip movement in a chair',
      'the two sides of the seat',
      '10 11 12 13 14 15 16 17',
      '8 9 18 19 20 21 23 24 57',
      'What does the seat tell you about the movement of your hips?',
      'Imagine a line down the middle of the chair. Compare how much of the seat you feel on either side of it before and after each action. Give both sides time to settle before deciding what changed.',
    ],
    [
      'Seated coordination',
      'the midline',
      '17 18 19 20 21 23 24 41',
      '8 11 12 14 16 22 25 35 57',
      'Can you track a change of direction without watching your feet?',
      'Read the route first. Think of the buttons on a shirt as a centre line, then ask whether the moving part travels along it, towards it or away from it. Come fully back before following the next direction.',
    ],
    [
      'Chair posture',
      'the ribs and seat',
      '18 22 23 24 25 26 27 28',
      '15 16 17 19 21 29 30 31 57',
      'Where do you feel motion first when you sit tall?',
      'The chair offers a useful second opinion on what happens above the waist. Track the ribs for one movement and the weight of the seat for the next. Decide which signal tells you more about how you came back to centre.',
    ],
    [
      'Seated shoulder mobility',
      'the shoulder line',
      '26 27 28 29 30 31 34 36',
      '22 23 25 32 33 35 37 38 39 40',
      'Does your shoulder follow your arm or start the action?',
      'Think about the seam where a sleeve meets the shoulder. In one action that seam may travel quite far. In another the action takes place farther down the sleeve. Try to spot the difference before the return.',
    ],
    [
      'Chair arm paths',
      'the space beside the chair',
      '31 32 33 34 35 37 38 39',
      '26 27 28 29 36 40 41 42 43',
      'How much room does each elbow need?',
      'Look for the widest point of the movement. A fingertip can pass well clear of a table while an elbow catches its corner. Leave space around both sides of your chair and keep both shoulders easy.',
    ],
    [
      'Desk hand breaks',
      'the wrist crease',
      '40 42 43 44 45 46 47 48',
      '30 34 36 37 38 39 49 50 51',
      'Can you separate motion at the wrist from motion farther up the arm?',
      'Put down the phone or pen before beginning. Follow the line from your elbow to the end of your middle finger. Look for where it changes direction, then see whether your fingers are still gripping an imaginary object afterwards.',
    ],
    [
      'Finger control',
      'the fingertips',
      '45 46 47 48 49 50 51',
      '26 37 40 42 43 44 48 49 50 51',
      'Can you feel when each finger has finished its part?',
      'Think about the last finger to join in and the last one to relax. They may be different. Leave a little space between actions so you can tell whether any fingers are still curled from the one before.',
    ],
    [
      'A screen break in a chair',
      'the face and shoulders',
      '29 30 52 53 54 55 56 57',
      '16 22 23 25 26 27 28 32 43 50',
      'What happens around your eyes and jaw while your shoulders move?',
      'Step away from reading for a moment. Choose a comfortable place to rest your gaze whenever you return to sitting still. Let the page wait until your head is back in an easy position and your hands are resting.',
    ],
  ],
  Standing: [
    [
      'Supported footwork',
      'the edges of your feet',
      '0 1 2 3 4 5 6 7',
      '8 9 10 11 24 25 27 28 31',
      'Which part of the foot takes the weight on the return?',
      'Treat your hand on the fixed counter as a constant. Compare the contact at the heel and at the front of the supporting foot. A small change is easiest to notice when you let each foot settle before moving again.',
    ],
    [
      'Step directions',
      'the route home',
      '5 6 7 8 9 10 11 31',
      '0 1 4 12 13 14 15 29 30 54',
      'Can you land in the same place after moving in different directions?',
      'Choose a starting spot by a seam in the floor while you are standing still. Keep your eyes comfortably ahead as you move. Once you are steady on both feet again, check where you landed in relation to the seam.',
    ],
    [
      'Standing hip control',
      'the waistband',
      '11 12 13 14 15 19 21 22',
      '7 8 9 10 16 17 20 23 26 32',
      'Does the waistband move with the leg or stay fairly level?',
      'Picture the two corners of your front pockets. Notice when one corner turns or rises before the other. Compare the moments where the hips are meant to move with those where the leg has a separate task.',
    ],
    [
      'Knee bends with support',
      'the line of the knees',
      '12 15 16 17 18 19 20 24',
      '0 4 8 11 13 21 25 26 30',
      'Where do your knees travel as your weight moves?',
      'Find the direction of your toes before starting. During each bend, pay attention to whether the knee follows that direction. Notice the first part of the return too, when it is easy to rush back to standing.',
    ],
    [
      'Weight shifts at a counter',
      'the length of your stance',
      '16 17 18 19 24 25 27 28',
      '1 2 3 5 6 10 20 22 26 29 30',
      'How does foot spacing affect a shift of weight?',
      'A gap between the feet has two dimensions. Consider both its width and the distance from front to back. Keep the counter easily within reach as you compare how each arrangement changes the pressure under your feet.',
    ],
    [
      'Supported balance',
      'a steady pause',
      '7 11 27 28 29 30 31 32 54',
      '0 3 4 8 9 10 12 15 19 23 24',
      'How do you know you have finished a step?',
      'Listen for the footfall, then allow a little more time to feel where your weight comes to rest. A foot can touch down before it takes any weight. Stay supported while you notice the gap between those events.',
    ],
    [
      'Standing posture',
      'the space between ribs and hips',
      '20 21 22 23 32 33 34 35 36',
      '0 13 14 16 19 24 26 37 38 42 48',
      'Which part of the trunk starts each change of shape?',
      'Use the top of the waistband and the bottom of the ribs as two reference lines. Think about what happens to the space between them. Sometimes they travel together and sometimes one moves ahead of the other.',
    ],
    [
      'Standing arm mobility',
      'the path of a reach',
      '37 38 39 40 41 43 44 45',
      '32 33 34 35 36 42 46 47 48 51',
      'Can the free arm move while the supporting hand stays comfortable?',
      'Pay attention to the hand you are using for support. Notice if the fingers begin to grip harder near the end of a reach. Keep your support secure and give the free arm a smaller path if you need it.',
    ],
    [
      'Shoulder coordination',
      'the elbow and shoulder blade',
      '34 36 37 40 42 43 46 47',
      '33 35 38 39 41 44 45 49 50 51',
      'What happens behind the shoulder as the elbow travels?',
      'Notice how your shirt moves against your upper back. Where does the fabric gather, and where does it smooth out? This can be a more useful reference for a small shoulder movement than how far your hand travels.',
    ],
    [
      'Counter pressure',
      'hand contact',
      '48 49 50 51 52 53 54',
      '0 1 2 16 19 20 32 35 36 42 46',
      'How does contact with the counter change when you move?',
      'Before you start, make sure your hands and the fixed surface are dry. Keep dependable support throughout. Feel where the palm meets the surface and distinguish a deliberate press from a change in pressure that took you by surprise.',
    ],
  ],
  Supine: [
    [
      'Floor posture',
      'the outline on the mat',
      '0 1 2 3 4 5 9 10',
      '6 7 8 11 14 18 19 20 26 35',
      'Which points of contact change as your pelvis moves?',
      'Imagine the mat keeping a record of the weight it carries. Notice a place where the record changes and another where it stays much the same. Leave room for your back to have its own comfortable shape.',
    ],
    [
      'Hip mobility on your back',
      'the direction of the knees',
      '5 6 7 8 12 13 14 15',
      '0 2 3 4 9 10 11 16 17 18 19',
      'Can you follow the route of one knee without losing track of the other?',
      'Picture the knees as a pair of markers above the mat. Sometimes they move together and sometimes one is a reference for the other. Compare the distance between them at the start and at the end.',
    ],
    [
      'Leg control on the mat',
      'the heels and thighs',
      '8 9 10 11 12 13 15 16 17',
      '3 5 6 7 14 18 19 21 23 26',
      'How much can the work of the thigh change while the heel stays still?',
      'Follow the pressure under one heel from start to finish. Listen for the moment when the thigh starts working. The two signals can help you tell a change in effort from a change in the position of the leg.',
    ],
    [
      'Supine coordination',
      'opposite sides',
      '2 4 14 17 18 19 20 27',
      '0 1 3 5 6 8 12 13 28 29 30 32',
      'How do the two sides of the mat share your weight?',
      'Imagine four corners around your shoulders and hips. Notice which corner changes pressure first when a hand or foot starts moving. Give the opposite corner a moment of attention as you come back to rest.',
    ],
    [
      'Foot mobility on the mat',
      'heel contact',
      '14 21 22 23 24 25 26',
      '5 6 9 10 11 15 16 17 19 20',
      'When does the mat take the weight of the heel?',
      'Give the front and back of each foot separate attention. A toe can move while the heel rests quietly, and a heel can travel while the toes stay soft. Find the instant when your foot returns to its resting shape.',
    ],
    [
      'Shoulder paths on the mat',
      'the upper back',
      '27 28 29 30 31 32 33 34',
      '1 18 19 20 35 36 37 38 39 40',
      'What can the mat tell you about the path of an arm?',
      'The shoulder blades are out of sight but you can often feel them against the mat. Follow the changing pressure under one blade. Check whether it settles fully when the arm returns to rest.',
    ],
    [
      'Reclined arm control',
      'the elbow and palm',
      '34 35 38 39 40 41 42',
      '1 18 19 27 28 29 30 31 32 33 36 37',
      'How does the direction of the palm change the feeling at the elbow?',
      'Think about where the palm faces at the beginning and end. Follow that change back along the forearm to the elbow. Allow the fingers time to soften completely whenever the hands come back to the mat.',
    ],
    [
      'Quiet mat practice',
      'the head and shoulder line',
      '0 1 36 37 43 44 45 46',
      '2 3 5 20 27 30 32 33 35 38 41 42',
      'Can you notice a change in your shoulders while your head stays supported?',
      'Take a moment to arrange comfortable head support before beginning. Pay attention to your expression as you move. A tight jaw or a furrowed brow can be a useful reminder to pause and make the next action easier.',
    ],
  ],
  Tabletop: [
    [
      'Tabletop weight shifts',
      'the four points of support',
      '0 1 2 3 4 5 18',
      '6 7 8 9 10 11 12 19 25 29',
      'Which corner of your base receives more weight first?',
      'Think of your palms and knees as the corners of a small rug. Before moving, notice how each corner meets the mat. Compare the first change of pressure with the last one you feel on the way back.',
    ],
    [
      'Tabletop posture',
      'the length of the spine',
      '0 6 7 8 9 17 27 29',
      '2 3 4 5 10 15 16 18 19 21 26',
      'What happens to the back of your neck when the trunk moves?',
      'Choose a comfortable resting point for your gaze on the mat. Notice when that point changes during an action and how you find it again. Let your head follow the movement within an easy range.',
    ],
    [
      'Tabletop hand control',
      'the supporting palm',
      '10 11 12 13 14 15 16 17',
      '0 1 2 4 7 8 9 18 26 27 29',
      'How does your supporting hand prepare for a change on the other side?',
      'Think of a palm print divided into the heel of the hand and the bases of the fingers. Notice where the print seems darker as the other hand moves. Rest between comparisons and skip any action that feels too demanding.',
    ],
    [
      'Tabletop leg paths',
      'the route behind you',
      '19 20 21 22 23 24 25 26 28',
      '0 3 4 5 6 7 9 11 12 18 27 29',
      'Can you follow the path of a leg without turning to watch it?',
      'Check the space behind you before getting onto the mat. Use the edges of the mat as imaginary guide lines. When both knees are back down, notice whether you returned to the part of the mat where you began.',
    ],
    [
      'Tabletop coordination',
      'diagonal changes of pressure',
      '1 3 4 5 11 12 15 18 26 27',
      '6 8 10 13 14 16 17 19 20 21 22 23 24 25 28',
      'What happens across the mat when one corner gets lighter?',
      'Start with one palm and the knee diagonally opposite it. Compare their contact before and after each action. A small shift can be quite clear even if both points stay on the floor throughout.',
    ],
  ],
};

const landmarks = {
  Chair:
    'a quiet heel landing|the space between your toes|pressure under the big toe|the length of the arch|a steady heel|the shape of each letter|the angle of the foot|the length of each tiny step|the sound of the tap|the return of the knee|pressure through both feet|clearance under the foot|the path of the knee|the width of the circle|the sliding heel|the release against the seat|the roll of the pelvis|contact at both sitting bones|the fold at the hips|the route across the thigh|the contact between palm and thigh|the timing of hand and knee|the width of the upper back|the direction of the ribs|the path down one side|the movement beneath your palms|the turn of the palms|the arm that crosses on top|the line of the elbows|the back of the circle|the settling shoulder|the shape of the W|the direction of the thumbs|the space beside your chair|the path of the elbows|the return across the chest|the gap between elbow and waist|the pace of the lowering arm|the return towards the chest|the size of the stroke|the turning palm|the distance across the body|the release between your palms|the angle of the hand|the shape of the wrist circle|the sideways sweep|the order of the fingertips|the sound of the taps|the gaps between fingers|the shape of the hook|the last finger to unfold|the path of each thumb|the return to eye level|the turning point of the head|the height of the shoulder|the space between your teeth|the change of focus|the weight on the seat',
  Standing:
    'the three contact points|the pressure under your heels|the timing of both heels|the lift under the ball of the foot|the heel that stays down|the sound of heel contact|a light toe touch|the return between taps|the landing under the hip|the position of the chest|the angle of the step|the sound of each landing|the position of the thighs|the line of your shirt seam|the front of the waist|the route back to centre|the direction of the knees|the bend of the back knee|the turn of the feet|the inside edge of the foot|the crease at the hip|the release of effort|the width of the circle|the angle of the belt|the weight under the back heel|the direction of the rear toes|the length of the forward step|the space between heels|the width between tracks|the gap after the step|the order of the feet|the size of the circle|the angle of the chin|the outside seam of the trousers|the direction of the breastbone|the fabric between your shoulders|the lower ribs|the height of the shoulder|the swing of the relaxed hand|the weight on the heels|the finish at the hip|the elbow beside the waist|the glide behind the shoulder|the receiving shoulder|the returning half of the circle|the height of each loop|the position of the elbow|the hip beneath the tapping hand|the path of the hips|the bend of the elbows|the pressure under the soles|the space between shoulder blades|the lighter palm|the base of the fingers|the pause between steps',
  Supine:
    'the resting outline|the contact beneath your fingers|the ease of breathing|the angle of the belt|the shape of the circle|the gap between knees|the upright knee|the journey back together|the support behind the thigh|pressure under the pelvis|the landing of the hips|the effort behind the legs|the inside of the knees|the outside of the knees|the route of the heel|the angle at the knee|the softening of the thigh|the landing of the foot|the diagonal contact|the timing of hand and heel|the space along one side|the ankle angle|the returning half of the circle|the weight under the toes|the length of the arch|the spaces between the toes|the print of both feet|the returning shoulder blade|the size of the circle|the position of the ribs|the contact of the arms|the distance between palms|the order of the arms|the path of both elbows|the angle of the forearms|the pressure of the elbows|the space below the ears|the release between the blades|the resting upper arms|the support around the upper arm|the space between the palms|the direction of the fingers|the uncurling fingers|the weight of the head|the return to centre|the direction of your gaze|the resting jaw',
  Tabletop:
    'the line from head to hips|the contact of the fingers|the pressure over the palms|the distance towards the heels|the weight on each knee|the corners of the circle|the tilt of the pelvis|the curve of the upper back|the route of the breastbone|the distance between the blades|the return of each hand|the path along the mat|the height of both shoulders|the change under the planted hand|the landing of the palm|the space between hand and knee|the elbow beside the ribs|the turn of the elbow|the shift towards one palm|the line behind the foot|the outer edge of the arc|the reach through the heel|the first contact on landing|the level of the hips|the path of the knee|the distance towards the wrist|the timing of opposite limbs|the return of the gaze|the contact across the toes|the length of the neck',
};

// No two articles share more than two movements. Prefer fresh pairings
// and balance appearances within each subject.
function* selectSets(topics) {
  const triples = new Set(),
    leaders = new Set(),
    partners = new Map(),
    appearances = new Map();
  const key = (values) => [...values].sort((a, b) => a - b).join(',');
  const pairs = (text) =>
    text
      .split(' ')
      .map(Number)
      .flatMap((id, i, all) => all.slice(i + 1).map((other) => [id, other]));
  const omit = (set, i) => key(set.filter((_, j) => i !== j));
  const banks = topics.map(([, , starts, ends]) =>
    pairs(starts)
      .flatMap((x) => pairs(ends).map((y) => [...x, ...y]))
      .filter((set) => new Set(set).size === 4)
      .map((ids) => ({
        ids,
        first: key(ids.slice(0, 2)),
        last: key(ids.slice(2)),
        tri: ids.map((_, i) => omit(ids, i)),
        pairs: ids.flatMap((a, i) => ids.slice(i + 1).map((b) => key([a, b]))),
      })),
  );
  const counts = topics.map(() => 0);
  for (let n = 0; n < 15 * topics.length; n++) {
    let chosen = -1,
      scarcity = Infinity;
    for (let j = 0; j < topics.length; j++) {
      if (counts[j] >= 15) continue;
      banks[j] = banks[j].filter((s) => !leaders.has(s.first) && !s.tri.some((t) => triples.has(t)));
      const ratio = banks[j].length / (15 - counts[j]);
      if (ratio < scarcity) {
        chosen = j;
        scarcity = ratio;
      }
    }
    if (!scarcity) throw Error('No fresh combinations for ' + topics[chosen][0]);
    const score = (x) =>
      x.pairs.reduce((v, k) => v + (partners.get(k) || 0) ** 2 * 4, 0) +
      x.ids.reduce((v, k) => v + (appearances.get(k) || 0), 0) +
      (partners.get(x.last) || 0) * 12 +
      (partners.get(x.first) || 0) * 10;
    let best = banks[chosen][0],
      cost = score(best);
    for (const s of banks[chosen]) {
      const next = score(s);
      if (next < cost) {
        best = s;
        cost = next;
      }
    }
    leaders.add(best.first);
    best.tri.forEach((t) => triples.add(t));
    best.ids.forEach((t) => appearances.set(t, 1 + (appearances.get(t) || 0)));
    best.pairs.forEach((t) => partners.set(t, 1 + (partners.get(t) || 0)));
    yield { brief: topics[chosen], ids: best.ids, index: counts[chosen]++ };
  }
}

const settings = {
  Chair: ['chair', 'in a chair', 'studioBright', 'meditationIndoor', 'studioSpacious'],
  Standing: ['supported standing', 'at a counter', 'studioGroup', 'studioPractice', 'studioBright'],
  Supine: ['supine', 'on your back', 'studioCalm', 'courseFoundations', 'studioSpacious'],
  Tabletop: ['tabletop', 'on hands and knees', 'studioPractice', 'studioDownDog', 'studioGroupPoses'],
};
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const lower = (text) => text.toLowerCase();
const section = (heading, ...paragraphs) => ({ heading, paragraphs });

export async function workshops({ stations, parseMovements, images }) {
  const stories = [];
  for (const station of stations) {
    const name = station.name;
    const lessons = JSON.parse(
      (await readFile(new URL('../src/data/' + lower(name) + 'Lessons.json', import.meta.url), 'utf8')).replace(
        /^\uFEFF/,
        '',
      ),
    );
    const marks = landmarks[name].split('|');
    const moves = parseMovements(station).map((m, i) => ({
      ...m,
      lesson: lessons[m.title],
      mark: marks[i],
      label: lower(m.title),
    }));
    if (marks.length !== moves.length || moves.some((m) => !m.lesson))
      throw Error('Review movement names for ' + name);
    const [keyword, position, ...pics] = settings[name];
    const sources = [
      {
        url: 'https://www.nccih.nih.gov/health/yoga-what-you-need-to-know',
        label: 'NCCIH overview of yoga and safety',
      },
    ];
    if (name === 'Chair')
      sources.push({
        url: 'https://www.nhs.uk/live-well/exercise/sitting-exercises/',
        label: 'NHS sitting exercises and chair setup',
      });
    if (name === 'Standing')
      sources.push({
        url: 'https://www.nhs.uk/live-well/exercise/strength-exercises/',
        label: 'NHS examples of supported standing exercises',
      });
    const guide = (a, b) => ({
      path: '/exercise/' + slug(name + ' ' + a.title + ' ' + b.title),
      label: a.title + ' and ' + b.label + ' · two-minute guide',
    });
    for (const { brief, ids, index } of selectSets(briefs[name])) {
      const [topic, focus, , , question, explain] = brief;
      const [a, b, c, d] = ids.map((i) => moves[i]);
      const pair = a.label + ' and ' + b.label;
      const first = a.title + ' and ' + b.label;
      const second = c.label + ' and ' + d.label;
      const title = [
        topic + ' with ' + pair,
        first + ' ' + position + ' · a comparison',
        first + ' · ' + lower(topic),
        'How to compare ' + pair + ' ' + position,
        topic + ' · ' + first,
      ][index % 5];
      const summary = [
        'Explore ' + focus + ' ' + position + ' with ' + pair + '. Compare ' + a.mark + ' with ' + b.mark + '.',
        'Try ' + pair + ' alongside ' + second + '. What does ' + a.mark + ' reveal about ' + focus + '?',
        'A closer look at ' +
          pair +
          ' ' +
          position +
          ', with practical checks for ' +
          a.mark +
          ' and ' +
          b.mark +
          '.',
        'What changes between ' +
          pair +
          '? Follow ' +
          a.mark +
          ', then look for ' +
          b.mark +
          ' in this four-part lesson.',
        'Study ' + focus + ' through ' + pair + '. Then compare ' + c.mark + ' with ' + d.mark + '.',
      ][index % 5];
      const pacing = [
        'Set aside five minutes, including setup and pauses. Start with a single easy attempt at each movement you know. If you want longer to notice a detail, save the second pair for another day.',
        'Allow roughly two minutes per pair with a break in between. These are windows for reading, trying a movement and resting. Come out of each action as soon as you need to.',
        'If you have only two minutes, choose one pair. Read the two cues first, try each once if familiar and comfortable, and leave time to come back to your starting position.',
        'Use the first minute to read the cues. You can spend the next few minutes on just one comparison, with as much rest as you want. Leave the other movements for a separate session.',
        'Try one familiar action from each pair during a short break. Allow a minute or two for each, including reading and rest. There is no need to hold a position for the duration.',
      ][index % 5];
      const cross = [
        'In ' +
          a.label +
          ', follow ' +
          a.mark +
          '. Switch your attention to ' +
          b.mark +
          ' for ' +
          b.label +
          '. Which detail gave you the clearest signal that the action had finished?',
        'Use ' +
          a.mark +
          ' as your first reference. During ' +
          b.label +
          ', see whether ' +
          b.mark +
          ' is easier to follow. Consider which cue you could remember without looking back at the instructions.',
        'Compare ' +
          a.mark +
          ' in the first exercise with ' +
          b.mark +
          ' in the second. If you lose track halfway, pay attention just to the moment the movement starts and the moment it finishes.',
        'Try explaining ' +
          a.mark +
          ' to a friend in a sentence. Could you describe ' +
          b.mark +
          ' just as clearly? The hardest moment to describe is a good one to discuss with a teacher.',
        'Think back to ' +
          a.mark +
          ' during ' +
          a.label +
          '. Now recall ' +
          b.mark +
          ' during ' +
          b.label +
          '. Was the difference clearer when you began to move or as you settled back?',
      ][index % 5];
      const closing = [
        'For ' +
          c.label +
          ', jot down one word about ' +
          c.mark +
          '. Add a second word about ' +
          d.mark +
          ' after ' +
          d.label +
          '. Which describes ' +
          focus +
          ' better?',
        'Which detail was more useful for tracking ' +
          focus +
          ', ' +
          c.mark +
          ' or ' +
          d.mark +
          '? Mark that movement in your notes so you can recognise the same detail next time.',
        'Compare ' +
          c.mark +
          ' with ' +
          d.mark +
          '. Think of a moment when you wanted to hurry through the return. Where would you put a pause if you were teaching the pattern aloud?',
        'Imagine a short caption for ' +
          c.label +
          ' that mentions ' +
          c.mark +
          '. Give ' +
          d.label +
          ' a different caption about ' +
          d.mark +
          '. Keep the caption that makes the movement easier to picture.',
        'Put ' +
          c.mark +
          ' and ' +
          d.mark +
          ' side by side in your notes. If either detail was unclear, write a question about that exact point for your next class.',
      ][index % 5];
      const sections = [
        section(
          question,
          explain,
          station.setup + ' ' + station.cue,
          pacing +
            ' Breathe freely. Return to the starting position between actions. Skip unfamiliar movements until you have guidance. Stop if you feel pain, dizziness or shortness of breath.',
        ),
        section(a.title, a.cue, a.lesson),
        section(b.title, b.cue, b.lesson),
        section(
          'What changed between the two?',
          cross,
          station.transition +
            ' When you are ready, try ' +
            second +
            ' separately, returning to your starting position between them.',
        ),
        section(c.title, c.cue, c.lesson),
        section(d.title, d.cue, d.lesson),
        section('A detail to take to your next practice', station.finish, closing),
      ];
      stories.push({
        group: 'Workshops',
        topic,
        title,
        slug: 'workshop-' + slug(name + ' ' + pair),
        summary,
        keywords: [pair + ' ' + position, lower(topic), keyword + ' movement practice', second + ' ' + position],
        sections,
        links: [
          guide(a, b),
          guide(c, d),
          { path: '/blog/what-to-write-after-yoga', label: 'How to write a practice note' },
        ],
        sources,
        picture: images[pics[index % pics.length]],
      });
    }
  }
  return stories;
}
