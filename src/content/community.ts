import { photo } from './site';

export const communityIndex = {
  eyebrow: 'Our community',
  heading: 'What a Wednesday is really like.',
  lead: 'The shape of the day, the subjects we spread, and the women who hold it together.',
  image: photo.childrenWalking,
  cards: [
    {
      name: 'The Abiding Way Experience',
      body: 'What sets a Wednesday here apart from a co-op with a curriculum and a schedule.',
      href: '/community/experience/',
      image: photo.lightWall,
    },
    {
      name: 'A Day at Abiding Way',
      body: 'The rhythm of a Wednesday, from morning assembly to afternoon dismissal.',
      href: '/community/a-day/',
      image: photo.mistyField,
    },
    {
      name: 'The Feast',
      body: 'Everything we spread on the table: Shakespeare to Swedish Drill.',
      href: '/community/the-feast/',
      image: photo.watercolorSet,
    },
    {
      name: 'For Mothers',
      body: 'What the co-op asks of you, and what it gives back.',
      href: '/community/for-mothers/',
      image: photo.dancingCircle,
    },
  ],
};

export const experience = {
  eyebrow: 'The Abiding Way experience',
  heading: 'Quiet, ordered, and full of life.',
  lead: 'There is a certain feeling when you walk into Abiding Way on a Wednesday.',
  image: photo.lightWall,
  intro: [
    'Children are gathered together, mothers are nearby, beautiful things are being shared, and everyone knows what comes next. There is a rhythm to the day, but there is also room to breathe.',
    'Lessons are short and focused. Children have space to listen, think, wonder, and respond. And in between the lessons, there is plenty of childhood: friendship, conversation, movement, laughter, and time together.',
  ],
  marks: [
    {
      name: 'More Than Classes',
      body: [
        'Abiding Way is more than a collection of enrichment classes. The relationships between the lessons matter just as much.',
        'Children know one another. Mothers know one another. We share meals, conversations, and the ordinary moments that turn a gathering into a community.',
        'Our hope is that children don’t simply attend Abiding Way. They feel that they belong here.',
      ],
    },
    {
      name: 'A Generous Feast',
      body: [
        'We want children to encounter a rich and beautiful education.',
        'They listen to poetry and music, study great works of art, hear Shakespeare, practice another language, make things with their hands, move their bodies, and encounter ideas worth remembering.',
        'We want these things to inspire a lasting love for what is beautiful, true, and good.',
      ],
    },
    {
      name: 'Learning With Delight',
      body: [
        'We want children to genuinely enjoy being here.',
        'There is room for curiosity, laughter, movement, friendship, and the simple delight of discovering something new. We want learning to be something children look forward to, not something that leaves childhood feeling hurried.',
      ],
    },
    {
      name: 'Mothers Are Part of It',
      body: [
        'Abiding Way is not a drop-off program.',
        'Mothers remain part of their children’s education and part of the community itself. They teach, assist, care for younger children, share meals, encourage one another, and learn alongside their children.',
        'We want mothers to leave feeling encouraged too, reminded that they aren’t walking this road alone.',
      ],
    },
    {
      name: 'Christ at the Center',
      body: [
        'Everything we do is rooted in Christ.',
        'We want our children to grow in wisdom while learning to see the goodness of God’s creation with wonder and gratitude.',
      ],
    },
    {
      name: 'A Breath of Fresh Air',
      body: [
        'We want Abiding Way to feel like a breath of fresh air in the middle of the homeschool week.',
        'A place to come, learn something beautiful, see friends, make something with your hands, sing, laugh, and return home refreshed.',
      ],
    },
  ],
  refrain: {
    text: 'Something different.\nSomething shared.\nSomething beautiful.',
  },
  cta: {
    heading: 'Come Experience Abiding Way',
    body: 'The best way to understand Abiding Way is to experience it for yourself.',
  },
  gallery: [photo.booksHeld, photo.knittingHands, photo.candleDried],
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
    heading: 'The Rhythm of Our Day',
    parts: [
      {
        name: 'Morning Assembly',
        body: 'We begin together with prayer, hymns, Scripture, habit training, and recitation. Assembly gives us an opportunity to grow together in character, practice what we are learning, and gather as one community before beginning the day’s lessons.',
      },
      {
        name: 'Morning Lessons',
        body: 'Our mornings are filled with rich ideas and living books. Children gather for literature and narration, foreign language, Shakespeare, and poetry. Through these studies, we cultivate habits of attention, strengthen the art of expression, and invite children into the beauty of language and great stories.',
      },
      {
        name: 'Lunch & Fellowship',
        body: 'We pause for lunch, giving children and mothers time to enjoy a meal together, build friendships, and share in the simple joys of community. Some of our favorite moments happen around the lunch table.',
      },
      {
        name: 'Afternoon Studies',
        body: 'Our afternoons are devoted to the arts, movement, and practical skills. Through picture study, composer study, folk dancing, Swedish drill, and handicrafts, children encounter beauty, develop coordination, and cultivate an appreciation for the many forms of human creativity.',
      },
      {
        name: 'Closing & Dismissal',
        body: 'We bring our day to a close, gather our things, and head home with something new to think about, share, or remember.',
      },
    ],
  },
  everyAge: {
    heading: 'A Place for Every Age',
    body: [
      'Our youngest children have a place in the life of our community, too. Through Kinderleben, little ones enjoy a gentle morning of stories, songs, movement, and meaningful play while our older children gather for their lessons.',
      'As a mother-led community, we share in the care and teaching of all our children. We recognize that little ones are still learning to participate in a group setting, and we approach these early years with patience, gentleness, and grace.',
    ],
  },
  bring: {
    heading: 'What to Bring',
    items: [
      'Abiding Way attire (uniform shirt with denim or khaki bottoms) and comfortable shoes',
      'A packed lunch and water bottle',
      'Any books or materials needed for your child’s assigned classes',
    ],
  },
  cta: {
    heading: 'Come Spend a Wednesday With Us',
    body: 'We would love for you to experience a day at Abiding Way. Join us for assembly, sit in on our lessons, share lunch, and get a glimpse of the rhythm of our community.',
    primary: { label: 'Plan a Visit', href: '/join/visit/' },
  },
};

export const theFeast = {
  eyebrow: 'The feast',
  heading: 'A wide table, generously set.',
  lead: 'We do not decide in advance what a child will love.',
  image: photo.watercolorSet,
  intro: [
    'Mason used the word feast deliberately. A feast is not a diet plan; nobody weighs what is taken. It is spread out, and it is offered, and the guest eats what nourishes them.',
    'So we lay out far more than any one child will make their life’s work, and we do not apologise for the breadth. A child who never becomes a musician has still spent a year listening to Bach, and is not the same for it.',
  ],
  /* Subjects are from the handbook and are correct. The descriptions are ours. */
  groups: [
    {
      name: 'Language & literature',
      image: photo.bookPages,
      subjects: [
        { name: 'Shakespeare', body: 'Read aloud in parts, unabridged, from the beginning. Children meet the real language and rise to it.' },
        { name: 'Poetry', body: 'One poet at a time, read slowly and often, until the lines belong to the child.' },
        { name: 'Narration', body: 'Not a subject so much as the method underneath all of them: tell it back, in your own words.' },
        { name: 'Spanish', body: 'A living language learned by ear and by use, in songs, phrases and ordinary conversation.' },
      ],
    },
    {
      name: 'Beauty & making',
      image: photo.woolBasket,
      subjects: [
        { name: 'Picture Study', body: 'One artist a term. Look in silence, turn the picture over, and describe it from memory.' },
        { name: 'Music & Composer Study', body: 'One composer a term, heard often enough to be recognised like a friend’s voice.' },
        { name: 'Handicrafts', body: 'Real skills making real things — knitting, sewing, clay, woodwork — finished properly and used.' },
      ],
    },
    {
      name: 'Body & motion',
      image: photo.childrenWalking,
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
  heading: 'You are not dropping them off.',
  lead: 'This is a co-op. It asks something of you, and it gives more back.',
  image: photo.dancingCircle,
  intro: [
    'Abiding Way is a parent-participation co-op, which means there is no staff to hand your children to. Every mother takes a part: teaching a subject, assisting in a room, holding babies in the nursery, setting out lunch, running the music for assembly.',
    'It is real work. It is also the reason the co-op costs what it costs, and the reason it feels like ours rather than a service we bought.',
  ],
  asks: {
    eyebrow: 'What is asked',
    heading: 'The commitment, plainly.',
    /* DRAFT — a fair description of a participation co-op, but confirm the specifics
       (how many roles, whether preparation is weekly, the background-check policy)
       against the handbook before publishing. */
    items: [
      { name: 'Be there', body: 'Wednesdays, September through May. Consistency is most of what makes a co-op work.' },
      { name: 'Take a role', body: 'One teaching or supporting role each term, matched to what you can genuinely carry this year.' },
      { name: 'Prepare', body: 'Read ahead, gather what your lesson needs, and come ready. Short lessons only work when they are prepared.' },
      { name: 'Clear a background check', body: 'Every adult who serves is checked. It is a small cost and a plain kindness to every family here.' },
    ],
  },
  gives: {
    eyebrow: 'What it gives',
    heading: 'Mother culture.',
    body: [
      'Mason wrote about mother culture — the idea that a mother must keep her own mind fed if she is to feed anyone else’s. It is easy to say and hard to do in a season of small children.',
      'A co-op helps almost by accident. You will read Shakespeare because you are teaching it. You will learn a composer because you are introducing him. You will spend a Wednesday among women who understand why a morning can be ruined by a bad reading and saved by a good one.',
      'Most mothers tell us this is the part they did not expect.',
    ],
    image: photo.armsLinked,
  },
  quote: {
    text: 'Mothers, together.',
    cite: 'The sixth commitment',
  },
};
