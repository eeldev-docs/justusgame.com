// Shared content for the layout experiments (layout-a/b/c).
// The live index.astro still keeps its own copy, so nothing on main changes.
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const photo = (n: number) => `${base}/images/scene-${n}.jpg`;
export const steam = 'https://store.steampowered.com/app/612660/Just_Us/';

export const scenes = [
  { n: 3, name: 'The crossing', alt: 'A sailboat approaching the forested island at sunset' },
  { n: 1, name: 'Gone fishing', alt: 'Fishing off the coast of the island' },
  { n: 4, name: 'The forest trail', alt: 'A survivor with a backpack on a green forest trail' },
  { n: 2, name: 'After dark', alt: 'An orange car on a dark forest road' },
  { n: 5, name: 'Into the mist', alt: 'Mist hanging between conifers and boulders' },
  { n: 6, name: 'Upstream', alt: 'Sunlight falling on a stream in a conifer forest' },
];

export const notes = [
  { date: '08 SEP 2017', iso: '2017-09-08', title: 'Food Decay System', desc: 'How the temperature of your supplies affects what’s still safe to eat.', slug: 'food-decay-system' },
  { date: '03 SEP 2017', iso: '2017-09-03', title: 'Building Placement Poll', desc: 'Two ways to place a building, and a question for the community.', slug: 'building-placement-poll' },
  { date: '25 JUL 2017', iso: '2017-07-25', title: 'Dev thoughts – Zombies?', desc: 'A developer’s thoughts on what should be waiting out there on the island.', slug: 'zombies' },
];

// Pillars taken only from copy that already exists on the site.
export const pillars = [
  { title: 'Together or alone', text: 'Head out alone or with a friend. Survival is easier with two.', img: 4 },
  { title: 'Fish for dinner', text: 'Cast a line off the rocks and bring something home before dark.', img: 1 },
  { title: 'Build a home', text: 'Gather timber for shelter and decide how your base takes shape.', img: 6 },
  { title: 'Keep food fresh', text: 'Temperature matters. Store supplies cool, or watch them spoil.', img: 5 },
];

export const noteHref = (slug: string) => `${base}/index.php/${slug}/`;
