// Content blocks shared by the admin BlockEditor and the public renderers.
// Thoughts use the basic four (text, image, video, embed). Case studies can
// also use the richer layout blocks below.

export type Tone = '' | 'dropped' | 'partly' | 'kept';

export type GalleryItem = { url: string; caption: string };
export type StatItem = { value: string; label: string; bad: boolean };
export type CardItem = { title: string; body: string };

export type TextBlock = {
  id: string;
  type: 'text';
  markdown: string;
  // Case-study extras (all optional)
  style?: '' | 'intro'; // intro = larger paragraph text
  tag?: string; // small pill after the title, e.g. "Dropped"
  tone?: Tone; // pill colour
  anchor?: string; // section id, e.g. "problem"
  nav?: string; // label in the floating section nav
  navHideMobile?: boolean;
};
export type ImageBlock = {
  id: string;
  type: 'image';
  url: string;
  caption: string;
  style?: '' | 'board' | 'xboard'; // board = wide frame (860px), xboard = extra wide (1112px, same as phone trays)
  video?: string; // a silent screen recording shown instead; url is then its still
  pan?: boolean; // a very wide sheet: on phones it swipes sideways inside its frame
};
export type VideoBlock = { id: string; type: 'video'; url: string };
export type EmbedBlock = { id: string; type: 'embed'; url: string; html: string };
export type GalleryBlock = {
  id: string;
  type: 'gallery';
  // tray = wide grey tray, plain = inside the text column, banner = hero banner
  layout: 'tray' | 'plain' | 'banner';
  columns: number; // 1–5
  key?: number[]; // the screens (from 0) shown before "See all states"; added in code (GROUP_KEYS)
  items: GalleryItem[];
};
export type StatsBlock = { id: string; type: 'stats'; items: StatItem[]; source: string };
export type QuoteBlock = { id: string; type: 'quote'; text: string; note: string };
export type CardsBlock = { id: string; type: 'cards'; items: CardItem[] };
export type DecisionBlock = {
  id: string;
  type: 'decision';
  kicker: string;
  title: string;
  aLabel: string;
  aBody: string;
  bLabel: string;
  bBody: string;
  call: string; // markdown, e.g. "**The call:** Option B."
  markdown: string; // body text under the call
  columns: number; // screens: 1 = single phone, 2+ = wide tray
  items: GalleryItem[];
};

// A user-research callout: what users told us. What it changed goes in the text around it.
export type InsightBlock = {
  id: string;
  type: 'insight';
  label: string; // e.g. "Wave 1 · Reward picker"
  heard: string; // markdown (inline)
  quote: string; // users' own words; kept for the record, not shown
  changed: string; // markdown (inline); kept for the record, not shown
};

// Several text + gallery pairs shown as tabs that move on by themselves. Made in code (BLOCK_TABS in
// lib/caseOverview.tsx) from ordinary blocks, so the CMS doesn't offer it.
export type TabsBlock = { id: string; type: 'tabs'; label: string; tabs: { label: string; blocks: Block[] }[] };

export type Block =
  | TabsBlock
  | TextBlock
  | ImageBlock
  | VideoBlock
  | EmbedBlock
  | GalleryBlock
  | StatsBlock
  | QuoteBlock
  | CardsBlock
  | DecisionBlock
  | InsightBlock;

export type BlockType = Block['type'];

export const BASIC_BLOCKS: BlockType[] = ['text', 'image', 'video', 'embed'];
export const CASE_STUDY_BLOCKS: BlockType[] = [
  'text',
  'image',
  'gallery',
  'stats',
  'quote',
  'cards',
  'decision',
  'insight',
  'video',
  'embed',
];
