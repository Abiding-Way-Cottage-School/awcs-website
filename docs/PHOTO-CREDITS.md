# Photography

Nineteen photographs were taken at the school and belong to it: the eighteen from
1 December 2026 and `children-together.jpg`, the homepage hero before them
(see "The school's own photographs" below). Seven further photographs were
supplied by the school directly and their source is not recorded here (see
"Supplied directly, source unrecorded" below). Every other photograph in
`public/photos/` is from **[Pexels](https://www.pexels.com)** and is used under
the [Pexels License](https://www.pexels.com/license/): free to use, including
commercially, with no attribution required and no permission needed.

**Since 2 December 2026 the public pages use no Pexels stock.** They draw
twenty photographs: the eighteen from 1 December, and two of the supplied ones
(`lily-and-bethany.jpg` and `beach-path.jpg`). `children-together.jpg` came
off the pages on 8 December, when one of the eighteen took its place at the
top of Our Story. The stock
files are still in `public/photos/` and still registered in
`src/content/site.ts`, but nothing draws them; they can be deleted whenever
the school is sure it will not go back.

Fewer pages carry a photograph than before. The four section landing pages
(About, Our Community, Families, Join Us) and the practical pages (Tuition &
Fees, FAQ, Apply, Calendar) open on their text. On a landing page, each card
shows the photograph that opens the page it links to.

Attribution is not required, but the source IDs are recorded here so any image can
be traced, re-downloaded at a different size, or replaced.

## Why these images

This section and the next describe the stock set the site launched with. They
are kept because the two rules still govern any photograph added later.

The brand kit says the handbook uses no photography at all, and that if the site
adds photos they should be *"natural light, muted, warm… no stock-smile group
shots."* It also notes that real photographs of children require written parental
consent.

Two rules follow, and both are deliberate:

1. **No identifiable faces.** Every image is a still life, a landscape, a pair of
   hands, or a child seen from behind. A stock photograph of a stranger's child on
   a school website implies, to a visiting parent, that the child is a student here.
2. **Warmed and desaturated in CSS**, not baked into the files — the `.photo img`
   rule in `src/styles/site.css` applies `saturate(0.85) sepia(0.1) contrast(0.97)`
   so the photographs sit on cream without popping. Real photographs will inherit
   the same treatment when they replace these.

## Replacing them with real photographs

These are placeholders. Real photographs of the co-op will always be better, and the
swap is a file-for-file replacement — keep the filename, drop the new image in, and
update the alt text in `src/content/site.ts`.

Before publishing any photograph of a child, get the parent's written permission.
The handbook's policy is that families post only photographs of their own children;
a public website is a higher bar than a family group, not a lower one.

## The school's own photographs

### Taken at the co-op, 1 December 2026

Eighteen photographs from a school day. Eight went onto the site on 2 December
2026; `twelfth-night-lesson.jpg` and `magnifying-glass.jpg` followed later the
same day, when the stock photographs came off the public pages and these were
spread across them; `colored-pencils.jpg` came on 3 December with the
directors' rewrite of The Abiding Way Experience; `casting-on.jpg`,
`chalkboard-lesson.jpg` and `mother-listening.jpg` came on 8 December with
their rewrites of The Feast and For Mothers, and `assembly-reading.jpg`,
`girls-embracing.jpg` and `question-at-assembly.jpg` later the same day with
their rewrites of Who It's For and Visit Us, and `chalkboard-wall.jpg` after
those, for the top of Our Story. The files' metadata says they were shot on a Fujifilm
X-T5 and exported from Lightroom; it does not name the photographer, which is
worth recording here.

"Its card" below means the card for that page on its section's landing page.

| File | Original in `/source-photos/` | Used for | Shows |
| --- | --- | --- | --- |
| children-at-table.jpg | F45B6F5A-DA75-492E-A201-0CA43D27A8A6.JPG (7365x4910) | Homepage hero; the Apply card on Join Us | Three girls at a table, from behind; **one face in profile** |
| reading-aloud.jpg | 2E9C56AD-6E08-4ECD-893E-F7D7B798376A.jpeg (1491x2236) | Homepage Welcome (and, for a day, The Abiding Way Experience header and its card) | A teacher reading aloud to three girls; **her face is fully visible, and one girl's partly** |
| writing-at-table.jpg | C160156C-6F6D-4399-B0D6-FF07176590E9.jpeg (1451x2176) | Homepage, "A living education" (and the Who It's For header and its card until 8 December) | Two boys writing in notebooks; the file shows part of each face, the homepage card's crop shows neither |
| first-stitch.jpg | AB5AC4A6-C5AA-4B7D-BAD0-04119D9AB259.JPG (2117x1411) | Homepage, "A generous feast" (and The Feast header and its card until 8 December) | A child's hands and a knitting needle |
| knitting-yarn.jpg | 77497A9E-7F45-44FB-9FF0-BCDA6852B5C5.jpeg (2151x1434) | Homepage, "One day a week, unhurried"; the Tuition & Fees card on Families | Hands knitting |
| notebook-drawing.jpg | 1002DE43-CB0F-4866-B8C9-C183398EB5AC.JPG (2068x1379) | Our Philosophy header and its card | A girl drawing in her notebook; **her face is fully visible** |
| raised-hand.jpg | 5CA039AD-7FB2-44A1-B342-3D3C08470DAC.JPG (2219x1479) | Our Leadership, "A community we build together" (and the Visit Us header and its card until 8 December) | The children on benches, from behind; **three mothers' faces visible, and two children in part-profile at the right edge** |
| morning-assembly.jpg | morning-assembly-original.jpeg (2006x1337; it arrived as `image0.jpeg`) | A Day at Abiding Way header and its card (and For Mothers, "Mother culture.", until 8 December) | Assembly, the children on benches from behind; **mothers and several children along the left of the room face the camera** |
| twelfth-night-lesson.jpg | original-DE0D7F3D-7A22-471C-8FB5-D41BFDAF999B.jpeg (2002x1335) | Homepage, "Mothers, together" (and the For Mothers header and its card until 8 December) | A mother holding up a chart of the characters in *Twelfth Night*, three girls watching from behind; **her face is in profile** |
| magnifying-glass.jpg | DSCF1037.jpeg (2181x1454) | Our Philosophy photo band; the FAQ card on Families | A boy holding a magnifying glass over a small rock, from above and behind; an ear and the line of a cheek, no face |

| colored-pencils.jpg | DSCF0898.jpeg (1501x2252) | The Abiding Way Experience header and its card | Two girls at a table with their notebooks, one reaching for a colored pencil, two mothers standing behind; **both girls' faces are visible, one clearly, and in the full file one mother's from the eyes down** |
| casting-on.jpg | DSCF1661.jpeg (2177x1451) | The Feast header and its card | A child's hands casting pink yarn onto a wooden knitting needle, from over the shoulder; no face |
| chalkboard-lesson.jpg | DSCF1047.jpeg (1536x2304) | For Mothers header and its card | A mother leading a lesson in front of a chalkboard, two girls at their table seen from behind; **her face is fully visible** |
| mother-listening.jpg | DSCF1076.jpeg (1530x2295) | For Mothers, "Mother culture." | A mother seated at a table among the children, listening, a girl reading beside her seen from behind; **her face is in profile, a small boy in a cap is in profile behind her, and a second boy is partly in view at the right edge** |
| assembly-reading.jpg | DSCF1242.jpeg (1536x2304) | Who It's For header and its card | A mother reading from a sheet of paper at the front of the room, three girls on a bench seen from behind; **her face is visible, looking down at the page** |
| girls-embracing.jpg | DSCF1064.jpeg (1536x2304), **cropped** to its lower 1536x1920 | Our Philosophy, "Faith runs through the whole day." | Two girls at their table, from behind, one with her arm around the other; no face in the published crop |
| question-at-assembly.jpg | DSCF0852.jpeg (1463x2195) | Visit Us header and its card | Three girls on a bench from behind, one with her hand up, a mother at the front and a toddler walking past; **the mother's face is visible, the toddler's partly, and the girl on the right is in profile** |
| chalkboard-wall.jpg | DSCF1103.jpeg (2304x1536) | Our Story header and its card | Five children standing in a row along a chalkboard wall, a mother with a book in her hand seen from behind, a girl leaning on a table in the foreground; **all five children's faces are visible and plainly recognizable, a boy in a hood is in profile at the left edge of the file, and the mother's cheek and glasses show** |

One more original from the same day is in `/source-photos/` with no web
copy: `2A309AC5-05E1-4FFE-8F24-3DCA7D94818C.JPG`, two children at their
notebooks beside a roll of colored pencils. It held the "a living education"
slot briefly before `writing-at-table.jpg` was chosen instead.

**These are real students, not licensed stock**, so what is said below about
`children-together.jpg` applies to all eighteen: publishing them is the school's
call, and the usual condition is a photo release from the family of every child
in the frame. Several now appear on more than one page, which does not change
who is in them but does make them more prominent. It matters most for twelve of
them, which depart from the no-identifiable-faces rule the rest of the set
follows:

- In the hero, the girl on the left has turned to her neighbor and her face is
  plainly visible.
- In `reading-aloud.jpg` the teacher faces the camera, so her own agreement is
  needed as well, and the girl nearest her is seen in profile, looking down.
- `notebook-drawing.jpg` is a close portrait of one girl, and it opens a page.
- In `raised-hand.jpg` the children are turned away, but the mothers at the
  front and side of the room are not.
- `morning-assembly.jpg` is the widest view of the room. The children on the
  benches are turned away, but the mother leading, the toddler she is holding,
  and a mother and several children seated along the left wall all face the
  camera.
- In `twelfth-night-lesson.jpg` the girls are turned away, but the mother
  teaching is seen in profile and would be recognized by anyone who knows her,
  so her own agreement is needed.
- `colored-pencils.jpg` opens a page on two girls: the nearer in profile behind
  her fringe, the other smiling and plainly recognizable. The header and card
  crop the two mothers standing behind them off at the shoulder, but the file
  itself shows one mother's face from the eyes down.
- `chalkboard-lesson.jpg` opens a page on a mother facing the camera,
  laughing, and plainly recognizable, so her own agreement is needed. The two
  girls in front of her are turned away.
- In `mother-listening.jpg` the mother is in profile and would be recognized
  by anyone who knows her, so her agreement is needed too. A small boy in a
  cap sits just beyond her, also in profile, and a second boy is in view at the
  right edge with most of his face turned away.
- `assembly-reading.jpg` opens a page on a mother standing at the front of the
  room. She is looking down at the sheet she is reading from, but she is
  recognizable, so her own agreement is needed. The girls are turned away.
- In `question-at-assembly.jpg` the mother at the front faces the room and is
  recognizable at a distance, a toddler walking past is seen in part-profile,
  and the girl seated on the right has turned her head, so her face is in
  profile.
- `chalkboard-wall.jpg` shows more children's faces than any other photograph
  on the site, and it opens a page. Five children stand in a row along the
  chalkboard, none posed for the camera but every one of them recognizable:
  a boy in a cap, three girls, and a taller red-haired girl at the right. A
  boy in a hooded sweatshirt sits at the left edge in profile; the header and
  card crop him out on most screens, but he is in the file. The mother and the
  girl in the foreground have their backs to the camera, though the mother's
  cheek and glasses show. The faces are the picture, so there is no crop that
  would leave them out, as there was for `girls-embracing.jpg`.

`girls-embracing.jpg` is the one photograph here that is not the whole frame.
The original shows a third girl facing the camera in the top right corner,
caught mid-expression. The web copy is the lower five-sixths of the frame, a
4:5 crop that keeps the two girls and leaves her face out, so the published
file holds no face at all. The original is in `/source-photos/` if the school
would rather have the full picture.

They are resized and re-encoded like everything else, with differences in size.
`reading-aloud.jpg`, `writing-at-table.jpg`, `colored-pencils.jpg`,
`chalkboard-lesson.jpg`, `mother-listening.jpg`, `assembly-reading.jpg`,
`girls-embracing.jpg` and `question-at-assembly.jpg` are between 1451px and
1536px wide because their originals are. The hero
is 2400px wide rather than 1800px: it is a 3:2 photograph covering a frame that
is nearly square on a laptop, so it is drawn about one and a half times as wide
as its column, and at 1800px it was being scaled up on a high-density display.

The hero's crop changes with the shape of its frame — see the comment above
`.hero__photo` in `src/styles/site.css`. A frame of 4:3 or wider shows all three
girls; a squarer one is anchored left and shows the two on the left.

### children-together.jpg

`children-together.jpg` shows the children of the co-op in a line, arms around
one another, in the "I am, I can, I ought, I will" shirts, under live oaks. It
held the homepage hero until the photographs above replaced it, then opened
the Our Story page and that page's card on About until 8 December 2026, when
`chalkboard-wall.jpg` took that place. It is not on a page now.

It follows the same no-identifiable-faces rule as the rest of the set — every
child is turned away from the camera — but it differs from everything else here
in one way that matters: **the subjects are real students, not licensed stock.**
Publishing it is the school's call to make, and the usual condition is a photo
release from the family of every child in the frame. Worth confirming that is on
file before the site is promoted widely, and worth re-checking each time another
real photograph is added.

The deployed version is the camera original, resized to 1800px and re-encoded
like every other photograph here. The school shot it in front of an office
building whose facade and car park are visible through the trees behind the
children; that background is in the published image.

It was not always. An earlier version replaced the background with foliage
using Google Gemini, but Gemini exported the edit at only 1195x896, so the
hero was served at that size and looked visibly softer than the rest of the
set on a high-density display. The school chose sharpness over the cleaner
background and the original was put back.

Both versions are kept in the gitignored `/source-photos/`: the camera
original `awcs-children-together.jpeg` (3268x2451, 5.6MB) and the edited
export `awcs-children-together-gemini.jpg`. Either can be re-published by
resizing it to 1800px into `public/photos/children-together.jpg` — the alt
text and content wiring do not need to change.

| File | Origin | Used for |
| --- | --- | --- |
| children-together.jpg | The school's own photograph | Not in use (was the homepage hero until 2 December 2026, then the Our Story header and its card on About until 8 December) |

## Supplied directly, source unrecorded

These arrived as files from the school rather than as Pexels picks. Two are
on a page; the other five gave way to the school's own photographs in December
2026. They are resized to 1800px and re-encoded like everything else. The
originals of the first four are in the gitignored `/source-photos/`; the last
three were added without one being kept there.

| File | Used for | Note |
| --- | --- | --- |
| book-flowers.jpg | Not in use (was homepage Welcome) | Open book with daisies |
| reading-in-grass.jpg | Not in use (was homepage, "a living education") | Two children reading; **faces visible** |
| knitting-child.jpg | Not in use (was homepage, "One day a week, unhurried") | A child's hands at handwork |
| beach-path.jpg | Homepage Scripture band | Sand path through sea oats |
| lily-and-bethany.jpg | Our Leadership header and its card on About | The two directors; **both faces visible**. Presumably the school's own portrait, but who took it is not recorded |
| open-psalms.jpg | Not in use (was Our Philosophy, "Faith runs through the whole day.", until 8 December) | A Bible open at the Psalms |
| reading-on-blanket.jpg | Not in use (was on Our Philosophy) | A child reading on a blanket in a meadow, chin in hand |

**Their licensing is not established.** If they came from a stock library other
than Pexels, or from an image generator, the terms may differ from the rest of the
set — worth confirming before the site is promoted widely, and worth recording the
source here when it is known. `reading-in-grass.jpg` also shows two identifiable
children, so if they are not stock models the usual release question applies, as
it does for `children-together.jpg`.

## Chosen by the school from Pexels

**None of these six is on a page now.** The "Used for" column records where
each was before the school's own photographs took over in December 2026.

They arrived as full-resolution originals (up to 7669px, 3.4MB). The versions in
`public/photos/` are resized to a 1800px maximum and re-encoded; the originals are
kept in `/source-photos/` at the repo root, which is gitignored and never deployed.

| File | Original | Used for (formerly) |
| --- | --- | --- |
| hand-in-hand.jpg | pexels-alena-32974299 | Homepage hero, Visit Us |
| watercolor-set.jpg | pexels-cottonbro-4709828 | The Feast |
| dancing-circle.jpg | pexels-elly-fairytale-4834133 | Our Story, For Mothers |
| arms-linked.jpg | pexels-mayaramombellifotografias-38816417 | Our Leadership, "mothers, together" |
| child-studying.jpg | pexels-mikhail-nilov-8923543 | Who It's For, "a living education" |
| silhouette-sunset.jpg | pexels-vladimirsrajber-27637122 | Homepage Scripture band |

> **Two of these show faces** — `dancing-circle` and `child-studying`. That is a
> departure from the no-identifiable-faces rule the rest of the set follows, and it
> was a deliberate choice by the school. Worth knowing if the rule matters later:
> a stock child's face on a school site can read to a visiting parent as a student
> here. Both are licensed stock, so there is no consent issue with the subjects
> themselves.

## Other sources

Also from Pexels, and also off every page since December 2026.

| File | Pexels ID | Page |
| --- | --- | --- |
| book-old-hands.jpg | 5937897 | https://www.pexels.com/photo/5937897/ |
| book-pages.jpg | 13580974 | https://www.pexels.com/photo/13580974/ |
| books-held.jpg | 8762862 | https://www.pexels.com/photo/8762862/ |
| bowl-linen.jpg | 6962747 | https://www.pexels.com/photo/6962747/ |
| candle-dried.jpg | 6794901 | https://www.pexels.com/photo/6794901/ |
| child-reading.jpg | 8342190 | https://www.pexels.com/photo/8342190/ |
| children-walking.jpg | 4982481 | https://www.pexels.com/photo/4982481/ |
| dried-grass.jpg | 7163189 | https://www.pexels.com/photo/7163189/ |
| field-golden.jpg | 6195790 | https://www.pexels.com/photo/6195790/ |
| hero-path.jpg | 10979 | https://www.pexels.com/photo/10979/ |
| knitting-hands.jpg | 5691896 | https://www.pexels.com/photo/5691896/ |
| light-wall.jpg | 12121995 | https://www.pexels.com/photo/12121995/ |
| misty-field.jpg | 16682740 | https://www.pexels.com/photo/16682740/ |
| pressed-flowers.jpg | 11066932 | https://www.pexels.com/photo/11066932/ |
| woodwork-hands.jpg | 13005858 | https://www.pexels.com/photo/13005858/ |
| wool-basket.jpg | 5788376 | https://www.pexels.com/photo/5788376/ |
