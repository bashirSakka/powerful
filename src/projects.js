// The four pictures of an invented brand.
const work = (slug) =>
  ['01-hero', '02-slogan', '03-pattern', '04-logo'].map((name) => `/work/${slug}/${name}.svg`)

// Each one becomes a sticker and a page: one picture, a headline and a text.
// notes (short design observations) and palette (colour name: value) are optional.
// size is the sticker picture's width and height in pixels.
// brand.packs and brand.slogan describe its pictures to people who cannot see them.
// brand is an invented fridge product inspired by the character, shown as a fan concept.
export const characters = [
  {
    slug: 'spiderman',
    name: 'Spider-Man',
    color: '#d9dfe8',
    sticker: '/stickers/spiderman-cutout.webp',
    size: [239, 270],
    headline: 'Why Spider-Man is on my fridge',
    text: 'He earns his place with his eyes. Two sharp white shapes fill most of the mask, and the rest of him shrinks to make room: small hands, short legs, boots stuck out in front. The stare says superhero, the pose says toddler, and the sticker works because it never picks one.',
    brand: {
      name: 'Stringer',
      headline: 'String cheese that sticks around',
      text: 'Peel it, pull it, hang on to it. The wordmark leans like it is mid-swing, and the web behind the packs always leads your eye back to the middle one.',
      packs: 'packs of string cheese',
      slogan: 'Hang in there',
      images: work('spiderman'),
    },
    details: {
      'First appearance': 'Amazing Fantasy #15, 1962',
      'Created by': 'Stan Lee and Steve Ditko',
      Rights: 'Marvel',
      Artwork: 'Artist not identified',
    },
  },
  {
    slug: 'batman',
    name: 'Batman',
    color: '#e3dccb',
    sticker: '/stickers/batman-cutout.webp',
    size: [830, 448],
    headline: 'A shape before a person',
    text: 'Shrink this sticker to the size of a coin and you would still know who it is. The wings do the work of a logo, and the face only appears when you come closer. It is the quietest sticker on the door, and the hardest to ignore.',
    notes: [
      { title: 'One colour is enough', text: 'There is no grey and no outline here. Solid black makes the wings, and small slivers of white are left to suggest a face.' },
      { title: 'Your eye fills the gaps', text: 'Most of the figure is missing. A cheek, a shoulder and a chest are hinted at, and you finish the drawing yourself.' },
      { title: 'Symmetry, then a surprise', text: 'The wings mirror each other almost perfectly. The lit side of the face breaks the balance, so that is where you look.' },
    ],
    palette: { Ink: '#050505', Paper: '#ffffff' },
    brand: {
      name: 'Blackout',
      headline: 'Cold brew for the night shift',
      text: 'A black can with almost nothing on it. One plain word, one pale moon and one silhouette, because this customer does not do small talk.',
      packs: 'cans of cold brew',
      slogan: 'No sugar. No smile.',
      images: work('batman'),
    },
    details: {
      'First appearance': 'Detective Comics #27, 1939',
      'Created by': 'Bob Kane and Bill Finger',
      Rights: 'DC',
      Artwork: 'Artist not identified',
    },
  },
  {
    slug: 'hulk',
    name: 'Hulk',
    color: '#ddd3ea',
    sticker: '/stickers/hulk-cutout.webp',
    size: [552, 651],
    headline: 'Lettering you can feel',
    text: 'No face, no body, just a fist and four letters. It still says everything about the character: too big, too heavy and out of patience. The word looks less like it was written and more like it was dropped.',
    notes: [
      { title: 'Type as a material', text: 'The letters are cracked slabs with deep sides and loose chips. You read the weight before you read the word.' },
      { title: 'Green on green', text: 'Fist and lettering share one family of greens. Black shadows separate them, so the picture stays strong without a second colour.' },
      { title: 'A ring to push against', text: 'The dark circle behind the fist gives it a frame to break out of, which makes the fist feel larger.' },
    ],
    palette: { Highlight: '#6fb544', Skin: '#2f7d3a', Shade: '#174a25', Ink: '#0a0d0a' },
    brand: {
      name: 'Smash',
      headline: 'Guacamole with anger issues',
      text: 'The lid never stood a chance. Slab letters knock into each other, and purple behind the green makes both of them louder.',
      packs: 'tubs of guacamole',
      slogan: 'Angry avocados only',
      images: work('hulk'),
    },
    details: {
      'First appearance': 'The Incredible Hulk #1, 1962',
      'Created by': 'Stan Lee and Jack Kirby',
      Rights: 'Marvel',
      Artwork: 'Artist not identified',
    },
  },
  {
    slug: 'spongebob',
    name: 'SpongeBob',
    color: '#cfe6ea',
    sticker: '/stickers/spongebob-cutout.webp',
    size: [712, 603],
    headline: 'Square, and happy about it',
    text: 'Kitchen sponges are not known for their charm, which is what makes this one so good. He is a box with arms, thrown wide open as if you just came home. He sits low on the door and cheers up everything above him.',
    notes: [
      { title: 'A box that wobbles', text: 'The body is a plain block, but its edges ripple. That small change turns packaging into something soft and alive.' },
      { title: 'Office clothes, big grin', text: 'A collar, a tie and neat brown shorts look serious. The face does not. The joke is in the gap between them.' },
      { title: 'Open arms', text: 'Both hands reach past the body with fingers spread. Even as a tiny silhouette, the pose reads as a welcome.' },
    ],
    palette: { Sponge: '#f8ef6b', Pores: '#b5b32a', Shorts: '#b06a2c', Tie: '#d8232f', Eyes: '#4a9fce' },
    brand: {
      name: 'Soak',
      headline: 'Pineapple soda, fully absorbed',
      text: 'Fat, soft letters that look as if they have been left in water. Yellow on top, sea blue below, and bubbles all the way up.',
      packs: 'cans of pineapple soda',
      slogan: 'Drink like a sponge',
      images: work('spongebob'),
    },
    details: {
      'First appearance': 'SpongeBob SquarePants, 1999',
      'Created by': 'Stephen Hillenburg',
      Rights: 'Viacom (marked on the sticker)',
      Sticker: 'blank tag co.',
    },
  },
  {
    slug: 'kirby',
    name: 'Kirby',
    color: '#cfe3d6',
    sticker: '/stickers/kirby-cutout.webp',
    size: [698, 555],
    headline: 'The power of a circle',
    text: 'Start with a circle. Add two eyes, two feet and a small open mouth, then stop. Kirby is proof that a character does not need much detail to have a lot of personality, and that knowing when to stop is a skill.',
    notes: [
      { title: 'Nothing left to remove', text: 'There is no neck, no hair and no clothing. Every part that remains is needed to show mood or movement.' },
      { title: 'Pink, three ways', text: 'Body, cheeks and feet all stay close to pink. The blue in the eyes is the only visitor, so it stands out.' },
      { title: 'Feet do the acting', text: 'One big sole faces you and the other foot kicks away. With so few parts, the tilt of a foot can carry the whole pose.' },
    ],
    palette: { Body: '#f6a5ab', Blush: '#ec6c98', Feet: '#e2005f', Sole: '#8a0038', Eyes: '#1f78c8' },
    brand: {
      name: 'Puff',
      headline: 'Marshmallows, gone in one breath',
      text: 'Round letters, a round window and no capitals. Nothing on the bag has a sharp corner, so it feels soft before you open it.',
      packs: 'bags of marshmallows',
      slogan: 'One bite. All of it.',
      images: work('kirby'),
    },
    details: {
      'First appearance': "Kirby's Dream Land, 1992",
      'Created by': 'Masahiro Sakurai',
      Rights: 'Nintendo and HAL Laboratory',
      Artwork: 'Artist not identified',
    },
  },
  {
    slug: 'wolverine',
    name: 'Wolverine',
    color: '#d3dbe6',
    sticker: '/stickers/wolverine-cutout.webp',
    size: [662, 633],
    headline: 'Small, cross, do not touch',
    text: 'Everything about this version should be cute: the huge head, the short legs, the tiny boots. Then you reach the claws and the frown. It is a bad mood in a small package, stuck at exactly the height where you reach for the door.',
    notes: [
      { title: 'Cute against sharp', text: 'Round, toy-like proportions meet long thin blades. Each one makes the other look more extreme.' },
      { title: 'Warning colours', text: 'Yellow next to black is the language of wasps and hazard tape. The costume tells you to keep back before the claws do.' },
      { title: 'A frown in two lines', text: 'The mask hides most of the face, so a short curved mouth and two narrow white eyes have to do all the acting.' },
    ],
    palette: { Suit: '#fcc917', Mask: '#2e2a2b', Claws: '#7d7f88', Belt: '#d3202f' },
    brand: {
      name: 'Grump',
      headline: 'Mustard with a short temper',
      text: 'Hazard yellow, heavy black letters and three long slashes. It is only mustard, but it would like you to ask first.',
      packs: 'bottles of mustard',
      slogan: 'Sharp. Very sharp.',
      images: work('wolverine'),
    },
    details: {
      'First appearance': 'The Incredible Hulk #180, 1974',
      'Created by': 'Len Wein, John Romita Sr. and Herb Trimpe',
      Rights: 'Marvel',
      Artwork: 'Artist not identified',
    },
  },
  {
    slug: 'mario',
    name: 'Mario',
    color: '#efe0bd',
    sticker: '/stickers/mario-cutout.webp',
    size: [574, 713],
    headline: 'Designed by its limits',
    text: 'The cap, the moustache and the overalls began as practical fixes. Early arcade screens had very few pixels, so hair, a mouth and moving arms were hard to show. The machines got better, and the fixes stayed, because by then they were the character.',
    notes: [
      { title: 'Problems became features', text: 'A cap avoids drawing hair. A moustache separates nose from chin. Overalls make the arms easy to see when they swing.' },
      { title: 'Simple colour blocks', text: 'Red, blue and a little yellow. Each colour marks a different part of the body, so the pose is clear at any size.' },
      { title: 'Caught in the air', text: 'One knee up, one fist high and no ground in sight. The sticker is still, but the jump is not finished.' },
    ],
    palette: { Cap: '#e31b23', Overalls: '#1f5a9e', Buttons: '#ffe600', Boots: '#7a4526', Gloves: '#ffffff' },
    brand: {
      name: 'Boing',
      headline: 'Tomato sauce with a run-up',
      text: 'The letters bounce and no two land at the same height. Red sauce, a blue lid and a cream label keep the colours as simple as the overalls.',
      packs: 'jars of tomato sauce',
      slogan: 'Leaps off the spoon',
      images: work('mario'),
    },
    details: {
      'First appearance': 'Donkey Kong, 1981',
      'Created by': 'Shigeru Miyamoto',
      Rights: 'Nintendo',
      Artwork: 'Artist not identified',
    },
  },
]

export const contact = { slug: 'contact', name: 'Say hi', sticker: '/stickers/contact.svg', size: [551, 161.5] }

// Every sticker that opens a page.
export const pages = characters
