import { mailto, photo, school } from './site';

export const joinIndex = {
  eyebrow: 'Join us',
  heading: 'Come and see.',
  lead: 'The best way to get to know us is to visit.',
  cards: [
    {
      name: 'Visit Us',
      body: 'Spend a Wednesday with us before you decide anything.',
      href: '/join/visit/',
      image: photo.raisedHand,
    },
    {
      name: 'Apply',
      body: 'How enrollment works, from the interest form to registration.',
      href: '/join/apply/',
      image: photo.childrenAtTable,
    },
  ],
};

export const visit = {
  eyebrow: 'Visit us',
  heading: 'Spend a Wednesday with us.',
  lead: 'Bring your children. Stay for the morning. Ask anything.',
  image: photo.raisedHand,
  intro: [
    'The best way to understand a co-op is to stand in the middle of one. Reading about narration is not the same as watching a nine-year-old tell back a scene from Shakespeare without a note in front of her.',
    'So we would rather you came and saw. Write to us with your family’s names and the ages of your children, and we will find a Wednesday that works.',
  ],
  /* DRAFT — a sensible visit process, not taken from the handbook. Confirm the
     steps, and whether visits are limited to particular weeks in the term. */
  steps: [
    { name: 'Write to us', body: 'Tell us a little about your family and the ages of your children. A sentence or two is plenty.' },
    { name: 'We find a date', body: 'One of the directors will reply with a Wednesday that suits, and what to expect when you arrive.' },
    { name: 'Come for the morning', body: 'Arrive at 9:30. Sit in on assembly and lessons. Eat lunch with the mothers.' },
    { name: 'Take your time', body: 'There is no pressure to decide on the day. Go home, talk it over, and write again when you are ready.' },
  ],
  practical: {
    eyebrow: 'On the day',
    heading: 'What to expect.',
    items: [
      { name: 'Where', body: `${school.meeting.venue}, ${school.meeting.street}, ${school.meeting.cityStateZip}.`, href: school.meeting.mapUrl },
      { name: 'When', body: `Arrive at ${school.meeting.start}; we begin with assembly and finish at ${school.meeting.end}` },
      { name: 'Bring', body: 'A packed lunch for your family and a water bottle each. Nothing else is needed.' },
      { name: 'Wear', body: 'Comfortable clothes and shoes you can move in. We go outside at lunch in most weather.' },
    ],
  },
  cta: {
    heading: 'Ask for a Wednesday.',
    body: 'Tell us the ages of your children and roughly when you would like to come.',
    primary: { label: 'Email the directors', href: mailto('We would like to visit') },
  },
};

export const apply = {
  eyebrow: 'Apply',
  heading: 'How a family joins.',
  lead: 'We are now accepting interest forms for the 2027–2028 year.',
  intro: [
    'We keep the co-op small on purpose, so enrollment starts with a conversation. There are four steps.',
  ],
  /* The process as the directors gave it in December 2026: interest form, visit,
     interview, then registration, which opens in March. */
  steps: [
    { name: 'Fill out an interest form', body: 'Tell us about your family. We are accepting interest forms now for the 2027–2028 year.' },
    { name: 'Visit', body: 'Come for a Wednesday morning and see the day for yourself.' },
    { name: 'Interview', body: 'After your visit, we will arrange an interview with your family.' },
    { name: 'Register', body: 'Registration opens in March.' },
  ],
  portalNote: {
    eyebrow: 'Family portal',
    heading: 'Once you are enrolled.',
    body: 'Enrolled families use the Family Portal to sign the co-op’s forms, find the documents they need and keep track of fees. A director adds your email address once your place is confirmed; until then, everything happens by email, which works perfectly well.',
  },
  cta: {
    heading: 'Ready to begin?',
    body: 'Email the directors and we will send you the interest form for 2027–2028.',
    primary: { label: 'Ask for the interest form', href: mailto('Interest form for 2027–2028') },
    secondary: { label: 'Plan a visit', href: '/join/visit/' },
  },
};
