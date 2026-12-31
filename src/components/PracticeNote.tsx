import type { BodyRegion, Exercise } from '@/data/types';

// Reflection prompts use the actual movement order and support position.
// Keep these separate from the movement instructions and the timer.
const observations: Partial<Record<BodyRegion, string>> = {
  Ankles: 'Could you tell when the ankle movement ended and your foot came to rest?',
  Feet: 'Where did you notice contact most clearly under your feet?',
  Calves: 'Did the effort in your calves change as your heels settled?',
  Hips: 'How easy was it to recognise the starting position of your hips again?',
  Thighs: 'When did you first notice the muscles at the front of your thighs relaxing?',
  Glutes: 'What did the pause feel like around the back of the hips?',
  Core: 'Did your breathing feel different during the effort and the pause?',
  'Upper Back': 'Where did you feel your shoulder blades settle at the end?',
  Shoulders: 'Which part took more attention, moving your shoulders or letting them settle?',
  Chest: 'What movement, if any, could you feel around your ribs while resting?',
  Arms: 'At what point did you notice the weight of your arms again?',
  Wrists: 'What did you notice about the position of your fingers as your wrists moved?',
  Hands: 'Was the movement easier to follow with one hand than the other?',
  Neck: 'Could you tell when your head was back in its starting position?',
  Head: 'Where did your attention settle when you paused?',
};

type Note = { title: string; prompt: string; slug: string; article: string };

export function noteFor(e: Exercise): Note {
  if (e.sequence) {
    const [first, next] = e.sequence.map((name) => name.toLowerCase());
    const [from, to = from] = e.targetAreas;
    const notice = observations[to] || 'Which cue was easiest to remember?';
    const station = e.subcategory.split(' ')[0];
    if (station === 'Tabletop' && /hand|palm|wrist|tap|hover|slide/.test(next)) {
      return {
        title: 'A detail about support',
        prompt:
          'After ' +
          first +
          ', think about how your palms met the mat. During ' +
          next +
          ', did you notice the surface shifting or bunching? Note what you want to check before using this spot again.',
        slug: 'yoga-mat-vs-yoga-rug',
        article: 'Comparing mat and rug surfaces',
      };
    }
    if (station === 'Tabletop' && /leg|knee|heel|toe/.test(next)) {
      return {
        title: 'Room behind you',
        prompt:
          'Picture your starting position for ' +
          first +
          '. Did you have enough space behind the mat for ' +
          next +
          '? A wall, chair or open door can change where you want to set up next time.',
        slug: 'yoga-in-a-small-indian-flat',
        article: 'Making room for movement in a flat',
      };
    }
    if (station === 'Tabletop') {
      return {
        title: 'Read ahead before you begin',
        prompt:
          'With both hands on the mat, it can be awkward to check the screen. Read the cue for ' +
          next +
          ' before you start ' +
          first +
          '. Which word would remind you of the second movement?',
        slug: 'online-yoga-class-mistakes',
        article: 'Setting up for an online class',
      };
    }
    if (station === 'Standing' && /tap|step|march|stance|sway|raise|knee|digs/.test(next)) {
      return {
        title: 'The space underfoot',
        prompt:
          'Think about the patch of floor you used for ' +
          first +
          '. Did ' +
          next +
          ' take you beyond it? Check the edges of rugs and mats when you choose a spot beside the counter.',
        slug: 'mumbai-monsoon-yoga-setup',
        article: 'Checking your setup during the monsoon',
      };
    }
    if (
      station === 'Standing' &&
      /arm|reach|sweep|rotation|arc|pendulum|figure eight|circles|pull/.test(next)
    ) {
      return {
        title: 'The path of your free hand',
        prompt:
          'Where did your free hand travel during ' +
          next +
          '? Compare the room you needed for that movement with the space you used for ' +
          first +
          '. Remember to account for the doors of nearby cupboards.',
        slug: 'plan-a-quiet-shared-room-practice',
        article: 'Finding a practice spot in a shared room',
      };
    }
    if (station === 'Standing' && /press|squeeze|push|setting|tuck|hinge/.test(first + ' ' + next)) {
      return {
        title: 'Spot the change in effort',
        prompt: 'Which felt easier to finish slowly, ' + first + ' or ' + next + '? ' + notice,
        slug: 'what-to-write-after-yoga',
        article: 'Making a useful note after practice',
      };
    }
    if (station === 'Standing') {
      return {
        title: 'A pause at the counter',
        prompt:
          'Think back to the moment between ' +
          first +
          ' and ' +
          next +
          '. Was the counter still easy to reach from the same spot? If you had to move around furniture, mark that space to clear next time.',
        slug: 'yoga-in-a-small-indian-flat',
        article: 'Making room for movement in a flat',
      };
    }
    if (station === 'Supine' && /slide|extension|angels|arc|opening|unroll/.test(next)) {
      return {
        title: 'Beyond the edges of the mat',
        prompt:
          'Where did you need more room, during ' +
          first +
          ' or ' +
          next +
          '? If your hands or feet came close to furniture, allow space for the entire movement when you lay out your mat next time.',
        slug: 'choose-your-first-yoga-mat',
        article: 'Choosing a mat for your room',
      };
    }
    if (station === 'Supine' && /head|chin|eye|face/.test(next)) {
      return {
        title: 'The view from the mat',
        prompt:
          'When shifting from ' +
          first +
          ' to ' +
          next +
          ', did a ceiling light or a phone screen distract you? If so, decide what you could reposition before you settle on the mat again.',
        slug: 'online-yoga-class-mistakes',
        article: 'Planning your screen setup',
      };
    }
    if (station === 'Supine') {
      return {
        title: 'A detail from the mat',
        prompt:
          'Compare the way you rested on the mat after ' +
          first +
          ' with the pause after ' +
          next +
          '. ' +
          notice,
        slug: 'plan-a-quiet-shared-room-practice',
        article: 'Planning a quiet practice in a shared room',
      };
    }
    if (from === to) {
      return {
        title: 'Two ways to notice the same area',
        prompt:
          'Both ' +
          first +
          ' and ' +
          next +
          ' focus on the ' +
          from.toLowerCase() +
          '. Which one would you choose for a shorter break? ' +
          notice,
        slug: 'choosing-a-yoga-practice-for-today',
        article: 'Choosing one movement or a guided pair',
      };
    }
    if (/press|piano|finger|thumb|wrist|fist|palm/.test(next)) {
      return {
        title: 'Before you pick up your pen',
        prompt:
          'Think back to ' +
          first +
          ' and then ' +
          next +
          '. Did your hands feel different once they came to rest in your lap? Choose a moment to put down your pen between study tasks.',
        slug: 'study-breaks-during-exams',
        article: 'Movement breaks during exams',
      };
    }
    const desk = ['Hands', 'Wrists', 'Arms', 'Upper Back', 'Neck', 'Shoulders', 'Head'].includes(to);
    return {
      title: desk ? 'Between calls' : 'Between study sessions',
      prompt:
        'As you went from ' +
        first +
        ' to ' +
        next +
        ', your focus shifted from the ' +
        from.toLowerCase() +
        ' to the ' +
        to.toLowerCase() +
        '. ' +
        notice,
      slug: desk ? 'desk-breaks-between-video-calls' : 'study-breaks-during-exams',
      article: desk ? 'A desk break between video calls' : 'Movement breaks during exams',
    };
  }

  if (e.category === 'Breathing') {
    return {
      title: 'Listen for the ordinary breath',
      prompt:
        'In the ' +
        e.name +
        ' preview, was it easier to observe the breath on the way in or on the way out? A few words about that difference can help you choose your next quiet practice.',
      slug: 'guided-meditation-or-quiet-timer',
      article: 'A spoken guide or a quiet timer?',
    };
  }
  if (e.subcategory.includes('preview')) {
    return {
      title: 'A question for your teacher',
      prompt:
        'Keep this session to the seated preview. For a future lesson on ' +
        e.name +
        ', ask your teacher how they would help you recognise when to come out of the pose and what alternative they would suggest.',
      slug: 'online-yoga-vs-studio-classes',
      article: 'Choosing between online and studio classes',
    };
  }
  if (e.category === 'Meditation') {
    return {
      title: 'What brought your attention back?',
      prompt:
        'After ' +
        e.name +
        ', recall one moment when your thoughts drifted. Did a sound, a sensation or a word from the guide help you return? That detail can be a useful starting point next time.',
      slug: 'guided-meditation-or-quiet-timer',
      article: 'Finding the right meditation format',
    };
  }
  if (e.category === 'Movement Break' || e.category === 'Posture') {
    return {
      title: 'Make the next break easy to start',
      prompt:
        'Imagine fitting ' +
        e.name +
        ' between two tasks. What would you have to put down, move aside or switch off first? Choose one cue you already have in your day, such as closing a laptop.',
      slug: 'desk-breaks-between-video-calls',
      article: 'A desk break between video calls',
    };
  }
  if (e.category === 'Recovery') {
    return {
      title: 'Leave room for the last step',
      prompt:
        'Did you have enough time to settle after ' +
        e.name +
        ' before getting up or starting another task? Include that pause when you decide how much time to set aside next time.',
      slug: 'choose-a-yoga-practice',
      article: 'Choosing a practice for a short window',
    };
  }
  if (e.primitives.includes('Balance')) {
    return {
      title: 'A landmark in the room',
      prompt:
        'Think of the space you used for ' +
        e.name +
        '. Was there a clear patch of floor and a stable support available? Note which part of the room you would use again.',
      slug: 'yoga-in-a-small-indian-flat',
      article: 'Finding a practice space at home',
    };
  }
  if (e.subcategory.includes('Flow') || e.primitives.includes('Flow')) {
    return {
      title: 'Remember one transition',
      prompt:
        'Which change of position in ' +
        e.name +
        ' needed the most time to follow? Name the two positions on either side of that pause. You can ask a teacher to walk you through the change.',
      slug: 'hatha-vs-vinyasa',
      article: 'How class pace changes the experience',
    };
  }
  if (e.equipment[0] && e.equipment[0] !== 'None') {
    return {
      title: 'A setup worth remembering',
      prompt:
        'Where did you place the ' +
        e.equipment[0].toLowerCase() +
        ' for ' +
        e.name +
        '? If you had to interrupt the guide to rearrange the room, note what you would set up before pressing play next time.',
      slug: 'yoga-in-a-small-indian-flat',
      article: 'Making space at home',
    };
  }
  const area = e.targetAreas.find((key) => observations[key]);
  return {
    title: 'One detail to take away',
    prompt:
      'Think of the moment just after ' +
      e.name +
      '. ' +
      (area
        ? observations[area]
        : 'Which part of the movement would you want to see a teacher demonstrate again?'),
    slug: 'what-to-write-after-yoga',
    article: 'What to write after yoga',
  };
}

export function PracticeNote({ exercise }: { exercise: Exercise }) {
  const note = noteFor(exercise);
  return (
    <aside className="my-6 rounded-2xl bg-sand-100 text-[#163e33] p-5 sm:p-6" aria-label="Practice note">
      <p className="studio-label text-[#855735]">Practice note</p>
      <h2 className="font-display text-xl mt-2">{note.title}</h2>
      <p className="mt-3 leading-relaxed text-ink-600">{note.prompt}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium mt-4">
        <a href={'/blog/' + note.slug} className="underline underline-offset-4">
          {note.article}
        </a>
        <a href="/blog" className="hover:underline underline-offset-4">
          All blog articles <span aria-hidden>→</span>
        </a>
      </div>
    </aside>
  );
}
