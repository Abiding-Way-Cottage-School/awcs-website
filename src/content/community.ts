import { photo } from './site';

export const communityIndex = {
  eyebrow: 'Our community',
  heading: 'What a Wednesday is really like.',
  lead: 'The shape of the day, the subjects we spread, and the women who hold it together.',
  cards: [
    {
      name: 'The Abiding Way Experience',
      body: 'What sets a Wednesday here apart from a co-op with a curriculum and a schedule.',
      href: '/community/experience/',
      image: photo.coloredPencils,
    },
    {
      name: 'A Day at Abiding Way',
      body: 'The rhythm of a Wednesday, from morning assembly to afternoon dismissal.',
      href: '/community/a-day/',
      image: photo.morningAssembly,
    },
    {
      name: 'The Feast',
      body: 'Everything we spread on the table: Shakespeare to Swedish Drill.',
      href: '/community/the-feast/',
      image: photo.firstStitch,
    },
    {
      name: 'For Mothers',
      body: 'What the co-op asks of you, and what it gives back.',
      href: '/community/for-mothers/',
      image: photo.twelfthNightLesson,
    },
  ],
};

/* The school's own wording, supplied by the directors in December 2026. Their
   headings came in title case and are set in sentence case like the rest of
   the site. */
export const experience = {
  eyebrow: 'The Abiding Way experience',
  heading: 'A rich and joyful life together.',
  lead: 'There is a certain feeling when you walk into Abiding Way on a Wednesday.',
  image: photo.coloredPencils,
  intro: [
    'Children are gathered together, mothers are nearby, beautiful things are being shared, and the day is full of conversation, discovery, and the ordinary joys of childhood. There is a rhythm to our time together, with room for wonder, friendship, and delight.',
  ],
  marks: [
    {
      name: 'More than classes',
      body: [
        'Abiding Way is about more than what happens in the classroom. The relationships we build and the life we share together are just as important.',
        'Children know one another. Mothers know one another. We share meals, conversations, laughter, and the ordinary moments that turn a gathering into a community.',
        'Our hope is that children don’t simply attend Abiding Way. They feel that they belong here.',
      ],
    },
    {
      name: 'A generous feast',
      body: [
        'We want children to encounter a rich feast of beautiful things.',
        'Through literature, poetry, music, art, Shakespeare, foreign language, handicrafts, and more, children are invited to explore the world around them and grow in their appreciation of what is good, true, and beautiful.',
        'These encounters are not simply subjects to be studied, but things to be enjoyed, appreciated, and carried with them long after the school day ends.',
      ],
    },
    {
      name: 'Learning with delight',
      body: [
        'We want children to genuinely enjoy being here.',
        'There is room for curiosity, laughter, movement, and the delight of discovering something new. Learning should awaken wonder and invite children into a lifelong love of what is good and beautiful.',
      ],
    },
    {
      name: 'Mothers are part of it',
      body: [
        'Abiding Way is a community shaped by the presence and participation of mothers.',
        'We learn alongside our children, share in their days, and contribute to the life of our community. Mothers teach, encourage, serve, and build relationships with one another as we seek to make this a meaningful part of our families’ homeschool journeys.',
      ],
    },
    {
      name: 'Christ at the center',
      body: [
        'Everything we do is rooted in Christ.',
        'We desire for our children to grow in wisdom, learning to see the goodness of God’s creation with wonder and gratitude. Our days are shaped by the desire to glorify God in all things, cultivating hearts that delight in Him and His creation.',
      ],
    },
    {
      name: 'A breath of fresh air',
      body: [
        'We hope Abiding Way feels like a breath of fresh air in the middle of the homeschool week.',
        'A place to gather, encounter beautiful things, enjoy friendship, create with our hands, sing, laugh, and return home refreshed.',
      ],
    },
  ],
  refrain: {
    text: 'Something different.\nSomething shared.\nSomething beautiful.',
  },
  cta: {
    heading: 'Come experience Abiding Way.',
  },
};

/* The school's own wording, supplied by the directors. */
export const aDay = {
  eyebrow: 'A day at Abiding Way',
  heading: 'One day a week, unhurried.',
  image: photo.morningAssembly,
  intro:
    'A Wednesday at Abiding Way is a day set apart for learning, fellowship, and shared delight. We gather to cultivate good habits, grow in wisdom, and enjoy the richness of learning alongside one another. From morning assembly to afternoon dismissal, our days follow a gentle rhythm shaped by the Charlotte Mason philosophy and the needs of our community.',
  /** The parts of the day in order. No clock times: the page describes the rhythm, not a timetable. */
  rhythm: {
    heading: 'The rhythm of our day.',
    parts: [
      {
        name: 'Morning assembly',
        body: 'We begin together with prayer, hymns, Scripture, habit training, and recitation. Assembly gives us an opportunity to grow together in character, practice what we are learning, and gather as one community before beginning the day’s lessons.',
      },
      {
        name: 'Morning lessons',
        body: 'Our mornings are filled with rich ideas and living books. Children gather for literature and narration, foreign language, Shakespeare, and poetry. Through these studies, we cultivate habits of attention, strengthen the art of expression, and invite children into the beauty of language and great stories.',
      },
      {
        name: 'Lunch & fellowship',
        body: 'We pause for lunch, giving children and mothers time to enjoy a meal together, build friendships, and share in the simple joys of community. Some of our favorite moments happen around the lunch table.',
      },
      {
        name: 'Afternoon studies',
        body: 'Our afternoons are devoted to the arts, movement, and practical skills. Through picture study, composer study, folk dancing, Swedish drill, and handicrafts, children encounter beauty, develop coordination, and cultivate an appreciation for the many forms of human creativity.',
      },
      {
        name: 'Closing & dismissal',
        body: 'We bring our day to a close, gather our things, and head home with something new to think about, share, or remember.',
      },
    ],
  },
  everyAge: {
    heading: 'A place for every age.',
    body: [
      'Our youngest children have a place in the life of our community, too. Through Kinderleben, little ones enjoy a gentle morning of stories, songs, movement, and meaningful play while our older children gather for their lessons.',
      'As a mother-led community, we share in the care and teaching of all our children. We recognize that little ones are still learning to participate in a group setting, and we approach these early years with patience, gentleness, and grace.',
    ],
  },
  bring: {
    heading: 'What to bring.',
    items: [
      'Abiding Way attire (uniform shirt with denim or khaki bottoms) and comfortable shoes',
      'A packed lunch and water bottle',
      'Any books or materials needed for your child’s assigned classes',
    ],
  },
  cta: {
    heading: 'Come spend a Wednesday with us.',
    body: 'We would love for you to experience a day at Abiding Way. Join us for assembly, sit in on our lessons, share lunch, and get a glimpse of the rhythm of our community.',
    primary: { label: 'Plan a visit', href: '/join/visit/' },
  },
};

export const theFeast = {
  eyebrow: 'The feast',
  heading: 'What we study together.',
  lead: 'We do not decide in advance what a child will love.',
  image: photo.firstStitch,
  intro: [
    'Mason used the word feast deliberately. A feast is spread out, and it is offered, and the guest eats what nourishes them.',
    'So we lay out far more than any one child will make their life’s work, and we do not apologise for the breadth. A child who never becomes a musician has still spent a year listening to Bach, and is not the same for it.',
  ],
  /* Subjects are from the handbook and are correct. The descriptions are ours. */
  groups: [
    {
      name: 'Language & literature',
      subjects: [
        { name: 'Shakespeare', body: 'Read aloud in parts, unabridged, from the beginning. Children meet the real language and rise to it.' },
        { name: 'Poetry', body: 'One poet at a time, read slowly and often, until the lines belong to the child.' },
        { name: 'Narration', body: 'Not a subject so much as the method underneath all of them: tell it back, in your own words.' },
        { name: 'Spanish', body: 'A living language learned by ear and by use, in songs, phrases and ordinary conversation.' },
      ],
    },
    {
      name: 'Beauty & making',
      subjects: [
        { name: 'Picture Study', body: 'One artist a term. Look in silence, turn the picture over, and describe it from memory.' },
        { name: 'Music & Composer Study', body: 'One composer a term, heard often enough to be recognised like a friend’s voice.' },
        { name: 'Handicrafts', body: 'Real skills making real things — knitting, sewing, clay, woodwork — finished properly and used.' },
      ],
    },
    {
      name: 'Body & motion',
      subjects: [
        { name: 'Folk Dance', body: 'Traditional dances learned together. Joyful, a little chaotic, and impossible alone.' },
        { name: 'Swedish Drill', body: 'Short, precise, whole-body exercises. Mason prized them for attention as much as for fitness.' },
        { name: 'Balance & Coordination', body: 'Deliberate practice at the physical skills that make a child at home in their own body.' },
      ],
    },
  ],
  quote: {
    text: 'The children have a right to the best we possess.',
    cite: 'Charlotte M. Mason',
  },
};

export const forMothers = {
  eyebrow: 'For mothers',
  heading: 'Every mother takes part.',
  lead: 'This is a co-op. Here is what we ask, and what you get in return.',
  image: photo.twelfthNightLesson,
  intro: [
    'Abiding Way is a parent-participation co-op, which means there is no staff to hand your children to. Every mother takes a part: teaching a subject, assisting in a room, holding babies in the nursery, setting out lunch, running the music for assembly.',
    'It is real work. It is also the reason the co-op costs what it costs, and the reason it feels like ours rather than a service we bought.',
  ],
  asks: {
    eyebrow: 'What is asked',
    heading: 'What we ask of each mother.',
    /* DRAFT — a fair description of a participation co-op, but confirm the specifics
       (how many roles, whether preparation is weekly, the background-check policy)
       against the handbook before publishing. */
    items: [
      { name: 'Be there', body: 'Wednesdays, September through May. Consistency is most of what makes a co-op work.' },
      { name: 'Take a role', body: 'One teaching or supporting role each term, matched to what you can genuinely carry this year.' },
      { name: 'Prepare', body: 'Read ahead, gather what your lesson needs, and come ready. Short lessons only work when they are prepared.' },
      { name: 'Clear a background check', body: 'Every adult who serves is checked. It helps keep every child safe.' },
    ],
  },
  gives: {
    eyebrow: 'What it gives',
    heading: 'Mother culture.',
    body: [
      'Mason wrote about mother culture — the idea that a mother must keep her own mind fed if she is to feed anyone else’s. It is easy to say and hard to do in a season of small children.',
      'A co-op helps almost by accident. You will read Shakespeare because you are teaching it. You will learn a composer because you are introducing him. You will spend a Wednesday among women who understand why a morning can be ruined by a bad reading and saved by a good one.',
    ],
    image: photo.morningAssembly,
  },
  quote: {
    text: 'Mothers, together.',
    cite: 'The sixth commitment',
  },
};
