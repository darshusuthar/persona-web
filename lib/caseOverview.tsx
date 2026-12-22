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
    card: 'From one-time gold buys to 12x with SIP',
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
export const CARD_ORDER = ['gold-sip', 'impactcraft', 'checkout', 'builder'];

// Whole blocks swapped out, keyed by the CMS block's id (also for the next SQL).
export const BLOCK_SWAPS: Record<string, Block> = {
  // Aspora: how the research ran and who with. The three groups come from the problem's own numbers.
  // The user counts are placeholders ("?") until Darshan confirms them, and so is the split into groups.
  '22599c6e-ba64-4090-86a0-2baf18a24a75': {
    id: '22599c6e-ba64-4090-86a0-2baf18a24a75',
    type: 'text',
    nav: 'Research',
    anchor: 'research',
    markdown: `## User research

Research ran two ways. We benchmarked the apps our users already know, and we put every direction in front of users as we went, not in one study at the end. What they told us sits in the purple **User research** notes further down.

### Who we spoke to, and why

| Cohort | Users | Signal | What we asked |
|---|---|---|---|
| How it ran | on calls with the screen shared | We watched them go through each direction and asked as they went. | |
| Everyone | Indians in the UAE who send money home every month | They already have a monthly habit. We split them by what they had done with gold. | |
| Bought once | 6? | 54% of buyers. Our biggest loss, so our biggest group. | What stopped the second buy? |
| Bought again | 3? | 46% of buyers, but only 1 in 20 repeat buys came a month apart. | What brought them back, and why not every month? |
| Never bought gold | 3? | They trust Aspora with money, but not yet with gold. | What would make gold part of sending money home? |

### What we wanted to know

| We wanted to know | What we heard |
|---|---|
| Why would someone save in gold regularly? | They start with a goal, then plan the amount around it. |
| What already works in the buy flow? | Three simple steps, and the certificate at the end. |
| How long would they commit for? | As long as they’re happy with it. No fixed end date. |
| What gets in the way of starting? | Picking a reward, and two different numbers on one screen. |`,
  } as Block,
  // Aspora: the direction opens on its four key screens (BLOCKS_AFTER), then goes into each moment
  '91bbdf8f-2cc2-40c2-bbbe-7ef76afbb249': {
    id: '91bbdf8f-2cc2-40c2-bbbe-7ef76afbb249',
    type: 'text',
    anchor: 'final',
    markdown: `## The proposed direction

Discover, set up, celebrate and live with it. Each moment had its own job, and its own definition of honest.`,
  } as Block,
  // Aspora: "The unglamorous half" in two short paragraphs (also for the next SQL)
  'b677b78c-90ce-455e-9e8e-2ffdb599f241': {
    id: 'b677b78c-90ce-455e-9e8e-2ffdb599f241',
    type: 'text',
    anchor: 'craft',
    markdown: `## The unglamorous half

### One certificate, every screen height

Many of our users are on older, smaller phones, so the certificate adapts to the screen instead of scrolling or cropping. The name, the grams and the purity always stay.`,
  } as Block,
  '4a37d437-70a7-492d-84f7-2f860250afa9': {
    id: '4a37d437-70a7-492d-84f7-2f860250afa9',
    type: 'text',
    markdown: `### Limits without dead ends

UAE gold has a Đ55,000 lifetime limit before extra verification. Instead of failing at payment, the page shows what’s left to buy, and how to unlock a higher limit.`,
  } as Block,
  // Aspora: how we validated it, cut to the four success measures (also for the next SQL)
  '4a9b89cd-151f-4c39-97e0-62ced638451c': {
    id: '4a9b89cd-151f-4c39-97e0-62ced638451c',
    type: 'text',
    nav: 'Success',
    anchor: 'validation',
    markdown: `## Success measures

We measure success on numbers the business already tracks, with targets set in the PRD.

| Metric | Baseline | Target |
|---|---|---|
| SIP funnel conversion | ~3% | 7% in 3 months |
| M1 retention (UAE) | ~30% | 60% · ~80% SIP |
| M+3 SIP retention | 17% | 60% |
| Sell-to-buy ratio | 76% | < 40% |

The three-month results will be added here once they’re in.`,
  } as Block,
  // Aspora: the problem in one sentence, its business and user sides, then the goals. Takes over from the stats block (hidden below)
  'ceb69d3a-232b-4e5c-9636-d2ca0378b4c0': {
    id: 'ceb69d3a-232b-4e5c-9636-d2ca0378b4c0',
    type: 'text',
    nav: 'Problem',
    anchor: 'problem',
    markdown: `## The problem

| The problem | In one line | Chart | Note |
|---|---|---|---|
| Everyone | 54% of gold buyers bought once and never came back. | 54 of 100 | |
| Business problem | We had to find new buyers every month. | May 39, Jun 31, Jul 27 | Share of buyers who came back the next month. |
| User problem | Gold had no place in their monthly routine. | Money home 6, Gold 1 | They send money home every month. Gold was a fresh decision each time. |

### Goals

| Goal | Now | Target |
|---|---|---|
| Bring buyers back the next month | ~30% | 60% |
| Turn more visitors into regular savers | ~3% | 7% |
| Keep them saving after three months | 17% | 60% |
| Keep gold in the vault, not sold back | 76% | < 40% |`,
  } as Block,
  'ba6b971c-b235-490b-ae2f-eeb99e5a910d': {
    id: 'ba6b971c-b235-490b-ae2f-eeb99e5a910d',
    type: 'text',
    markdown: `### The opportunity

In tests, a gold SIP drew **twice the intent** of plain gold. So we bet on making SIP the main way to buy, with one-time buying still there.

| Funnel test | Intent |
|---|---|
| Gold SIP | 44% |
| Plain gold | 22% |`,
  } as Block,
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
  'b79aad63-22c8-4de3-95aa-3cb3399ab219', // Aspora: "Pay: when the first payment is still processing, or fails", and its screens
  'd56087c6-6521-4606-be7e-7984a16d2fc2',
  '62d52c9e-3d61-44d7-b1de-6f65865b17bd', // Aspora: "A system, not a set of screens"
  '64cec65c-c388-4ffd-bbec-826be1a0462e', // Aspora: the old "system before" diagram; the product map under Overview covers it
  '01117f3b-a413-4b6c-8827-f2d77d4963a1', // Aspora: the "Processing everything" direction, and its screens
  '63f41a3d-89a2-499c-89e7-679d9875c522',
  '016b367f-ef4e-4118-b800-3a9872819551', // Aspora: the “Before SIP, every purchase was a fresh decision” quote
  '15d6608f-1d5b-488b-98d3-20a1b73b05f1', // Aspora: the 2 × 2 of problem numbers, now charts (GoldSignals)
  '56e401c5-5d76-45aa-9168-139e49940919', // ImpactCraft: the “You figure it out.” quote under the findings
  'c31fef86-c72d-4656-8ec1-c23432e7b033', // ImpactCraft: "Notably, the research also told us what not to touch"
]);

// Aspora "How we arrived at the solution": one line under each title says what we shipped. It replaces the
// "The call" box and the paragraph after it (also for the next SQL).
export const DECISION_SUBTEXT: Record<string, string> = {
  'cd47fcc3-f426-4c8c-8ffa-fe1386a2b0f8': 'The cheapest way to change behaviour is to change the default, so the buy page opens on SIP.',
  'fe46034a-c641-4f0a-a71f-8dc5d76eb097': 'We went with how people actually bought, and one sheet holds the whole schedule instead of three controls.',
  'eeebea98-328e-4e1a-b3ff-656716b79f9c': 'Offers apply on their own, and the SIP has one dated reward: 5% extra gold on the 5th buy.',
  'ac13380a-b8a9-47f9-9791-082c88a9ec76': 'People start a SIP with a goal in mind, so we kept the future number, split it into its parts, and said it isn’t guaranteed.',
  'f989077c-0ffa-4f63-b98a-259fbb202255': 'We took the claim out of the purchase. A quiet strip above the keypad says it instead.',
  '09d80bf1-8e50-46db-bc74-5d806dff9c2c': 'A pause we can’t honour is worse than no pause, so the rest is designed and parked.',
  '978c5ffa-bfa8-4926-9fff-1094cd3fd027': 'Stopping is the most important moment in a recurring product, so the exit nudge went through more rounds than any other sheet.',
  '84f17b24-96cd-4089-bd94-e16f4329b425': 'The version we shipped reminds people what their SIP does for them, and lets them stop without guilt.',
};

// The four screens (counted from 0) a big group opens on; "See all states" shows the rest.
export const GROUP_KEYS: Record<string, number[]> = {
  '6af98ae4-1ae3-4123-90f9-78088816da2d': [0, 2, 5, 7], // old flow: order, review, certificate, an empty month later
  'a1958898-7e59-40cb-8054-d5e5edbbf11f': [0, 1, 2, 4], // own product: amount, how many payments, authorise, manage
  'bd05ac35-0a6d-4538-9c34-bb6e9e2025de': [0, 1, 2, 3], // educate and reward: intro, calculator, pick a reward, success
  '10c003df-4ce0-4d9b-bab8-397562d1e64a': [0, 1, 2, 3], // celebrate: projection, review, "discipline", congratulations
  '988f02d0-b5a4-485a-9a7f-97bdb834b1d2': [0, 1, 2, 4], // one question: amount, day sheet, review, weekly tracker
  '1f76afc2-fad4-4145-8d93-e98c439e3645': [1, 3, 4, 5], // like a transfer: one-time, SIP, the 3% sheet, exit sheet
  '1e5d01d2-a61b-462d-9629-2912d0f37f49': [0, 1, 2, 3], // goal nudge: amounts, goal, tola, ruler
  'bc06373c-1d13-47ea-b433-9a90340dd38b': [0, 1, 2, 4], // set up: SIP, how often, the 31st, summary (growth is shown earlier)
  '927e33ef-d97d-4d6a-b1ee-d90d4e9f3889': [1, 2, 3, 4], // tracker: building, gift, retrying, missed
};

// Text + screens pairs that become tabs. They take the place of the first block listed.
export const BLOCK_TABS: { id: string; label: string; tabs: { label: string; ids: string[] }[] }[] = [
  {
    id: 'aspora-v1-cuts',
    label: 'What we cut from v1',
    tabs: [
      { label: 'Step-up', ids: ['399e4241-2dd7-42da-8dda-aaa913ac34a1', '42f707c4-e6da-46b7-be10-0aa7614392b3'] },
      { label: 'Comeback reward', ids: ['f7b343e9-b0de-4338-a6af-125278178091', '8a1549f3-0ea4-4a31-a495-82086d166317'] },
      { label: 'Goal nudge', ids: ['ce6aaaad-8622-4d79-a7b7-b72c147ca968', '1e5d01d2-a61b-462d-9629-2912d0f37f49'] },
      { label: 'Gold SIP Album', ids: ['c84b3735-a7be-40f1-8a48-1350949f6a2c', 'a818250a-6b44-4e9b-bc9b-146535cda664'] },
    ],
  },
];

// Blocks added in code, keyed by the id of the CMS block they follow (also for the next SQL).
export const BLOCKS_AFTER: Record<string, Block[]> = {
  '91bbdf8f-2cc2-40c2-bbbe-7ef76afbb249': [{
    id: 'aspora-key-screens',
    type: 'gallery',
    layout: 'tray',
    columns: 4,
    items: [
      { url: 'https://iirjcxslhdclsxfzixes.supabase.co/storage/v1/object/public/media/case-studies/aspora/vault__gold-home-no-sip-yet.webp', caption: '**Gold home**' },
      { url: 'https://iirjcxslhdclsxfzixes.supabase.co/storage/v1/object/public/media/case-studies/aspora/f_sip_weekly.webp', caption: '**SIP buy page**' },
      { url: 'https://iirjcxslhdclsxfzixes.supabase.co/storage/v1/object/public/media/case-studies/aspora/afterpay__7-1a-gold-added-the-certificate-lands.webp', caption: '**Certificate**' },
      { url: 'https://iirjcxslhdclsxfzixes.supabase.co/storage/v1/object/public/media/case-studies/aspora/states__tracker-gift-next.webp', caption: '**SIP detail**' },
    ],
  } as Block, {
    id: 'aspora-discover',
    type: 'text',
    markdown: `### Discover: a Gold home that changes with you

Three states — no SIP yet, SIP active, past SIPs only. A new user sees Start SIP marked as new; an active saver gets a “Your SIP” tile with its live count; a lapsed saver is invited to create a new one. Home transactions show only *successful* instalments with a SIP pill; skipped or retrying buys live in the SIP’s own ledger, where they have context.`,
  } as Block],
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
  // Aspora: case study title (12x is Darshan's figure)
  ['From one-time gold buys to a weekly habit.', 'From one-time gold buys to 12x with SIP.'],
  // Aspora Overview: two paragraphs down to one, then how the products connect (also for the next SQL)
  [
    "Aspora is a fintech for the Indian diaspora, built on Shivalik Small Finance Bank's rails — remittance, NRI banking and gold. Digital gold in the UAE worked as a **product**: people trusted the insured vault and bought from it. It didn't work as a **habit**.\n\nThis is the story of Gold SIP: why people stopped coming back, what we tried, the calls that shaped it, and how we'll know it worked.",
    `Aspora helps Indians abroad send money home, bank in India and invest in digital gold. People trusted the gold vault enough to buy once, but not to come back. **Gold SIP** was designed to turn that single buy into a habit.

| Aspora product | What it does |
|---|---|
| NRI banking | NRE and NRO accounts |
| Remittance | Money sent home, every month |
| Digital gold | Bought and kept in a vault |
| Home carousel | Swipe past banking to a gold widget that changes with the user |
| Remittance journey | Gold is offered as people send money home |
| Gold tab | Always there in the bottom navigation |`,
  ],
  // Aspora research notes: they now hold only what users said, so what each one changed is told in the
  // paragraphs around it (also for the next SQL, with `changed` emptied on the seven insight blocks)
  [
    "That set our bar: ask for less before the commitment, show the outcome honestly, and design for life after setup.",
    "That set our bar: ask for less before the commitment, show what the money adds up to as a plan rather than a promise, and design for life after setup.",
  ],
  [
    "the few who returned did so in the same session.",
    "the few who returned did so in the same session.\n\nTwo things were worth protecting. SIP had to fit inside the same three-step simplicity, and the certificate of ownership had to stay as the payoff of every buy.",
  ],
  [
    "A clear model — but two doors to the same gold, and a fixed-term question nobody needed (later struck from the PRD).",
    "A clear model, but it put two doors to the same gold and asked a fixed-term question nobody needed. So we cut the payment-count step and struck the fixed term from the PRD: a Gold SIP runs until you stop it.",
  ],
  [
    "Rewards and education are real levers, and nudges for lapsed savers survived. But every extra choice sat *before* the commitment — the start of our first real disagreement (see “Rewards” below).",
    "Rewards and education are real levers, but every extra choice sat *before* the commitment.\n\nSo most of the nudges came out of the buy journey, and only the ones for lapsed savers stayed, outside the purchase. Rewards stopped being a choice too: offers now apply automatically, and the SIP's own reward became one dated milestone on the tracker. That was our first real disagreement (see “Rewards” below).",
  ],
  [
    "Both were rewritten around **state honesty**.",
    "Both were rewritten around **state honesty**.\n\nWe also made the instalment amount the hero of the buy page, and moved the projection into a breakdown you tap to open.",
  ],
  [
    "when it's really a leasing yield (see “Leasing” below).",
    "when it's really a leasing yield (see “Leasing” below). The exit sheet went as well. Leaving the buy page now offers one light thing, a price alert, once per session, and the heavier “are you sure?” moment was saved for stopping a SIP (see “The final exit nudge” below).",
  ],
  // Aspora headings, and five directions instead of six (also for the next SQL)
  [
    "## Old state — a transaction, not a relationship",
    "## Old state",
  ],
  [
    "## Process — six directions, tested as we went\n\nWe explored six directions before landing on one.",
    "## The process\n\nWe explored five directions, each tested with users as we went, before landing on one.",
  ],
  [
    "Six directions narrowed to one spine",
    "Five directions narrowed to one spine",
  ],
  [
    "For each: the tension, what I recommended, and what we gave up.",
    "For each: the two sides we weighed, and the screen we shipped.",
  ],
  // Aspora: direction title, the real constraint on the exit nudge, and shorter takeaways (also for the next SQL)
  [
    "No pause to offer, and no accumulated value or projection allowed here — holdings don't map to a SIP, since users can sell vault gold anytime.",
    "Time. With the deadline close and limited engineering bandwidth, we cut everything else from the stop flow and committed to the basic version.",
  ],
  [
    "\n\n### What I'd do differently\n\n- Settle the offer model with the PM *before* designing reward UI — we redesigned reward surfaces three times as the maths changed.\n- Put the dense decision screen in front of real users in week two, not week six.\n- Agree the leasing vocabulary once, across product, marketing and legal, and enforce it in the component library.\n\n### What's next\n\n- Turn on the parked levers: pause, skip, step-up and card change.\n- Ship the Gold SIP Album and the comeback reward once the central reward engine lands.\n- The same engine for silver, then equities.",
    "",
  ],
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
