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
      image: photo.castingOn,
    },
    {
      name: 'For Mothers',
      body: 'What the co-op asks of you, and what it gives back.',
      href: '/community/for-mothers/',
      image: photo.chalkboardLesson,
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

/* The school's own wording, supplied by the directors in December 2026. Their
   headings came in title case and are set in sentence case like the rest of
   the site; the subjects keep their capitals, as the names of things. The
   header's lead is the opening line of their copy. */
export const theFeast = {
  eyebrow: 'The feast',
  heading: 'A generous feast of ideas.',
  lead: 'At Abiding Way, we believe children deserve an education rich in beauty, goodness, and truth.',
  image: photo.castingOn,
  intro: [
    'Charlotte Mason described education as a feast, and we embrace that vision. Rather than narrowing a child’s education to a handful of subjects or interests, we offer a generous variety of living ideas through literature, art, music, language, nature, and the practical arts.',
    'We don’t decide in advance what a child will love or where their particular interests will lead. We simply set the table with good things, giving each child the opportunity to discover, appreciate, and grow through them.',
    'A child may never become a musician, but a lifetime of listening to beautiful music is still a gift. They may never take up painting, but learning to appreciate the work of great artists enriches their understanding of the world. Each encounter has something to offer.',
  ],
  groups: [
    {
      name: 'Language & literature',
      subjects: [
        {
          name: 'Shakespeare',
          body: 'Children are introduced to the stories and language of Shakespeare through age-appropriate retellings in Form 1 and readings from the original plays in Form 2. Through regular encounters with his works, children become familiar with the characters, stories, and beauty of Shakespeare’s language.',
        },
        {
          name: 'Poetry',
          body: 'We enjoy the works of great poets, spending time with their words and returning to favorite poems throughout the term. Through regular reading and recitation, poetry becomes a familiar and treasured part of childhood.',
        },
        {
          name: 'Living Books & Narration',
          body: 'We fill our days with living books that introduce children to great ideas, memorable characters, and faraway places. Through narration, children learn to gather their thoughts and express what they have heard and understood in their own words.',
        },
        {
          name: 'Spanish',
          body: 'Children develop an ear for another language through songs, conversation, stories, and everyday expressions, becoming familiar with Spanish through regular use.',
        },
      ],
    },
    {
      name: 'Beauty & making',
      subjects: [
        {
          name: 'Picture Study',
          body: 'Children spend time looking closely at the work of great artists, learning to notice details, appreciate beauty, and become familiar with the paintings and artists they encounter.',
        },
        {
          name: 'Music & Composer Study',
          body: 'We introduce children to the works of great composers, listening regularly and becoming familiar with the music and lives of those who have shaped the musical world.',
        },
        {
          name: 'Handicrafts',
          body: 'Through practical work such as knitting, sewing, clay, and other traditional crafts, children develop useful skills, patience, and an appreciation for making beautiful and lasting things with their hands.',
        },
      ],
    },
    {
      name: 'Body & movement',
      subjects: [
        {
          name: 'Folk Dance',
          body: 'Children learn traditional dances from various cultures, enjoying music, movement, and the pleasure of dancing together.',
        },
        {
          name: 'Swedish Drill',
          body: 'Through simple, purposeful exercises, children develop coordination, physical control, attention, and good habits of movement.',
        },
      ],
    },
  ],
  quote: {
    text: 'The children have a right to the best we possess.',
    cite: 'Charlotte M. Mason',
  },
  cta: {
    heading: 'Come and experience the feast.',
    body: 'The feast is best experienced together. We invite you to visit Abiding Way, meet our community, and see the richness of a Charlotte Mason education in practice.',
    primary: { label: 'Plan a visit', href: '/join/visit/' },
    secondary: { label: 'Explore our philosophy', href: '/about/philosophy/' },
  },
};

/* The school's own wording, supplied by the directors in December 2026, with
   their headings set in sentence case. The header's lead is the opening
   sentence of their first paragraph, and the introduction carries on from it. */
export const forMothers = {
  eyebrow: 'For mothers',
  heading: 'A community for mothers, too.',
  lead: 'At Abiding Way, education is a shared undertaking.',
  image: photo.chalkboardLesson,
  intro: [
    'Mothers are not simply bringing their children to learn; they are part of the life of the community, contributing their gifts, sharing in the work, and growing alongside their children.',
    'Our days are shaped by the participation of each family. Mothers take part in teaching, assisting, caring for little ones, and helping create an atmosphere in which children can flourish. It is a meaningful commitment, but one that brings its own rewards.',
  ],
  asks: {
    heading: 'What we ask of each mother.',
    items: [
      {
        name: 'Be present',
        body: 'Abiding Way meets on Wednesdays, September through May. Consistent participation allows us to build a dependable community in which mothers and children grow together.',
      },
      {
        name: 'Share in the work',
        body: 'Each mother contributes through teaching and supporting the life of the community. Mothers take on teaching or supporting responsibilities throughout the year, as well as helping with Kinderleben, nursery, and the practical needs of our gathering.',
      },
      {
        name: 'Come prepared',
        body: 'Whether teaching a lesson or assisting in a classroom, each mother plays a part in making the day meaningful. Preparation, attentiveness, and a willingness to serve help create a rich and welcoming learning environment.',
      },
      {
        name: 'Help care for our community',
        body: 'Every family shares responsibility for the spaces we use and the children entrusted to our care. This includes helping with setup, cleanup, and the everyday needs of our gathering. All mothers serving in the community complete a background check as part of our commitment to the safety of every child.',
      },
    ],
  },
  motherCulture: {
    heading: 'Mother culture.',
    body: [
      'Charlotte Mason believed that a mother’s own intellectual and spiritual life should continue to be nourished alongside the work of raising her children. She called this Mother Culture.',
      'The years of motherhood, particularly those spent caring for young children, can leave little room for a mother’s own learning and interests. We believe these years need not be set apart from a life of continued growth.',
      'At Abiding Way, mothers share in the same rich feast offered to their children. We encounter great literature, poetry, art, music, and ideas together. We read, discuss, prepare lessons, exchange encouragement, and learn from one another.',
      'Just as importantly, we find friendship among women who share a love for home, family, faith, and the education of their children. We believe that mothers, too, need a community in which they are encouraged, supported, and given room to grow.',
    ],
    image: photo.motherListening,
  },
  cta: {
    heading: 'Mothers, together.',
    body: [
      'Abiding Way is built upon the gifts and participation of its mothers. What we create together extends beyond a single Wednesday, shaping the atmosphere of our homes and the lives of our families.',
      'We would love for you to come, meet our community, and experience it for yourself.',
    ],
    primary: { label: 'Plan a visit', href: '/join/visit/' },
  },
};
