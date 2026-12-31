import type { Course } from './types';

export const courses: Course[] = [
  {
    id: 'yoga-foundations',
    title: 'Yoga Foundations Masterclass',
    subtitle: 'Build a strong, safe, and sustainable yoga practice from the ground up.',
    price: 29,
    originalPrice: 1500,
    duration: '1.5 hours',
    audience: 'Beginner friendly',
    description:
      'A comprehensive introduction to yoga that covers fundamental poses, breathing techniques, and the philosophy behind the practice. Perfect for complete beginners or those wanting to refine their foundations.',
    curriculum: [
      {
        title: 'Welcome & Foundation Philosophy',
        duration: '10 min',
        description: 'Introduction to yoga principles and what to expect.',
      },
      {
        title: 'Breath as Foundation',
        duration: '15 min',
        description: 'Learn diaphragmatic breathing and its role in practice.',
      },
      {
        title: 'Standing Poses Breakdown',
        duration: '25 min',
        description: 'Mountain, Warrior I & II, Triangle — alignment and modifications.',
      },
      {
        title: 'Floor Poses & Sun Salutation',
        duration: '25 min',
        description: 'Downward dog, cobra, child pose, and the full sun salutation A flow.',
      },
      {
        title: 'Putting It Together: Your First Flow',
        duration: '15 min',
        description: 'A guided 15-minute flow sequence using everything learned.',
      },
    ],
    learnings: [
      'Correct alignment for 15+ foundational yoga poses',
      'How to link breath with movement (vinyasa)',
      'Safe modifications for every body type',
      'A complete 15-minute daily practice sequence',
      'Understanding of yoga philosophy and its practical application',
    ],
    benefits: [
      'Build confidence in your practice from day one',
      'Learn alignment cues for foundational poses',
      'Establish a sustainable home practice',
      'Understand the mind-body connection in yoga',
    ],
    instructor: {
      name: 'GlobalYogaCourse team',
      bio: 'The team assembled this introduction to foundational poses and breathing exercises.',
    },
    faqs: [
      { q: 'Do I need any equipment?', a: 'Just a yoga mat. A strap and two blocks are helpful but optional.' },
      {
        q: 'Is this suitable if I have never done yoga?',
        a: 'Yes. This course is designed for complete beginners.',
      },
      {
        q: 'How long do I have access?',
        a: 'The outline and related practice tools are free to explore. Paid enrolment is closed.',
      },
    ],
  },
  {
    id: '7-day-transformation',
    title: '7-Day Yoga Practice Plan',
    subtitle: 'Plan a week of mobility, balance, breathing and meditation.',
    price: 399,
    originalPrice: 3000,
    duration: '7 days',
    audience: 'All levels',
    description:
      'Start with a check-in and try a different practice each day. The week covers mobility, strength, flexibility and meditation before you design your own routine.',
    isLaunchOffer: false,
    savings: 2601,
    curriculum: [
      {
        title: 'Day 1: Foundation & Assessment',
        duration: '30 min',
        description: 'Personal wellness assessment and foundational movement practice.',
      },
      {
        title: 'Day 2: Mobility & Breath',
        duration: '35 min',
        description: 'Joint mobility sequences and breathing techniques for energy.',
      },
      {
        title: 'Day 3: Strength & Stability',
        duration: '40 min',
        description: 'Building core strength and balance through structured sequences.',
      },
      {
        title: 'Day 4: Flexibility & Release',
        duration: '35 min',
        description: 'Deep stretching and myofascial release techniques.',
      },
      {
        title: 'Day 5: Flow & Integration',
        duration: '45 min',
        description: 'Connecting all elements through a comprehensive vinyasa flow.',
      },
      {
        title: 'Day 6: Mindfulness & Meditation',
        duration: '30 min',
        description: 'Guided meditation and mindfulness practices for mental clarity.',
      },
      {
        title: 'Day 7: Your Personal Practice',
        duration: '40 min',
        description: 'Building your sustainable personal routine with the routine builder.',
      },
    ],
    learnings: [
      'A complete 7-day progressive practice system',
      'How to use your check-in to plan your practice',
      'Daily routines you can continue beyond the program',
      'Breathing, meditation, and movement integration',
      'How to build a sustainable personal wellness routine',
    ],
    benefits: [
      'Explore seven different practice themes',
      'Personalized guidance every step of the way',
      'Build habits that last beyond the program',
      'Comprehensive approach: movement, breath, and mind',
      'A searchable library of movements and guided sequences',
    ],
    instructor: {
      name: 'GlobalYogaCourse team',
      bio: 'The team organised this sequence around short daily practices and reflection.',
    },
    faqs: [
      {
        q: 'How are suggestions made?',
        a: 'The practice tools match your goals and experience to the exercise library using rules in your browser.',
      },
      { q: 'Can beginners do this?', a: 'Yes. The program adapts to all levels based on your assessment.' },
      { q: 'What if I miss a day?', a: 'You can complete each day at your own pace. The program is self-paced.' },
      {
        q: 'Can I enrol today?',
        a: 'You can preview the outline and use the free tools while paid enrolment is closed.',
      },
    ],
  },
];
