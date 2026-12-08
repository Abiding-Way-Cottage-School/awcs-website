/**
 * School facts and site navigation.
 *
 * This file holds things that are true about the school and appear in more than
 * one place. Page copy lives beside it in home.ts, about.ts, community.ts,
 * families.ts and join.ts.
 *
 * Facts come from the 2026-2027 Family Handbook. Anything invented is marked
 * DRAFT and listed in docs/CONTENT-TODO.md.
 */

export const school = {
  name: 'Abiding Way Cottage School',
  nameLines: ['Abiding Way', 'Cottage School'],
  tagline: 'A Charlotte Mason Enrichment Co-op',
  city: 'Jacksonville, Florida',
  description:
    "A Christ-centered, parent-participation homeschool co-op rooted in Charlotte Mason's philosophy.",
  motto:
    'Rooted in Christ, we grow in wisdom, delight in wonder, and glorify God in all things.',
  email: 'abidingwaycottageschool@gmail.com',
  venmoHandle: '@abidingwaycottageschool',
  venmoUrl: 'https://venmo.com/u/abidingwaycottageschool',
  meeting: {
    day: 'Wednesdays',
    season: 'September through May',
    // The day opens with assembly; there is no separate arrival window.
    start: '9:30 a.m.',
    end: '1:30 p.m.',
    hours: '9:30 AM–1:30 PM',
    venue: 'Reach Church',
    street: '4815-200 Executive Park Ct, Ste 200',
    cityStateZip: 'Jacksonville, FL 32216',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=4815-200+Executive+Park+Ct+Ste+200+Jacksonville+FL+32216',
  },
  /** The co-op communicates through the BAND app once a family has joined. */
  communicationApp: 'BAND',
  directors: [
    { name: 'Lily Anderson', role: 'Co-Director' },
    { name: 'Bethany Lynch', role: 'Co-Director' },
  ],
};

export const mailto = (subject: string) =>
  'mailto:' + school.email + '?subject=' + encodeURIComponent(subject);

/** The three words that describe the atmosphere the co-op keeps. */
export const atmosphereWords = ['Truth', 'Beauty', 'Goodness'];

/** The six commitments, in the school's own words. */
export const commitments = [
  {
    name: 'Christ at the center',
    body: 'We seek to know, love, and glorify God in all that we do.',
  },
  {
    name: 'Living ideas',
    body: 'We offer children a feast of living books, meaningful ideas, and things worthy of their attention.',
  },
  {
    name: 'Short lessons',
    body: 'We honor a child’s attention with lessons that are focused, purposeful, and appropriately brief.',
  },
  {
    name: 'Beauty & wonder',
    body: 'We surround children with beautiful things that awaken wonder and cultivate a lifelong love of learning.',
  },
  {
    name: 'The whole child',
    body: 'We nurture mind, body, character, creativity, and a growing sense of responsibility.',
  },
  {
    name: 'Mothers, together',
    body: 'We share the work of educating our children, learning from one another and building a generous community.',
  },
];

export const quotes = {
  mason: {
    text: 'Education is an atmosphere, a discipline, a life.',
    cite: 'Charlotte M. Mason',
  },
  john15: {
    text: 'Abide in me, and I in you…',
    cite: 'John 15:4',
  },
  bornPerson: {
    text: 'Children are born persons.',
    cite: 'Charlotte M. Mason',
  },
  feast: {
    text: 'The children have a right to the best we possess.',
    cite: 'Charlotte M. Mason',
  },
};

/**
 * The navigation tree. A section with `children` renders as a dropdown; its own
 * `href` is the landing page for that section.
 *
 * Add a page here and it appears in the header and the footer sitemap.
 */
export type NavLink = { label: string; href: string };
export type NavSection = NavLink & { children?: NavLink[] };

export const nav: NavSection[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'Our Philosophy', href: '/about/philosophy/' },
      { label: 'Our Story', href: '/about/story/' },
      { label: 'Our Leadership', href: '/about/leadership/' },
    ],
  },
  {
    label: 'Our Community',
    href: '/community/',
    children: [
      { label: 'The Abiding Way Experience', href: '/community/experience/' },
      { label: 'A Day at Abiding Way', href: '/community/a-day/' },
      { label: 'The Feast', href: '/community/the-feast/' },
      { label: 'For Mothers', href: '/community/for-mothers/' },
    ],
  },
  {
    label: 'Families',
    href: '/families/',
    children: [
      { label: "Who It's For", href: '/families/who-its-for/' },
      { label: 'Tuition & Enrollment', href: '/families/tuition/' },
      { label: 'FAQ', href: '/families/faq/' },
    ],
  },
  {
    label: 'Join Us',
    href: '/join/',
    children: [
      { label: 'Visit Us', href: '/join/visit/' },
      { label: 'Apply', href: '/join/apply/' },
    ],
  },
  { label: 'Family Portal', href: '/portal/' },
];

/** Photography. See docs/PHOTO-CREDITS.md for where each came from and where it is used. */
export const photo = {
  // The school's own photographs, taken at the co-op on a school day. With the
  // directors' portrait, further down, these carry every public page.
  twelfthNightLesson: '/photos/twelfth-night-lesson.jpg',
  magnifyingGlass: '/photos/magnifying-glass.jpg',
  coloredPencils: '/photos/colored-pencils.jpg',
  morningAssembly: '/photos/morning-assembly.jpg',
  childrenAtTable: '/photos/children-at-table.jpg',
  readingAloud: '/photos/reading-aloud.jpg',
  writingAtTable: '/photos/writing-at-table.jpg',
  notebookDrawing: '/photos/notebook-drawing.jpg',
  raisedHand: '/photos/raised-hand.jpg',
  firstStitch: '/photos/first-stitch.jpg',
  knittingYarn: '/photos/knitting-yarn.jpg',
  castingOn: '/photos/casting-on.jpg',
  chalkboardLesson: '/photos/chalkboard-lesson.jpg',
  motherListening: '/photos/mother-listening.jpg',
  assemblyReading: '/photos/assembly-reading.jpg',
  girlsEmbracing: '/photos/girls-embracing.jpg',
  questionAtAssembly: '/photos/question-at-assembly.jpg',
  chalkboardWall: '/photos/chalkboard-wall.jpg',

  // Earlier picks, mostly stock. Only the beach path and the directors'
  // portrait are still on a page.
  handInHand: '/photos/hand-in-hand.jpg',
  watercolorSet: '/photos/watercolor-set.jpg',
  dancingCircle: '/photos/dancing-circle.jpg',
  armsLinked: '/photos/arms-linked.jpg',
  childStudying: '/photos/child-studying.jpg',
  silhouetteSunset: '/photos/silhouette-sunset.jpg',
  bookFlowers: '/photos/book-flowers.jpg',
  readingInGrass: '/photos/reading-in-grass.jpg',
  readingOnBlanket: '/photos/reading-on-blanket.jpg',
  openPsalms: '/photos/open-psalms.jpg',
  lilyAndBethany: '/photos/lily-and-bethany.jpg',
  knittingChild: '/photos/knitting-child.jpg',
  beachPath: '/photos/beach-path.jpg',

  heroPath: '/photos/hero-path.jpg',
  fieldGolden: '/photos/field-golden.jpg',
  mistyField: '/photos/misty-field.jpg',
  childrenWalking: '/photos/children-walking.jpg',
  childrenTogether: '/photos/children-together.jpg',
  booksHeld: '/photos/books-held.jpg',
  bookPages: '/photos/book-pages.jpg',
  bookOldHands: '/photos/book-old-hands.jpg',
  childReading: '/photos/child-reading.jpg',
  woolBasket: '/photos/wool-basket.jpg',
  knittingHands: '/photos/knitting-hands.jpg',
  pressedFlowers: '/photos/pressed-flowers.jpg',
  woodworkHands: '/photos/woodwork-hands.jpg',
  driedGrass: '/photos/dried-grass.jpg',
  bowlLinen: '/photos/bowl-linen.jpg',
  lightWall: '/photos/light-wall.jpg',
  candleDried: '/photos/candle-dried.jpg',
};

/** Alt text, kept beside the paths so no image ships without a description. */
export const photoAlt: Record<string, string> = {
  [photo.childrenAtTable]:
    'Three girls of the co-op at a long table set with pastels and notebooks, seen from behind in their navy “I am, I can, I ought, I will” shirts; one turns to smile at her neighbor.',
  [photo.readingAloud]:
    'One of the co-op’s teachers stands reading aloud from an open book, smiling, while three girls sit at a table in front of her with their notebooks.',
  [photo.twelfthNightLesson]:
    'One of the co-op’s mothers, seated in the navy Abiding Way shirt, holds up a chart of the characters in Twelfth Night and points to it, while three girls watch from their table, seen from behind.',
  [photo.magnifyingGlass]:
    'A boy in the co-op’s navy shirt, seen from above and behind, holds a red magnifying glass over a small rock on the table in front of him.',
  [photo.coloredPencils]:
    'Two girls in the co-op’s navy shirts sit at a long table with their notebooks open. One smiles as she reaches for a colored pencil from a canvas roll, and two mothers stand behind them.',
  [photo.morningAssembly]:
    'Morning assembly: the children of the co-op seated on low benches, seen from behind, facing a mother who stands at the front with a toddler on her hip, while other mothers and little ones sit along the sides of the room.',
  [photo.writingAtTable]:
    'Two boys at a table writing and drawing in their notebooks, with a copy of The Trumpet of the Swan and a roll of pencils beside them.',
  [photo.notebookDrawing]:
    'A red-haired girl in the co-op’s navy shirt bent over her notebook, coloring the drawing above the lines she has written.',
  [photo.raisedHand]:
    'The children of the co-op seated together on benches, seen from behind in their “I am, I can, I ought, I will” shirts, one boy with his hand raised, as a mother leads from the front of the room.',
  [photo.firstStitch]:
    'A child’s hands holding a wooden knitting needle with a first loop of lavender yarn on it.',
  [photo.knittingYarn]:
    'Hands working blue-gray yarn onto a wooden knitting needle, the skein resting on the table beside them.',
  [photo.castingOn]:
    'A child’s hands, in mustard-yellow sleeves, casting the first stitches of pink yarn onto a wooden knitting needle, with skeins of yarn on the table beyond.',
  [photo.chalkboardLesson]:
    'One of the co-op’s mothers, in the navy Abiding Way shirt, stands laughing in front of a chalkboard as she leads a lesson, while two girls at a table in front of her, seen from behind, join in the motions.',
  [photo.motherListening]:
    'One of the co-op’s mothers sits at a table among the children, a coffee mug beside her, listening to the lesson with them; a girl with a white bow in her hair reads next to her, seen from behind.',
  [photo.assemblyReading]:
    'One of the co-op’s mothers, in the navy Abiding Way shirt, stands at the front of the room reading from a sheet of paper, while three girls sit on a bench in front of her, seen from behind in their “I am, I can, I ought, I will” shirts; a small Christmas tree stands beside her.',
  [photo.girlsEmbracing]:
    'Two girls in the co-op’s navy shirts sit side by side at their table, seen from behind, one with her arm around the other’s shoulders in a hug.',
  [photo.questionAtAssembly]:
    'Three girls sit on a carpeted bench, seen from behind in their “I am, I can, I ought, I will” shirts, one with her hand raised high, while a mother stands at the front of the room beside a whiteboard and a toddler walks past.',
  [photo.chalkboardWall]:
    'Five children in the co-op’s navy Abiding Way shirts stand in a row along a chalkboard wall, listening to a mother who stands with a book in her hand, seen from behind; a portrait rests on a chair between them, and a girl leans on a table in the foreground to watch.',
  [photo.handInHand]: 'An adult hand holding a small child’s hand as they walk beside the water.',
  [photo.watercolorSet]: 'An open box of watercolors, brushes and a sheet of paper laid out on cloth.',
  [photo.dancingCircle]: 'Women dancing in a ring on the grass in a summer garden.',
  [photo.armsLinked]: 'Two people standing arm in arm, hands clasped.',
  [photo.childStudying]: 'A child at a desk working over an open illustrated book.',
  [photo.silhouetteSunset]: 'An adult and a child silhouetted against the water at sunset, arms outstretched.',
  [photo.bookFlowers]:
    'An open book on a weathered wooden table, with small white daisies laid across the pages.',
  [photo.readingInGrass]:
    'Two children lying on a blanket in long summer grass, reading a book together.',
  [photo.readingOnBlanket]:
    'A child lying on a blanket in a meadow, chin in hand, absorbed in an open picture book with more books spread open nearby.',
  [photo.openPsalms]:
    'A Bible lying open to the Psalms on a whitewashed table, beside a cup of coffee, a small jug and a flowering plant in morning light.',
  [photo.lilyAndBethany]:
    'Lily and Bethany, the co-directors, standing together on a sunlit lawn in summer dresses, smiling.',
  [photo.knittingChild]: 'A child’s hands working a piece of teal wool with a hook.',
  [photo.beachPath]: 'A sand path through sea oats opening onto the ocean.',
  [photo.heroPath]: 'A figure walking a narrow path through a misty field at dawn.',
  [photo.fieldGolden]: 'Low golden light across an open meadow.',
  [photo.mistyField]: 'A single tree in a quiet field under morning mist.',
  [photo.childrenWalking]: 'Two children walking together through tall grass, seen from behind.',
  [photo.childrenTogether]:
    'The children of the co-op standing in a line with their arms around one another, seen from behind, under live oaks hung with Spanish moss.',
  [photo.booksHeld]: 'A hand holding up a small stack of hardback books.',
  [photo.bookPages]: 'The open pages of a well-used book in warm light.',
  [photo.bookOldHands]: 'Hands holding an old book open.',
  [photo.childReading]: 'A child reading at a desk beside a bookshelf, seen from behind.',
  [photo.woolBasket]: 'A basket of undyed wool and knitted work.',
  [photo.knittingHands]: 'Hands working a pair of knitting needles.',
  [photo.pressedFlowers]: 'Pressed flowers and ferns arranged on paper.',
  [photo.woodworkHands]: 'Hands planing a length of timber at a workbench.',
  [photo.driedGrass]: 'Dried grasses and a pressed leaf against a pale wall.',
  [photo.bowlLinen]: 'A small wooden bowl resting on folded linen.',
  [photo.lightWall]: 'Morning light falling across a plain interior wall.',
  [photo.candleDried]: 'A candle and a vase of dried flowers on a table.',
};
