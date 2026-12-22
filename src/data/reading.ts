// ---------------------------------------------------------------------------
// Bookshelf on /exploring. Books are listed left to right, in the order of
// the shelf photos.
// ---------------------------------------------------------------------------

export type ReadingKind = 'article' | 'video' | 'repo' | 'paper' | 'book';

export type ReadingStatus = 'reading' | 'finished' | 'queued';

export type ReadingTileSize = 's' | 'm' | 'l' | 'xl';

export interface ReadingItem {
  title: string;
  href?: string;
  kind: ReadingKind;
  author?: string;
  note?: string;
  status?: ReadingStatus;
  size?: ReadingTileSize;
  /** Spine colour, taken from the book. */
  cloth?: string;
  /** Spine lettering colour. */
  ink?: string;
  /** File name of the published front cover in src/assets/books. */
  cover?: string;
  /** Placed at the start of the shelf, before the currently-reading divider. */
  currentlyReading?: boolean;
}

export const readingPage = {
  title: 'Shelf',
  documentTitle: 'Shelf · Pratham Shah',
  description: 'Books on my shelf.',
  intro: 'Books on my shelf.',
} as const;

const book = (
  title: string,
  author: string,
  cloth: string,
  ink: string,
  cover: string,
  currentlyReading = false,
): ReadingItem => ({
  title,
  author,
  kind: 'book',
  cloth,
  ink,
  cover,
  currentlyReading,
});

export const readingItems: ReadingItem[] = [
  // First shelf photo
  book('The Bhagavad Gita', 'Mahatma Gandhi', '#f3f1ea', '#1c1c1c', 'bhagavad-gita'),
  book('Mahabharata Unravelled', 'Ami Ganatra', '#efeae2', '#6a3a32', 'mahabharata-unravelled'),
  book('Atomic Habits', 'James Clear', '#f4f1e8', '#8a7434', 'atomic-habits'),
  book('The Courage to Be Disliked', 'Ichiro Kishimi and Fumitake Koga', '#f2eee6', '#a33a32', 'courage-to-be-disliked'),
  book('Stop Overthinking', 'Nick Trenton', '#d23b32', '#f6f1e6', 'stop-overthinking'),
  book('The Ikigai Journey', 'Héctor García and Francesc Miralles', '#d9c6d6', '#2c2a32', 'ikigai-journey'),
  book('Thinking, Fast and Slow', 'Daniel Kahneman', '#f7f5ef', '#1c1c1c', 'thinking-fast-and-slow'),
  book('Before You Say Goodbye', 'Toshikazu Kawaguchi', '#d7b7cf', '#2a2430', 'before-you-say-goodbye'),
  book('Before Your Memory Fades', 'Toshikazu Kawaguchi', '#2d4f9a', '#f6f1e6', 'before-your-memory-fades'),
  book('Before the Coffee Gets Cold', 'Toshikazu Kawaguchi', '#e2b15a', '#3a2a18', 'before-the-coffee-gets-cold'),
  book('Before the Coffee Gets Cold', 'Toshikazu Kawaguchi', '#3f8f86', '#f6f1e6', 'before-the-coffee-gets-cold'),
  book('The Alchemist', 'Paulo Coelho', '#c63b32', '#f6f1e6', 'the-alchemist'),
  book('The Next Person You Meet in Heaven', 'Mitch Albom', '#efe8d4', '#2a2a2a', 'next-person-heaven'),
  book('Tuesdays with Morrie', 'Mitch Albom', '#b43a4a', '#f6f1e6', 'tuesdays-with-morrie'),
  book('One More Day', 'Mitch Albom', '#3d4568', '#f6f1e6', 'one-more-day'),
  book('The First Phone Call from Heaven', 'Mitch Albom', '#1d2c4e', '#f6f1e6', 'first-phone-call'),
  book('Word Power Made Easy', 'Norman Lewis', '#b3262c', '#f6f1e6', 'word-power'),

  // Rick Riordan shelf
  book('The Lightning Thief', 'Rick Riordan', '#1c2430', '#f6f1e6', 'lightning-thief'),
  book('The Sea of Monsters', 'Rick Riordan', '#24384a', '#f6f1e6', 'sea-of-monsters'),
  book('The Titan’s Curse', 'Rick Riordan', '#6a2a22', '#f6f1e6', 'titans-curse'),
  book('The Battle of the Labyrinth', 'Rick Riordan', '#2b2522', '#f6f1e6', 'battle-labyrinth'),
  book('The Last Olympian', 'Rick Riordan', '#d7a13a', '#2c2414', 'last-olympian'),
  book('The Chalice of the Gods', 'Rick Riordan', '#24304a', '#f6f1e6', 'chalice-gods'),
  book('Wrath of the Triple Goddess', 'Rick Riordan', '#4a2a5c', '#f6f1e6', 'wrath-triple-goddess'),
  book('The Lost Hero', 'Rick Riordan', '#3f6f78', '#f6f1e6', 'lost-hero'),
  book('The Son of Neptune', 'Rick Riordan', '#2c5d8a', '#f6f1e6', 'son-of-neptune'),
  book('The Mark of Athena', 'Rick Riordan', '#3a3558', '#f6f1e6', 'mark-of-athena'),
  book('The House of Hades', 'Rick Riordan', '#3a2434', '#f6f1e6', 'house-of-hades'),
  book('The Blood of Olympus', 'Rick Riordan', '#e4dc9a', '#3a3218', 'blood-of-olympus', true),

  // Stacked books
  book('The $100 Startup', 'Chris Guillebeau', '#f1e6cf', '#9a2e28', '100-startup', true),
  book('The Psychology of Money', 'Morgan Housel', '#efe8d6', '#2a2a2a', 'psychology-of-money'),
  book('Sherlock Holmes: Death Cloud', 'Andrew Lane', '#1c1c1c', '#d8c39a', 'death-cloud'),

  // Last shelf photo
  book('Ikigai', 'Héctor García and Francesc Miralles', '#a9cbe0', '#1e3344', 'ikigai'),
  book('Do Epic Shit', 'Ankur Warikoo', '#f0d21c', '#1c1c1c', 'do-epic-shit'),
  book('The Subtle Art of Not Giving a F*ck', 'Mark Manson', '#e8793a', '#1c1c1c', 'subtle-art'),
  book('The Richest Man in Babylon', 'George S. Clason', '#2c2540', '#f6f1e6', 'richest-man'),
  book('Everything Is F*cked', 'Mark Manson', '#3dbaa4', '#1c1c1c', 'everything-fucked'),
  book('Pokémon Adventures', 'Hidenori Kusaka and Mato', '#d23b36', '#f6f1e6', 'pokemon-adventures-red'),
  book('Pokémon Adventures', 'Hidenori Kusaka and Mato', '#7fbf45', '#1c1c1c', 'pokemon-adventures-green'),
  book('The 48 Laws of Power', 'Robert Greene', '#e4572e', '#f3d27a', '48-laws'),
];

export const readingKindBadge: Record<ReadingKind, string> = {
  article: 'ARTICLE',
  book: 'BOOK',
  video: 'VIDEO',
  repo: 'REPO',
  paper: 'PAPER',
};

export const readingStatusLabels: Record<ReadingStatus, string> = {
  reading: 'Reading',
  finished: 'Finished',
  queued: 'Queued',
};
