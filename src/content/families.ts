import { mailto, photo, school } from './site';

export const familiesIndex = {
  eyebrow: 'Families',
  heading: 'The practical questions.',
  lead: 'Who the co-op is for, how enrollment works, when we meet, and everything else you are wondering.',
  cards: [
    {
      name: "Who It's For",
      body: 'The ages we teach and the families who tend to be at home here.',
      href: '/families/who-its-for/',
      image: photo.assemblyReading,
    },
    {
      name: 'Tuition & Enrollment',
      body: 'How the community is sustained, and how to request our family information packet.',
      href: '/families/tuition/',
      image: photo.knittingYarn,
    },
    {
      name: 'FAQ',
      body: 'The questions we are asked most often, answered plainly.',
      href: '/families/faq/',
      image: photo.magnifyingGlass,
    },
  ],
};

/* The school's own wording, supplied by the directors in December 2026. Their
   headings came in title case and are set in sentence case like the rest of
   the site. The header's lead is the opening sentence of their first
   paragraph, and the introduction carries on from it. */
export const whoItsFor = {
  eyebrow: "Who it's for",
  heading: 'A place for the whole family.',
  lead: 'Abiding Way welcomes homeschooling families with children from birth through twelve.',
  image: photo.assemblyReading,
  intro: [
    'We believe the years of childhood are best nurtured in a community where siblings can grow alongside one another and mothers share in the work of education.',
    'Our community makes room for children at every stage, from our youngest babies in the nursery to our older students in Form 2. Each group is thoughtfully arranged to provide an environment suited to the ages, needs, and development of the children.',
  ],
  /** The five age groups, youngest first. The FAQ's answer on ages is built from this list. */
  groups: {
    heading: 'Growing together.',
    lead: 'Our children are welcomed into five age groups, each offering an experience suited to their season of childhood.',
    items: [
      {
        name: 'Nursery',
        ages: 'Birth–23 months',
        body: 'Our youngest children are welcomed into a loving, attentive environment where they can be cared for while their mothers participate in the day. Nursing babies are welcome with their mothers, and nursery care is shared among participating mothers.',
      },
      {
        name: 'Jr. Kinderleben',
        ages: 'Ages 2–3',
        body: 'Our youngest learners enjoy a gentle introduction to the rhythms of community life through songs, stories, simple handicrafts, imaginative play, and time outdoors. These early years are filled with wonder, exploration, and the cultivation of good habits.',
      },
      {
        name: 'Kinderleben',
        ages: 'Ages 4–5',
        body: 'Through stories, songs, poetry, nature experiences, handicrafts, and purposeful play, children begin to develop a love for learning while growing in attention, independence, and good habits. Kinderleben offers a rich and joyful foundation for the years ahead.',
      },
      {
        name: 'Form 1',
        ages: 'Ages 6–9',
        body: 'Children begin their formal studies through a generous feast of living books, literature, poetry, Shakespeare retellings, picture study, composer study, foreign language, handicrafts, and movement. Through narration and regular encounters with living ideas, children grow in knowledge, attention, and understanding.',
      },
      {
        name: 'Form 2',
        ages: 'Ages 10–12',
        body: 'Older students continue their studies through increasingly rich encounters with literature, original Shakespeare plays, poetry, history, geography, art, music, foreign language, and practical arts. They are encouraged to deepen their understanding, strengthen their powers of narration, and engage thoughtfully with the ideas they encounter.',
      },
    ],
    note: 'Jr. Kinderleben and Kinderleben are reserved for younger siblings of enrolled Form 1 and Form 2 students.',
  },
  atHome: {
    heading: 'Families who feel at home here.',
    body: [
      'Abiding Way is for families who desire more than an additional day of instruction. It is for mothers who value the richness of a Charlotte Mason education, the fellowship of like-minded families, and the opportunity to cultivate a shared life centered on Christ.',
    ],
    listHeading: 'This may be a good fit for your family if…',
    items: [
      'You homeschool and desire a day of shared learning, fellowship, and meaningful experiences alongside other families.',
      'You are drawn to Charlotte Mason’s philosophy of education and want to put its principles into practice.',
      'You desire an education rooted in Christ, where faith is woven naturally into the life of the community.',
      'You value living books, beautiful ideas, good habits, and the cultivation of a lifelong love of learning.',
      'You want to be actively involved in your children’s education and are willing to contribute your gifts to the community.',
      'You can commit to consistent Wednesday attendance and regular participation throughout the school year.',
    ],
  },
  commitment: {
    heading: 'A shared commitment.',
    body: [
      'Abiding Way is a mother-led community, and its life depends upon the willing participation of each family. Mothers are expected to attend our Wednesday gatherings, prepare for and fulfill their teaching or supporting responsibilities, participate in monthly Mother’s Meetings, and share in the practical work of caring for our children and gathering space.',
      'We understand that family life brings occasional unforeseen circumstances, but consistent participation and a shared commitment to the community are essential.',
    ],
  },
  rightFit: {
    heading: 'Is Abiding Way the right fit?',
    listHeading: 'Abiding Way may not be the right fit for families who:',
    items: [
      'Are looking for a drop-off program or childcare arrangement. Mothers remain present and actively participate in the life of the community.',
      'Are looking for occasional enrichment activities rather than a consistent weekly commitment.',
      'Are unable or unwilling to share in the teaching, preparation, and practical responsibilities of the community.',
      'Are unable to participate in our monthly Mother’s Meetings.',
    ],
  },
  cta: {
    heading: 'Come and see.',
    body: 'The best way to understand the life of Abiding Way is to experience it firsthand. We would love to welcome you for a visit, introduce you to our community, and share more about what we are cultivating together.',
    primary: { label: 'Plan a visit', href: '/join/visit/' },
  },
};

/* The directors' December 2026 wording. The page no longer lists figures: fees
   and payment schedules are in the family information packet, which families
   ask for by email. The heading is the page's own name, so the header carries
   no eyebrow; its lead is the opening sentence of their first paragraph. */
export const tuition = {
  heading: 'Tuition & enrollment.',
  lead: 'Abiding Way is sustained through the shared contributions and participation of its families.',
  body: [
    'We strive to keep enrollment accessible while providing the resources, materials, and gathering space needed to cultivate a rich and meaningful educational experience.',
    'Our annual enrollment fee supports the shared life of the community, including our gathering space, educational resources, and materials.',
    'For detailed information about tuition, payment schedules, enrollment expectations, and family commitments, we invite you to request our family information packet.',
  ],
  cta: {
    body: 'We would be delighted to share more about Abiding Way and answer any questions you may have.',
    primary: { label: 'Inquire about enrollment', href: mailto('An inquiry about enrollment') },
  },
};

/** An answer is a run of paragraphs; an array within it is set as a list. */
export type FaqAnswer = (string | string[])[];

/* The directors' December 2026 wording throughout. The meeting details and the
   age groups are filled in from the school's facts and the Who It's For page,
   so the three cannot drift apart. */
export const faq = {
  eyebrow: 'FAQ',
  heading: 'Frequently asked questions.',
  lead: 'A few things you may be wondering as you get to know Abiding Way.',
  groups: [
    {
      name: 'The basics',
      items: [
        {
          q: 'When and where do you meet?',
          // school.meeting.end closes with the full stop of "p.m.", which ends the sentence.
          a: [
            `We gather on ${school.meeting.day}, ${school.meeting.season}, from ${school.meeting.start} to ${school.meeting.end} We meet at ${school.meeting.venue} in ${school.city}.`,
          ],
        },
        {
          q: 'What ages do you welcome?',
          a: [
            'Abiding Way welcomes children from birth through age twelve. Our children are grouped by age:',
            whoItsFor.groups.items.map((group) => `${group.name}: ${group.ages}`),
            whoItsFor.groups.note,
          ],
        },
        {
          q: 'Do mothers stay for the day?',
          a: [
            'Yes. Abiding Way is a mother-led community, not a drop-off program. Mothers remain present and actively participate in the life of the community through teaching, assisting, caring for younger children, and sharing in the practical responsibilities of our gatherings.',
          ],
        },
        {
          q: 'Can we visit before applying?',
          a: [
            'Absolutely! We encourage prospective families to visit on a Wednesday, meet our community, and experience a morning at Abiding Way before making a decision.',
          ],
        },
      ],
    },
    {
      name: 'Philosophy & faith',
      items: [
        {
          q: 'Do we need to follow Charlotte Mason’s philosophy at home?',
          a: [
            'Yes. Abiding Way is intended for families who are actively seeking to implement Charlotte Mason’s philosophy throughout their home education, not simply participate in a Charlotte Mason-inspired gathering once a week.',
            'You do not need to be an expert or have years of experience, but we do ask that families have a genuine commitment to learning about and applying her principles in their homes. Our shared days are meant to complement and enrich the educational life already taking place within each family.',
          ],
        },
        {
          q: 'Is Abiding Way Christian?',
          a: [
            'Yes. Abiding Way is rooted in Christ, and our faith shapes the life of our community. We begin together with Scripture, prayer, hymns, and recitation, and seek to approach every subject with an understanding of God’s goodness and truth.',
          ],
        },
        {
          q: 'Do families need to attend a particular church?',
          a: [
            'No. Our families come from a variety of church backgrounds. We are not affiliated with a particular congregation, but we do ask that families are comfortable with Christ being at the center of our community and shared days together.',
          ],
        },
      ],
    },
    {
      name: 'Mothers & community',
      items: [
        {
          q: 'What is expected of participating mothers?',
          a: [
            'Each mother has a meaningful part in the life of Abiding Way. Mothers share in teaching and classroom support, help care for younger children, prepare for their responsibilities, and participate in our monthly Mother’s Meetings. We believe the community is strongest when each family contributes willingly and consistently.',
          ],
        },
        {
          q: 'What is Mother Culture?',
          a: [
            'Mother Culture is the continued intellectual and spiritual nourishment of mothers alongside the work of raising and educating their children. At Abiding Way, we make room for mothers to continue learning, reading, discussing great ideas, and growing together through shared study and fellowship.',
          ],
        },
        {
          q: 'What if I have a baby or toddler?',
          a: [
            'We understand that many of our mothers are in seasons of caring for babies and young children. Babies under twelve months may remain with their mothers when appropriate, and nursing babies are welcome. Children twenty-three months and younger may also be cared for in our nursery. Our younger children’s groups provide a place for toddlers and preschoolers to enjoy their own age-appropriate experiences.',
          ],
        },
      ],
    },
    {
      name: 'Enrollment & practicalities',
      items: [
        {
          q: 'What does enrollment cost?',
          a: [
            'We provide a family information packet with details about annual fees, payment schedules, and other enrollment expenses. Please contact us to request a copy.',
          ],
        },
        {
          q: 'Can families join during the school year?',
          a: [
            'Possibly. Midyear enrollment is considered individually based on available space, the timing of the request, and the needs of the community. We welcome you to reach out and inquire.',
          ],
        },
        {
          q: 'What if my child has additional needs?',
          a: [
            'We welcome an honest conversation about your child’s individual needs, strengths, and circumstances. As a small, mother-led community, we have limitations in the support and accommodations we can provide. We want to understand your family’s needs and thoughtfully consider whether our environment would be a good fit.',
          ],
        },
      ],
    },
  ] satisfies { name: string; items: { q: string; a: FaqAnswer }[] }[],
  cta: {
    heading: 'Still have questions?',
    body: 'We would love to hear from you. Whether you are just beginning to explore Charlotte Mason education or are looking for a community to share in your family’s homeschool journey, we are happy to connect.',
    primary: { label: 'Inquire about Abiding Way', href: mailto('An inquiry about Abiding Way') },
  },
};

export const calendar = {
  eyebrow: 'Calendar',
  heading: 'Dates for the year.',
  lead: `${school.meeting.day}, ${school.meeting.season}.`,
  /* DRAFT — this is placeholder structure, not the real calendar. Nothing here is
     from the handbook. Replace every row with the actual 2026-2027 dates before
     families rely on it. The page shows a visible notice until this is done. */
  isDraft: true,
  terms: [
    {
      name: 'Fall term',
      window: 'September – December',
      items: [
        { date: 'Early September', label: 'First Wednesday', note: 'Term begins with assembly and a shared lunch.' },
        { date: 'Late November', label: 'Thanksgiving break', note: 'No co-op.' },
        { date: 'Mid December', label: 'Last Wednesday of the term', note: 'Handicraft exhibition and carols.' },
      ],
    },
    {
      name: 'Spring term',
      window: 'January – May',
      items: [
        { date: 'Early January', label: 'Term resumes', note: '' },
        { date: 'Spring', label: 'Spring break', note: 'No co-op.' },
        { date: 'May', label: 'Closing day', note: 'Recitations, exhibition of work, and a picnic.' },
      ],
    },
  ],
  note: 'Enrolled families receive the full dated calendar, and any changes to it, through the BAND app.',
};
