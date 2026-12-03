import { mailto, photo, school } from './site';

export const home = {
  hero: {
    // A sentence rather than school.tagline's small-caps label: the hero has the
    // room for it, and it says what the co-op is to someone who has never heard
    // of Charlotte Mason. school.tagline still carries the page titles.
    lead: 'A Christ-centered Charlotte Mason enrichment community for homeschooling families.',
    image: photo.childrenAtTable,
    primary: { label: 'Visit us', href: '/join/visit/' },
    secondary: { label: 'Our philosophy', href: '/about/philosophy/' },
  },

  welcome: {
    eyebrow: 'Welcome',
    heading: 'A quiet place to learn together.',
    lead: 'We are mothers teaching our own children, and gladly sharing the work.',
    body: [
      'Abiding Way Cottage School is a Christ-centered Charlotte Mason enrichment community for homeschooling families in Jacksonville. We meet one day each week to share the subjects that are especially rich when experienced together — Shakespeare read aloud in a room full of voices, a folk dance that needs more than one pair of feet, a painting looked at slowly and then described from memory.',
      'Every family participates. We teach, assist, and carry the day together, creating a small, beautiful community where children learn alongside one another and mothers don’t have to carry the work alone.',
    ],
    image: photo.readingAloud,
    link: { label: 'Read our story', href: '/about/story/' },
  },

  /** The school-age forms, in Charlotte Mason's sense. Ages here should match families.ts. */
  forms: {
    eyebrow: 'Who it’s for',
    heading: 'For children ages 6 to 12.',
    body: 'Charlotte Mason grouped children into forms rather than grades, each spanning a few years. Abiding Way has two.',
    items: [
      { name: 'Form 1', ages: 'Ages 6–9' },
      { name: 'Form 2', ages: 'Ages 10–12' },
    ],
  },

  /** The three pillars, each linking into the section that explains it. */
  pillars: {
    eyebrow: 'What we are about',
    heading: 'What matters most to us.',
    items: [
      {
        name: 'A living education',
        body: 'Whole books by authors who loved their subject, and narration instead of worksheets. Children tell back what they heard in their own words.',
        href: '/about/philosophy/',
        linkLabel: 'Our philosophy',
        image: photo.writingAtTable,
      },
      {
        name: 'A generous feast',
        body: 'A rich feast of living ideas through Shakespeare, poetry, literature, music, art, language, movement, and handicrafts.',
        href: '/community/the-feast/',
        linkLabel: 'The feast',
        image: photo.firstStitch,
      },
      {
        name: 'Mothers, together',
        body: 'This is a co-op, not a drop-off. We teach beside each other and are better for the company.',
        href: '/community/for-mothers/',
        linkLabel: 'For mothers',
        image: photo.twelfthNightLesson,
      },
    ],
  },

  atmosphere: {
    eyebrow: 'The atmosphere we keep',
    image: photo.lightWall,
  },

  day: {
    eyebrow: 'A day at Abiding Way',
    heading: 'One day a week, unhurried.',
    /** Joined with a dot in the page, hidden from screen readers like every other separator. */
    leadParts: [school.meeting.day, school.meeting.hours, school.meeting.season],
    body: [
      'Our Wednesdays begin together with assembly, followed by short lessons in small mixed-age groups, a shared lunch, and afternoon studies.',
      'Throughout the year, our children enjoy a generous Charlotte Mason feast including:',
    ],
    subjects: [
      'Shakespeare',
      'Poetry',
      'Literature & Narration',
      'Spanish',
      'Picture Study',
      'Composer Study',
      'Handicrafts',
      'Folk Dance',
      'Swedish Drill',
    ],
    after:
      'Each subject is approached through living ideas, beautiful materials, short lessons, and attentive participation.',
    image: photo.knittingYarn,
    link: { label: 'See the full day', href: '/community/a-day/' },
  },

  give: {
    eyebrow: 'Support the school',
    heading: 'Help set the table.',
    body: 'Every child deserves a generous feast of living ideas, beautiful things, and meaningful work. Your support helps us provide the books, materials, and resources that make this possible for our community.',
    /** The one-line ask, set above the ways to give. */
    closing: 'Help us set the table.',
    image: photo.bowlLinen,
  },

  visit: {
    eyebrow: 'Come and see.',
    heading: 'You are welcome to visit.',
    body: 'The best way to understand Abiding Way is to experience it for yourself. Come spend a Wednesday with us, meet our families, and see the rhythm of our school firsthand.',
    image: photo.fieldGolden,
    primary: { label: 'Plan a visit', href: '/join/visit/' },
    /** Sits beneath the button as a plain link rather than beside it as a second button. */
    secondary: { label: 'Email the directors', href: mailto('Hello from a prospective family') },
  },
};

export type GivingMethod = {
  id: string;
  name: string;
  detail: string;
  note: string;
  href: string | null;
  cta: string | null;
  available: boolean;
};

/**
 * Ways to give. Add an entry and every giving section renders it; no other file
 * needs to change. `available: false` renders a method as coming soon.
 * Card and recurring giving need a server — see docs/ROADMAP.md.
 */
export const givingMethods: GivingMethod[] = [
  {
    id: 'venmo',
    name: 'Venmo',
    detail: school.venmoHandle,
    note: 'The simplest way to give today. Please add a note saying what the gift is for.',
    href: school.venmoUrl,
    cta: 'Give with Venmo',
    available: true,
  },
  {
    id: 'card',
    name: 'Card or bank transfer',
    detail: 'Coming soon',
    note: 'We are setting up online giving by card, including recurring monthly support.',
    href: null,
    cta: null,
    available: false,
  },
  {
    id: 'other',
    name: 'Another way to give',
    detail: 'By arrangement',
    note: 'A check, a gift of books or materials, or a matching gift through your employer.',
    href: mailto('Giving to Abiding Way Cottage School'),
    cta: 'Write to us',
    available: true,
  },
];
