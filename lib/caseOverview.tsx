import Ph from '@/components/Ph';
import type { Block } from '@/lib/blocks';

// Feedback version: the fixed facts shown up front on every case study, in the same
// order, plus what the home-page card says. Kept in code for the side-by-side review;
// once approved these move into the CMS (one SQL update).
// <Ph> marks details only Darshan can fill in.

export type Overview = {
  brand: string; // key in BRANDS
  sector: string;
  company: string;
  when: React.ReactNode; // month and year the project shipped
  shot?: { fit: 'contain'; bg?: string; pad: string; multiply?: boolean }; // how the card image is framed (multiply: blend a white background into the grey)
  cover?: string; // card image, when it differs from the case study banner
  noCover?: boolean; // leave the cover image out of the case study header (the home card keeps it)
  card: string; // impact-story title for the home card
  cardImpact: React.ReactNode;
  role: string; // my role: shown on the home card and in the case study header
  // the three cards under the case study header: one short line, then one sentence
  problem: { title: string; text: string };
  solution: { title: string; text: string };
  result: { title: string; text: string }; // title is the number
  links: { label: string; href?: string }[];
  site: { label: string; href: string }; // the company's public website, linked in the case study header
};

const LINKS = [{ label: 'Figma file' }, { label: 'Prototype' }, { label: 'Deck' }];

export const OVERVIEW: Record<string, Overview> = {
  'gold-sip': {
    brand: 'aspora',
    sector: 'Fintech · Wealth',
    company: 'Aspora',
    when: 'Oct 2026',
    cover: '/images/case-studies/aspora-card.webp',
    shot: { fit: 'contain', bg: '#ffffff', pad: '0' },
    card: 'How one setting turned a one-time gold buy into a habit',
    cardImpact: 'Target: SIP conversion from ~3% to 7%, and 6% of monthly transacting users on a SIP within 3 months',
    role: 'Lead Designer',
    problem: { title: 'People bought gold only once', text: '54% of our UAE gold buyers bought exactly once.' },
    solution: { title: 'A gold SIP on the buy page', text: 'Modelled on the money transfer they already make every month, so it felt familiar.' },
    result: { title: '~3% → 7%', text: 'is the 3-month target for SIP conversion. Results aren’t in yet.' },
    site: { label: 'aspora.com', href: 'https://www.aspora.com/' },
    links: LINKS,
  },
  impactcraft: {
    brand: 'impactcraft',
    sector: 'B2B SaaS · Generative AI',
    company: 'ImpactCraft',
    when: 'Apr 2025',
    noCover: true,
    card: 'Turning AI signals into a priority feed customer success teams act on',
    cardImpact: '74% of critical risks and opportunities now acted on within 24 hours, up from 18%',
    role: 'Lead Designer',
    problem: { title: 'One dashboard for every role', text: 'Customer success managers couldn’t tell which accounts needed them first.' },
    solution: { title: 'A priority feed for each role', text: 'It shows what to act on today, and why.' },
    result: { title: '18% → 74%', text: 'of critical risks and opportunities are now acted on within 24 hours.' },
    site: { label: 'impactcraft.ai', href: 'https://impactcraft.ai/' },
    links: LINKS,
  },
  checkout: {
    brand: 'meesho',
    sector: 'E-commerce',
    company: 'Meesho',
    when: 'Mar 2022',
    shot: { fit: 'contain', bg: '#fddfef', pad: '0' },
    card: 'One cart for many suppliers: how ordering got simpler',
    cardImpact: '11% growth in orders placed per day, 3 months after launch',
    role: 'Product Designer',
    problem: { title: 'One supplier per order', text: 'A basket from several suppliers meant placing several separate orders.' },
    solution: { title: 'One cart for many suppliers', text: 'Everything checks out in a single order, with a clear choice between Buy Now and Add to Cart.' },
    result: { title: '+11%', text: 'orders placed per day, 3 months after launch.' },
    site: { label: 'meesho.com', href: 'https://www.meesho.com/' },
    links: LINKS,
  },
  builder: {
    brand: 'sensibull',
    sector: 'Fintech · Trading',
    company: 'Sensibull',
    when: 'Mar 2020',
    card: 'Redesigning the one screen every options trader lives in',
    cardImpact: '350% growth in paid users, 6 months after launch',
    role: 'Founding Designer',
    problem: { title: 'The key feature, hardest to use', text: 'Building a strategy took too many clicks, and analysing it meant constant scrolling.' },
    solution: { title: 'Start from a view, not a leg', text: 'Traders pick bullish, bearish or neutral and get ready-made strategies to choose from.' },
    result: { title: '+350%', text: 'paid users, 6 months after launch, along with a few smaller feature revamps.' },
    site: { label: 'sensibull.com', href: 'https://sensibull.com/' },
    links: LINKS,
  },
};

// Order of the cards on the home page.
export const CARD_ORDER = ['impactcraft', 'gold-sip', 'checkout', 'builder'];

// Whole blocks swapped out, keyed by the CMS block's id (also for the next SQL).
export const BLOCK_SWAPS: Record<string, Block> = {
  // ImpactCraft: the final screen as a recording, so the interactions show
  '7fd884ab-f8a7-4953-ae25-4e5366709c40': {
    id: 'ic-final-video',
    type: 'image',
    style: 'board',
    url: '/images/case-studies/ic-priorities-poster.jpg',
    video: '/videos/ic-priorities.mp4',
    caption: 'The final priority feed: segmented, ranked, personalisable and action-first.',
  } as Block,
  // ImpactCraft: Girish's text quote above Takeaways gives way to the key design decisions;
  // his video plays after Takeaways.
  'e81b76c0-6ab3-4ae6-8021-419496977664': {
    id: 'ic-key-decisions',
    type: 'text',
    markdown: `## Key design decisions

| Key decision | What we did |
|---|---|
| Blend two directions | Took the signal categories from one direction and the ranked, action-first structure from another. |
| Lead with the action | Each card opens with the next step, like “Schedule executive check-in”, not just “payment success dropped”. |
| One feed, every role | Filters shape the same feed: leaders stay on risks and patterns, CSMs on their own tasks. |
| Keep the screen light | Moved reporting into its own tabs, so the first screen is only about what to do next. |`,
  } as Block,
};

// Blocks left out, by the CMS block's id (also for the next SQL).
export const BLOCKS_HIDDEN = new Set([
  '56e401c5-5d76-45aa-9168-139e49940919', // ImpactCraft: the “You figure it out.” quote under the findings
  'c31fef86-c72d-4656-8ec1-c23432e7b033', // ImpactCraft: "Notably, the research also told us what not to touch"
]);

// Blocks added in code, keyed by the id of the CMS block they follow (also for the next SQL).
export const BLOCKS_AFTER: Record<string, Block[]> = {
  // ImpactCraft: under the image of the final screen, how the feed is prioritised, then the card states. The order
  // of the first three by "How soon" matches that screen, which is sorted by time.
  '7fd884ab-f8a7-4953-ae25-4e5366709c40': [{
    id: 'ic-priority-map',
    type: 'text',
    markdown: `### Framework to decide what comes first

Every signal is placed by two things: how soon it matters, and how much is at stake. The ones high on both open the day.

| Priority signal | Example | How soon | Value at stake |
|---|---|---|---|
| At risk | Payment success fell 4% | 83 | 70.5 |
| Pattern | Monday settlement delays | 70 | 84 |
| Renewal | Contract due in 30 days | 66 | 57 |
| Expansion | Failed payments to win back | 26 | 72 |
| Relationship | Last contact 3 weeks ago | 74 | 24 |
| Opportunity | New interest, still early | 24 | 24 |`,
  } as Block, {
    id: 'ic-card-states-text',
    type: 'text',
    markdown: `### One card, defined for every use case

Each signal type has its own visual, and every card behaves the same way: at rest, on hover, pinned, and once a task is added.`,
  } as Block, {
    id: 'ic-card-states',
    type: 'image',
    style: 'xboard',
    pan: true,
    url: '/images/case-studies/ic-card-states.webp',
    caption: 'Five signal types across five states: default, hover, pinned, task added, and both.',
  } as Block],
};

// Copy simplifications applied to the CMS text in this version only.
export const COPY_FIXES: [string, string][] = [
  // ImpactCraft eyebrow (also for the next SQL)
  ['B2B SaaS · Generative AI · ImpactCraft', 'Generative AI · B2B SaaS'],
  // ImpactCraft emotional journey: the graph dips, so the day isn't a climb (also for the next SQL)
  ['a long climb through friction that only releases right at the end', 'a long dip into friction that only lifts right at the end'],
  // ImpactCraft User research visuals (ResearchMap.tsx): where we went, a count for each level, and
  // the plan's direction and expected result (for the next SQL). The counts (2, 4, 6) and "2 days"
  // at each office are placeholders until Darshan confirms them.
  [
    `| 12 people, at 3 levels | How many | Looks after | Responsibility |
|---|---|---|---|
| Managers and executives | | People | Manage the team, not accounts. They need the high-level read. |
| Senior CSMs | | People and accounts | Manage their own accounts and the CSMs below them, at the same time. |
| CSMs | | Accounts | Manage accounts only, many at once and at different stages. |

| Research step | What we did |
|---|---|
| Map the roles | Who is responsible for what, at every level. |
| Review the numbers | Time to go-live, adoption, change requests and satisfaction. |
| Follow the day | Interviews and shadowing, stage by stage: the tools used and the emotion felt. |
| Find the patterns | Pains set against opportunities, which gave us five findings. |`,
    `| 12 people, at 3 levels, in 2 companies | How many | Looks after | Responsibility |
|---|---|---|---|
| Where we went | GoComet, Mumbai | Dista, Pune | 2 days in each office |
| Who ran it | I led the research, with a product intern helping run it | | |
| Managers and executives | 2 | People | Manage the team, not accounts. They need the high-level read. |
| Senior CSMs | 4 | People and accounts | Manage their own accounts and the CSMs below them, at the same time. |
| CSMs | 6 | Accounts | Manage accounts only, many at once and at different stages. |

| Research step | What we did |
|---|---|
| Direction | Four things we wanted to learn about each role. |
| Find each role's real tasks | What each role actually does in a day, beyond the job title. |
| Review their daily progress | How they track where each account stands, and what slows it down. |
| Shadow their workflow | Sit with them as they work across SmartSheet, Jira, Slack, Excel and ImpactCraft. |
| Find the biggest frustrations | Where the day hurts most, which gave us five findings. |

| Level | Their job | Measured by | Their day | Felt most | Link |
|---|---|---|---|---|---|
| Managers and executives | Keep revenue on track across every account and every CSM. | Revenue, renewals and churn. | The team's targets and each account's health were tracked apart, so they couldn't see which accounts were putting the team's numbers at risk. | Fatigue | |
| Senior CSMs | Grow their own accounts while leading the CSMs below them. | Account health, renewals and escalations. | 60–70% of the day on calls, with escalations from every side and account health pieced together from Excel and the product. | Stress | Report to managers, lead the CSMs |
| CSMs | Get new clients live, then keep them using the product. | Time to go-live, adoption and change requests. | Many clients at once, each at a different stage, tracked across SmartSheet, Jira and Slack. | Overwhelm | Report to a senior CSM |
| Together | Three levels, three different needs: the read on the whole team, the risks across their accounts, and the next step on each one. One shared screen served none of them well. | | | | |`,
  ],
  // Directions go by name, not number: pills and slide labels (ImpactCraft and Aspora), captions,
  // and the solution text (also for the next SQL)
  ...[1, 2, 3, 4, 5, 6].map((n): [string, string] => [`Direction ${n} · `, '']),
  ['Direction 1: a single stripped-back', 'A single stripped-back'],
  ['Direction 2: an accounts monitor', 'An accounts monitor'],
  ['Direction 3: grouping the dump', 'Grouping the dump'],
  [
    'the category and signal segmentation of Direction 3 with the ranked, action-first structure of Direction 2',
    'the categories from “Patterns and signals” with the ranked, action-first structure of “A personal monitor + activity”',
  ],
  // ImpactCraft User research intro: why we started the research, the two clients and the time on
  // site, in about the same length (for the next SQL)
  [
    'Five months after every module went live, with two clients using the product every day, we started our research. We met their teams in their offices to understand their real workday, interviewing and shadowing people at each level to see how each role got things done with the tool, and how each stage **felt**.',
    "Five months after go-live, our two clients kept sending change requests and support tickets for small fixes, and **the part of the product we expected them to use most was the one they hadn't adopted.** So we spent two days in each office, GoComet's in Mumbai and Dista's in Pune, interviewing and shadowing people at each level to learn their real workflow, and how each stage felt.",
  ],
  // ImpactCraft Old state and Problem headings: just the section name (for the next SQL)
  ['## Old state — one dump for everyone', '## Old state'],
  ['## The proposed solution — a priority feed', '## The proposed solution'],
  ['## Process — three directions, tested against the findings', '## Process\n\n#### Three directions, tested against the findings'],
  ['### One calm stream', '### One stream'],
  ['### How the feed decides what comes first', '### Framework to decide what comes first'],
  // ImpactCraft: what each direction brought to the final design, joining into the priority feed
  ['without the mental tax** the research had flagged.', 'without the mental tax** the research had flagged.\n\n| Iteration | What we kept |\n| --- | --- |\n| One stream | Simplicity: one clean feed to read; Less on screen, so a lower cognitive load |\n| A personal monitor + activity | The key numbers up top; Cards that lead with the next action; Ranked by value at stake |\n| Patterns and signals | Signals grouped by type; Scanning by category, not row by row; Filters, so each role sees its own view |\n| Priority feed | One simple feed of action-first cards, grouped by signal type and ranked by value. |'],
  ['## The problem — one screen, a whole hierarchy', '## The problem'],
  // ImpactCraft Problem: drop the "Who the user is" paragraph (for the next SQL)
  [
    '\n\n**Who the user is.** Customer success teams at B2B SaaS companies: CSMs juggling many accounts at different stages, and the managers and executives who oversee them. For all of them, the Priorities page is the first screen of the day.',
    '',
  ],
  // ImpactCraft findings become what users needed from the Priorities page, drawn as cards by
  // components/PageNeeds.tsx (for the next SQL)
  [
    "### What we heard, again and again\n\nFive findings surfaced across every conversation:\n\n* **Overwhelm from breadth.** CSMs manage many clients at different phases and track them across scattered tools — the most-named feeling in the study.\n* **Blind spots surface late.** Missed cases became change requests and timeline slips; problems were caught too far downstream.\n* **Everything is scattered.** Context lived across separate systems, so nothing important was in one place.\n* **Low control, high interpretation.** Clients were often vague or unresponsive, leaving the CSM to carry the load.\n* **Relevance is role-specific.** Leadership wanted risks, updates and the high-level read; the people doing the work wanted the concrete next action.",
    `### What users needed from the Priorities page

Across both teams and all three levels, the same five needs kept coming up. They became the brief for the redesign.

| Need | What we heard |
|---|---|
| Show me where to start | Everyone opened the page to many accounts at different stages, with nothing ranked. Overwhelm was the most-named feeling in the study. |
| Warn me early | Risks showed up only once they had become change requests, slipped timelines or missed renewals. By then it was too late. |
| Put it in one place | Account health, renewal dates and follow-ups lived across SmartSheet, Jira, Slack and Excel, so the page wasn't where the day started. |
| Tell me what to do | Clients were often vague, so every signal had to be read and worked out by hand. People wanted the next step, not more data. |
| Show me what's mine | Managers wanted the read on the whole team, senior CSMs the risks across their accounts, and CSMs the next step on each one. The page showed them all the same thing. |`,
  ],
  // ImpactCraft findings: the “you figure it out” line reads as vague (also for the next SQL)
  ['unresponsive — “you figure it out” — leaving the CSM', 'unresponsive, leaving the CSM'],
  // ImpactCraft subtitle: keep only the first sentence (still to go into the CMS with the next SQL)
  [
    ' This redesign turned its one-size-fits-all dashboard into a priority feed each role could act on.',
    '',
  ],
  // ImpactCraft Overview: two paragraphs down to three lines (also for the next SQL)
  [
    "ImpactCraft is a **generative AI customer intelligence platform** for B2B customer success teams, built from scratch. It reads every place a customer leaves a trace (email, Slack, support tickets, product usage, accounting, finance and CRM) and turns that activity into signals: risks, opportunities and patterns for every account.\n\nThe **Priorities** page is where those signals land, and the first screen every customer success manager opens each morning. This is how research turned it from one dense dashboard into a priority feed each role could act on.",
    'ImpactCraft turns every trace a customer leaves, from email to CRM, into **signals**: risks, opportunities and patterns. They land on the **Priorities** page, the first screen customer success managers open each morning.',
  ],
  [
    'Today a repeat purchase needs intent, a session and a decision. After SIP it needs a working card.',
    'Before SIP, every purchase was a fresh decision. With SIP, gold gets bought automatically.',
  ],
];
