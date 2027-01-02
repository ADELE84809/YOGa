export const starts = [
  {
    slug: 'beginner-yoga-at-home',
    label: 'Beginner yoga',
    title: 'Beginner yoga at home',
    summary: 'Choose a familiar standing or floor pose, preview its steps and open a two-minute timer. Start with one pose or save a favourite for tomorrow.',
    question: 'Do I need to follow a whole class?',
    answer: 'Choose one familiar pose for today. The three options below are alternatives, so you can stay standing or choose a floor practice. Read the guide before starting the timer. If a pose is new to you, learn it with a qualified teacher first.',
    next: 'To repeat a practice, bookmark it from the guide. Your saved list stays in this browser. On your next visit, try the same guide again before deciding whether to add another.',
    items: [
      ['mountain-pose','Mountain pose','A standing option when you have room beside your desk.'],
      ['cat-cow','Cat and cow','A hands-and-knees option for a clear space on the floor.'],
      ['child-pose','Child’s pose','A kneeling option if this position is already comfortable for you.'],
    ],
  },
  {
    slug: 'chair-yoga-desk-break',
    label: 'At a desk',
    title: 'Chair yoga and seated movement breaks',
    summary: 'Take a short seated break between work or study sessions. Choose a foot, hip or upper-body movement pair and open a two-minute guide.',
    question: 'Which break fits my desk?',
    answer: 'Look at the space around the chair. A pair of foot movements fits a smaller space than a turn that brings your torso close to a table. Choose a stable chair without wheels and leave enough room for the movement you select.',
    next: 'If you are joining a meeting soon, open one pair and check the steps first. The timer includes time to settle. You can stop early or read the steps without running the clock.',
    items: [
      ['chair-heel-lifts-toe-fans','Heel lifts and toe fans','A seated pair focused on the feet and ankles.'],
      ['chair-hip-openings-knee-circles','Hip openings and knee circles','Choose this if you have room in front of the chair.'],
      ['chair-seated-wave-chair-turns','Seated wave and chair turns','An upper-body option away from the desk edge.'],
    ],
  },
  {
    slug: 'standing-yoga-without-a-mat',
    label: 'No mat',
    title: 'Standing yoga and movement without a mat',
    summary: 'Explore short standing practices with no floor transitions. Compare a familiar yoga pose with two standing movement pairs before starting.',
    question: 'What if I cannot get down to the floor?',
    answer: 'All three guides stay upright. Check that you have a clear, level space and stable support nearby. If standing balance feels uncertain, use the seated collection instead. No floor transition is required to switch between these guides.',
    next: 'For a quick break between tasks, choose one guide. If you want a longer practice, open the exercise library and filter by duration. Check each movement before adding it to a routine.',
    items: [
      ['mountain-pose','Mountain pose','A familiar yoga pose that stays in one place.'],
      ['standing-tripod-balance-ankle-sway','Tripod balance and ankle sway','A pair of movements focused on the feet and ankles.'],
      ['standing-hip-clocks-pelvis-tuck','Hip clocks and pelvis tuck','An alternative if you prefer a hip-focused pair.'],
    ],
  },
  {
    slug: 'evening-yoga-floor-practice',
    label: 'Evening',
    title: 'A quiet evening floor practice',
    summary: 'Choose a two-minute lying-down practice or open the meditation timer for a still pause. Each movement guide includes text instructions.',
    question: 'How can I practise without watching a screen?',
    answer: 'Read the two movements first, then set the device aside if you are comfortable practising them from memory. All three options are lying-down practices. If getting to the floor is inconvenient, choose the seated collection or open the meditation timer instead.',
    next: 'Pick one pair you would like to repeat and save it. If you prefer a quiet finish, the meditation studio lets you set a separate timer without adding another movement.',
    items: [
      ['supine-resting-scan-rib-breathing','Resting scan and rib breathing','A quiet option focused on noticing your breath.'],
      ['supine-ankle-circles-heel-raises','Ankle circles and heel raises','Two movements for the lower legs and feet.'],
      ['supine-knee-press-outer-thigh-press','Knee press and outer thigh press','An alternative pair focused on the legs.'],
    ],
  },
];

export function collectionFor(id: string) {
  return starts.find((group) => group.items.some(([slug]) => slug === id)) ??
    starts.find((group) => group.items.some(([slug]) =>
      ['chair-', 'standing-', 'supine-'].some(prefix => id.startsWith(prefix) && slug.startsWith(prefix))));
}
