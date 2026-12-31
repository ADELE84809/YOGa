// The IDs match former guide slugs so redirects can land on a specific question.
const topics = [
  [
    'Back, neck and shoulders',
    [
      [
        'back-pain-low',
        'Lower back pain',
        'Which parts of class involve bending or twisting? Can you show me the transitions before I decide whether to join?',
      ],
      [
        'back-pain-upper',
        'Upper back pain',
        'Do we spend long periods in one position? Can I pause and change position on my own schedule?',
      ],
      [
        'sciatica',
        'Sciatica',
        'Could I see a list of the seated and standing movements to discuss with my clinician first?',
      ],
      [
        'herniated-disc',
        'Herniated disc',
        'How would you handle the movement limits my clinician has given me if the rest of the group moves ahead?',
      ],
      [
        'neck-pain',
        'Neck pain',
        'Can I follow spoken instructions without turning to watch the front of the room?',
      ],
      [
        'shoulder-pain',
        'Shoulder pain',
        'How much of the class involves reaching overhead or supporting weight with the arms? Can I skip those sections?',
      ],
    ],
  ],
  [
    'Joints, bones, hands and feet',
    [
      [
        'knee-pain',
        'Knee pain',
        'How often does the group kneel or get up from the floor? Is there a version that stays in a chair?',
      ],
      [
        'hip-pain',
        'Hip pain',
        'Is sitting cross-legged expected? Can I use a different position for the opening and closing discussion?',
      ],
      [
        'arthritis',
        'Arthritis',
        'Can I choose a shorter practice on the day and change my booking if my needs change?',
      ],
      [
        'osteoporosis',
        'Osteoporosis',
        'What experience do you have working within individual movement restrictions? Can we review my clinician’s guidance privately?',
      ],
      [
        'plantar-fasciitis',
        'Plantar fasciitis',
        'What is your footwear policy, and how long is the longest standing section?',
      ],
      [
        'carpal-tunnel',
        'Carpal tunnel syndrome',
        'Does the sequence include weight on the hands? Are hands-free options explained before each transition?',
      ],
      [
        'tennis-elbow',
        'Tennis elbow',
        'Which activities involve gripping a strap or leaning on the arms? Can I observe those parts?',
      ],
    ],
  ],
  [
    'Energy, headaches and sleep',
    [
      [
        'fibromyalgia',
        'Fibromyalgia',
        'Can I join for part of a session without a requirement to complete a set number of movements?',
      ],
      [
        'chronic-fatigue',
        'Chronic fatigue',
        'Can I preview the session without participating? Are there fixed increases in activity from week to week?',
      ],
      [
        'migraines',
        'Migraine',
        'What are the lights, music, scents and temperature like in the room? Can I choose a place near the exit?',
      ],
      [
        'headaches-tension',
        'Tension headaches',
        'Do you offer a quiet session without screens or amplified sound? Can I leave early if needed?',
      ],
      ['insomnia', 'Insomnia', 'When does the evening session finish, and what happens in the last few minutes?'],
      [
        'sleep-apnea',
        'Sleep apnea',
        'Does the class include reclining or breathing exercises? Can I opt out and follow my care team’s instructions?',
      ],
    ],
  ],
  [
    'Comfort, stress and mental health',
    [
      [
        'anxiety',
        'Anxiety',
        'Can I keep my eyes open and choose a different focus during breath awareness or guided quiet time?',
      ],
      [
        'depression',
        'Depression',
        'Can I attend without speaking in a group or sharing a personal goal? What if I miss a week?',
      ],
      [
        'stress',
        'Stress',
        'Will the teacher explain the plan at the start? Is there time to pause between activities?',
      ],
      [
        'burnout',
        'Burnout',
        'Can I drop in without committing to a series, tracking goals or doing practice assignments at home?',
      ],
      [
        'ptsd',
        'Post-traumatic stress disorder (PTSD)',
        'Can I request no physical contact, choose where I sit and step out without explaining why?',
      ],
    ],
  ],
];

export async function publishChoices({ save, base }) {
  const title = 'Choosing a yoga class with a health concern | GlobalYogaCourse';
  const summary =
    'Questions to ask a yoga teacher about access, class pace, room setup, physical contact and personal limits before booking a session.';
  const body = `
    <header>
      <a href="/" class="logo"><img src="/lotus.svg" width="34" height="34" alt="">GlobalYogaCourse</a>
      <a href="/sitemap">Site map</a>
    </header>
    <main>
      <h1>Choosing a yoga class with a health concern</h1>
      <p>Ask your healthcare professional whether a class suits you and what limits apply. A teacher can explain the session and the choices available. This guide offers questions for that conversation and makes no treatment recommendations.</p>
      <p>You can ask for an accommodation without sharing your diagnosis with the group. Start with a practical request such as “Could we talk privately about the class setup before I book?”</p>
      <nav aria-label="Jump to a topic">${topics.map(([label], i) => '<a href="#group-' + i + '">' + label + '</a>').join('')}</nav>
      ${topics
        .map(
          ([label, entries], i) => `
        <section aria-labelledby="group-${i}">
          <h2 id="group-${i}">${label}</h2>
          <ul>${entries
            .map(
              ([slug, topic, question]) => `
            <li id="${slug}"><h3>${topic}</h3><p>${question}</p></li>`,
            )
            .join('')}</ul>
        </section>`,
        )
        .join('')}
      <h2>Before you book</h2>
      <p>Ask for a specific example of how the teacher would accommodate your request. If you’re unsure about a movement, share the class outline with your care team before deciding. Keep following your existing care plan.</p>
      <p>For ME/CFS, the <a href="https://www.cdc.gov/me-cfs/management/index.html">CDC’s guide to activity management</a> explains why individual limits matter. For sleep apnea, the <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/treatment">National Heart, Lung, and Blood Institute</a> describes treatments to discuss with your clinician.</p>
      <p>The National Center for Complementary and Integrative Health covers <a href="https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety">yoga safety and adaptations</a> and <a href="https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety">meditation and mindfulness safety</a>.</p>
    </main>`;
  await save('/yoga-for', { title, url: base + '/yoga-for', summary }, body, true);
}
