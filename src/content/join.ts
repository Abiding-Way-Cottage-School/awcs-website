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
      image: photo.questionAtAssembly,
    },
    {
      name: 'Apply',
      body: 'How enrollment works, from the first inquiry to registration.',
      href: '/join/apply/',
      image: photo.childrenAtTable,
    },
  ],
};

/* Both pages below carry the school's own wording, supplied by the directors
   in December 2026, with their headings set in sentence case like the rest of
   the site. Each closes on the school's email address, shown under the button
   as they wrote it. */
export const visit = {
  eyebrow: 'Visit us',
  heading: 'Spend a Wednesday with us.',
  lead: 'Bring your children. Stay for the morning. Get to know our community.',
  image: photo.questionAtAssembly,
  intro: [
    'The best way to understand the life of Abiding Way is to experience it firsthand. We welcome prospective families to join us for a Wednesday morning and see something of our shared days: the gathering, the lessons, the friendships, and the many ways mothers and children learn and grow together.',
    'If you are interested in learning more about Abiding Way, we would love to hear from you.',
  ],
  steps: {
    heading: 'How to get started.',
    items: [
      {
        name: 'Get in touch',
        body: 'Reach out to us and tell us a little about your family and the ages of your children. We will be happy to send you our family information packet.',
      },
      {
        name: 'Review the information',
        body: 'Our packet provides an overview of our philosophy, community life, expectations, and enrollment details. Take some time to read through it and consider whether Abiding Way may be a good fit for your family.',
      },
      {
        name: 'Complete the interest form',
        body: 'If you would like to take the next step, complete the interest form included with the information we send.',
      },
      {
        name: 'Schedule a visit',
        body: 'Once we receive your interest form, we will be in touch to arrange a Wednesday for your family to visit and experience a morning at Abiding Way.',
      },
    ],
  },
  practical: {
    heading: 'What to expect.',
    /** A line break in a body is kept on the page. */
    items: [
      {
        name: 'Where',
        // The part of town only; the address goes to a family with their visit date.
        body: `${school.meeting.area}\nWe will send the address when we arrange your visit.`,
      },
      {
        name: 'When',
        // school.meeting.end closes with the full stop of "p.m.", which ends the sentence.
        body: `${school.meeting.day}, ${school.meeting.season}, from ${school.meeting.start} to ${school.meeting.end}`,
      },
      {
        name: 'During your visit',
        body: 'Join us for assembly, lessons, and time together. You are welcome to stay through lunch and spend time getting to know the mothers and children.',
      },
      {
        name: 'What to bring',
        body: 'A packed lunch for your family and water bottles. Comfortable clothing is recommended.',
      },
    ],
  },
  cta: {
    heading: 'We would love to hear from you.',
    body: 'Taking the time to learn about a community and discern whether it is the right fit for your family is an important part of the process. We would be glad to begin that conversation with you.',
    primary: { label: 'Begin with an inquiry', href: mailto('An inquiry about Abiding Way') },
  },
};

export const apply = {
  eyebrow: 'Apply',
  heading: 'Begin your journey with Abiding Way.',
  lead: 'We are now welcoming interest for the 2027–2028 school year.',
  intro: [
    'We believe joining a community is about more than completing a form. It begins with getting to know one another, understanding what we share, and discerning whether Abiding Way is a good fit for your family.',
    'Our enrollment process gives families time to learn about our community and experience a Wednesday before making a commitment.',
  ],
  process: {
    heading: 'The enrollment process.',
    steps: [
      {
        name: 'Begin with an inquiry',
        body: 'Reach out to us and tell us a little about your family and the ages of your children. We would love to hear from you.',
      },
      {
        name: 'Receive the family information packet',
        body: 'We will send you our information packet, which includes an overview of our philosophy, community life, family commitments, and enrollment details. We encourage you to take time to read through it and consider whether Abiding Way aligns with your family’s approach to home education.',
      },
      {
        name: 'Complete the interest form',
        body: 'If you would like to take the next step, complete the interest form provided with your information packet. This helps us get to know your family a little better.',
      },
      {
        name: 'Visit Abiding Way',
        body: 'After receiving your interest form, we will be in touch to arrange a Wednesday visit. You and your children will have an opportunity to experience our shared day, meet the mothers and children, and get a feel for the life of our community.',
      },
      {
        name: 'Have a conversation with the directors',
        body: 'Following your visit, we will arrange a conversation with your family. This gives us an opportunity to get to know one another better, answer any remaining questions, and discern whether Abiding Way is the right fit.',
      },
    ],
  },
  registration: {
    heading: 'Registration & enrollment.',
    body: [
      'Registration for the 2027–2028 school year opens in March. Families invited to join Abiding Way will receive instructions to begin enrollment through the Family Portal.',
      'The Family Portal is where invited families complete the enrollment process, submit required forms, review important documents, and access enrollment details and fees. A director will provide access and guidance for completing these steps.',
    ],
  },
  cta: {
    heading: 'Ready to begin?',
    body: 'We would love to hear from your family. Reach out to the directors, and we will be happy to send you our Family Information Packet and help you take the first step.',
    primary: { label: 'Email the directors', href: mailto('Family information packet') },
  },
};
