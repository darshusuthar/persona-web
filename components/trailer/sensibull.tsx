import { img } from '@/lib/media';
import { A, vars, type Trailer } from './types';
import { Caps, findingsScene, rt, shotPanelsScene, timeline, usersScene, type Finding } from './draw';

// The Sensibull Strategy Builder trailer: the case study start to finish, told the same
// way as the ImpactCraft and Aspora ones (one idea at a time, every beat held for as long
// as it takes to read, see `rt` in draw.tsx). Every fact comes from the case study
// (Supabase blocks for slug "builder" and lib/caseOverview.tsx) or its screenshots;
// keep them in step if either changes.

const S = (name: string) => img(`case-studies/sensibull/${name}`);
const SHOT = {
  old: S('Old-Sensibull-Builder-v2.png'), // 2934 wide
  legsWire: S('Wireframing-legs-add-and-edit-scaled.jpg'), // 2000 wide
  readyWire: S('Readymade-strategies-wireframing-1.png'), // 2000 wide
  layoutWire: S('Desktop-wireframingjpg.jpg'), // 1920 wide
  final: S('Final-version-v3.jpg'), // 3726 wide
  drawer: S('Builder-leg-picker-drawer-v2.png'), // 2579 wide
};

/* ---------- 2 · the basics ---------- */

const BASICS = [
  ['Call', 'Makes money if the price goes up.'],
  ['Put', 'Makes money if the price goes down.'],
  ['Strategy', 'Calls and puts combined. Each one is a leg.'],
  ['The builder', 'Where traders assemble and analyse every strategy.'],
];
const BASIC_T = (() => {
  const tl = timeline(1);
  const at = BASICS.map(([w, l]) => tl.read(`${w} ${l}`, 0.7));
  return { at, end: tl.t };
})();

/* ---------- 5 · what eight traders told us ---------- */

const HEARD = [
  ['Too many clicks', 'Selecting and editing a leg was slow, in fast markets.'],
  ['Scrolling', 'Back and forth between the graph, key data and sliders.'],
  ['The graph', 'The most important part of the screen.'],
  ['Max loss', 'Clarity on profit and loss, before hitting trade.'],
  ['Try once', 'New traders would give it a go, if the risk was clear.'],
];
const HEARD_T = (() => {
  const tl = timeline(1);
  const at = HEARD.map(([w, l]) => tl.read(`${w} ${l}`, 0.7));
  return { at, end: tl.t };
})();

/* ---------- 7 · what expert reviews changed ---------- */

const FINDINGS: Finding[] = [
  {
    heard: 'Selecting and editing a leg was difficult and time-consuming during market hours.',
    did: 'Adding a buy or sell leg became a single click, in a drawer that slides up in context.',
  },
  {
    heard: 'On Opstra, traders happily edited a leg in a whole new window, because it kept them focused.',
    did: 'So the drawer takes over for that one task, then leaves without breaking the flow.',
  },
  {
    heard: 'Constant scrolling between the graph, key data and sliders.',
    did: 'The graph and sliders got two thirds of the screen. The strategy and summary got one third.',
  },
  {
    heard: 'Traders were used to building on the left and analysing on the right.',
    did: 'We froze the layout around that habit, instead of breaking it.',
  },
];

/* ---------- 8 · the starting point: a direction, not a leg ---------- */

const TRENDS = [
  { n: 'Bullish', d: 'M14 74 L92 74 L178 20', tone: 'up' },
  { n: 'Neutral', d: 'M14 74 L66 24 L126 24 L178 74', tone: 'flat' },
  { n: 'Bearish', d: 'M14 20 L92 20 L178 74', tone: 'down' },
];
const TREND_CAPS = [
  'Traders already think in three words: bullish, bearish and neutral.',
  'So that became the starting point. Pick a direction, and the system builds the legs.',
];
const TREND_T = (() => {
  const tl = timeline(0.4 + rt('Start from a direction, not a leg.') - 0.6);
  const at = TRENDS.map(() => tl.step(0.6));
  const c1 = tl.read(TREND_CAPS[0], 0.2);
  const pick = tl.step(0.1);
  const c2 = tl.read(TREND_CAPS[1], 1.2);
  return { at, c1, pick, c2, end: tl.t };
})();

function trendGeo(tall: boolean) {
  return tall
    ? { w: 640, pos: TRENDS.map((_, i) => ({ left: 40, top: 330 + i * 220 })), cap: { x: 40, y: 1080, w: 640 } }
    : { w: 320, pos: TRENDS.map((_, i) => ({ left: 130 + i * 360, top: 230 })), cap: { x: 90, y: 590, w: 1100 } };
}

export const SENSIBULL: Trailer = {
  cta: 'Watch a story instead',
  theme: 'orange',
  preload: Object.values(SHOT),
  scenes: [
    {
      id: 'open',
      label: 'Cold open',
      dur: 7,
      say: 'The most important feature of options trading was the hardest to use. This is how Sensibull’s Strategy Builder was rebuilt.',
      render: () => (
        <>
          <A d={0.3} k="fade" className="tr-eyebrow">
            A case study by Darshan Suthar
          </A>
          <A d={1} k="blur" as="h2" className="tr-h tr-xl">
            The most important feature. <span className="tr-grad">The hardest to use.</span>
          </A>
          <A d={3} className="tr-p">
            Sensibull’s Strategy Builder, where options traders build every trade.
          </A>
        </>
      ),
    },
    {
      id: 'basics',
      label: 'The basics',
      dur: BASIC_T.end + 0.3,
      say: `First, the basics. ${BASICS.map(([w, l]) => `${w}: ${l}`).join(' ')}`,
      render: () => (
        <>
          <div className="tr-head">
            <A d={0.2} k="fade" className="tr-eyebrow">
              First, the basics
            </A>
          </div>
          {BASICS.map(([word, line], i) => {
            const lastOne = i === BASICS.length - 1;
            return (
              <div key={word} className="tr-cyc" style={vars({ '--d': `${BASIC_T.at[i]}s`, '--e': lastOne ? '9999s' : `${BASIC_T.at[i + 1] - 0.45}s` })}>
                <b className="tr-cyc-word">{word}</b>
                <span className="tr-cyc-line">{line}</span>
              </div>
            );
          })}
          <div className="tr-dots">
            {BASICS.map((_, i) => (
              <i key={i} style={vars({ '--d': `${BASIC_T.at[i]}s` })} />
            ))}
          </div>
        </>
      ),
    },
    usersScene({
      eyebrow: 'The users',
      titleText: 'One builder, two kinds of traders.',
      title: (
        <>
          One builder, <span className="tr-grad">two kinds of traders.</span>
        </>
      ),
      cards: [
        {
          name: 'Pro F&O traders',
          label: 'Need',
          text: 'Speed in fast markets, the graph up front, and a clear max profit and loss.',
          cap: 'Pros build and adjust strategies live, during market hours.',
        },
        {
          name: 'Equity traders',
          label: 'Need',
          text: 'Plain words instead of legs, a small and clear max loss, and the confidence to try once.',
          cap: 'Equity traders were new to options, and the business wanted to bring them in.',
        },
      ],
      outro: 'The builder had to work for both.',
    }),
    shotPanelsScene({
      id: 'old',
      label: 'The old builder',
      eyebrow: 'Before',
      panels: [
        {
          title: 'Everything fought for one screen.',
          src: SHOT.old,
          iw: 2934,
          crop: [88, 73, 2758, 1497],
          spots: [
            { box: [220, 337, 1188, 249], text: 'Legs were edited inside a dense table.' },
            { box: [220, 977, 1188, 525], text: 'Max profit and loss sat far below, hard to read before a trade.' },
            { box: [1438, 977, 1320, 314], text: 'And the sliders sat away from the graph, so every change meant scrolling.' },
          ],
        },
      ],
      outro: { text: 'Pros were slowed down. New traders never started.', cls: 'warn' },
    }),
    {
      id: 'heard',
      label: 'Research',
      dur: HEARD_T.end + 0.3,
      say: `We interviewed eight traders, six pros and two new to options. ${HEARD.map(([w, l]) => `${w}: ${l}`).join(' ')}`,
      render: () => (
        <>
          <div className="tr-head">
            <A d={0.2} k="fade" className="tr-eyebrow">
              Chapter 1 · 8 trader interviews, 6 pro and 2 new
            </A>
          </div>
          {HEARD.map(([word, line], i) => {
            const lastOne = i === HEARD.length - 1;
            return (
              <div key={word} className="tr-cyc" style={vars({ '--d': `${HEARD_T.at[i]}s`, '--e': lastOne ? '9999s' : `${HEARD_T.at[i + 1] - 0.45}s` })}>
                <b className="tr-cyc-word">{word}</b>
                <span className="tr-cyc-line">{line}</span>
              </div>
            );
          })}
          <div className="tr-dots">
            {HEARD.map((_, i) => (
              <i key={i} style={vars({ '--d': `${HEARD_T.at[i]}s` })} />
            ))}
          </div>
        </>
      ),
    },
    shotPanelsScene({
      id: 'wireframes',
      label: 'Wireframing',
      eyebrow: 'Chapter 2 · Two problems, wireframed',
      panels: [
        {
          title: 'Add a leg in one click.',
          src: SHOT.legsWire,
          iw: 2000,
          crop: [0, 0, 2000, 1141],
          spots: [
            { box: [100, 140, 1060, 120], text: 'Strike type and expiry, set once at the top.' },
            { box: [630, 410, 220, 90], text: 'Then a buy or sell leg is one click: B or S, beside its strike.' },
          ],
        },
        {
          title: 'Ready-made strategies.',
          src: SHOT.readyWire,
          iw: 2000,
          crop: [90, 80, 1820, 710],
          spots: [
            { box: [96, 84, 328, 326], text: 'Known patterns, each with its payoff graph and direction.' },
            { box: [90, 456, 1820, 328], text: 'Pick one, and the system builds the legs. New traders learn; pros start faster.' },
          ],
        },
        {
          title: 'A third to build, two thirds to analyse.',
          src: SHOT.layoutWire,
          iw: 1920,
          crop: [38, 48, 893, 643],
          spots: [
            { box: [58, 77, 298, 595], text: 'Once set, the strategy and its summary need little room.' },
            { box: [369, 202, 543, 461], text: 'The graph and target sliders get the rest, side by side.' },
          ],
        },
      ],
    }),
    findingsScene(FINDINGS, 'Reviewed with expert traders at every round', 'What reviews changed'),
    {
      id: 'direction',
      label: 'A direction, not a leg',
      dur: TREND_T.end + 0.3,
      say: `Start from a direction, not a leg. ${TREND_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const g = trendGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                What I did differently
              </A>
              <A d={0.4} as="h2" className="tr-h tr-hs">
                Start from a direction, <span className="tr-grad">not a leg.</span>
              </A>
            </div>
            {TRENDS.map((t, i) => (
              <A
                key={t.n}
                d={TREND_T.at[i]}
                k="pop"
                className={`tr-app tr-trend${i === 0 ? ' pick' : ''}`}
                style={{ ...g.pos[i], width: g.w, ...vars({ '--p': `${TREND_T.pick}s` }) }}
              >
                <svg viewBox="0 0 192 94" aria-hidden="true">
                  <line x1="6" x2="186" y1="47" y2="47" className="tr-trend-zero" />
                  <path d={t.d} pathLength={1} className={`tr-trend-line ${t.tone}`} style={vars({ '--d': `${TREND_T.at[i] + 0.3}s` })} />
                </svg>
                <b>{t.n}</b>
              </A>
            ))}
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                { at: TREND_T.c1, until: TREND_T.c2, text: TREND_CAPS[0] },
                { at: TREND_T.c2, until: 9999, text: TREND_CAPS[1] },
              ]}
            />
          </>
        );
      },
    },
    shotPanelsScene({
      id: 'solution',
      label: 'The solution',
      eyebrow: 'Chapter 3 · The solution',
      panels: [
        {
          title: 'Build on the left. Analyse on the right.',
          src: SHOT.final,
          iw: 3726,
          crop: [317, 261, 2198, 1975],
          spots: [
            { box: [335, 391, 578, 410], text: 'The legs stay compact once the strategy is set.' },
            { box: [950, 298, 1554, 317], text: 'Ready-made strategies sit on top: bearish, neutral, bullish.' },
            { box: [950, 652, 1554, 950], text: 'The graph and its sliders, together. No more scrolling.' },
            { box: [335, 1043, 578, 708], text: 'Max profit and max loss, read at a glance before you trade.' },
          ],
        },
        {
          title: 'One click to add a leg.',
          src: SHOT.drawer,
          iw: 2579,
          crop: [232, 193, 2192, 1380],
          spots: [
            { box: [658, 890, 1271, 683], text: 'A drawer slides up in context, with every strike at a glance.' },
            { box: [701, 1124, 1135, 62], text: 'One click on B or S adds a leg.' },
            { box: [1418, 1266, 224, 57], text: 'Lots adjust right there.' },
            { box: [1705, 928, 186, 77], text: 'Done, and you’re back with your graph.' },
          ],
        },
      ],
    }),
    {
      id: 'impact',
      label: 'Impact',
      dur: 9,
      say: 'Six months after launch, paid users had grown 350 percent, alongside a few smaller feature revamps.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Six months after launch
          </A>
          <b className="tr-count tr-grad tr-big" style={vars({ '--to': 350, '--d': '0.8s' })} />
          <A d={2.6} as="h2" className="tr-h tr-hs">
            growth in paid users.
          </A>
          <A d={4.4} className="tr-p tr-small">
            Alongside a few smaller feature revamps.
          </A>
        </>
      ),
    },
    {
      id: 'lesson',
      label: 'The lesson',
      dur: 9.5,
      say: 'What I took away: never break habituated behaviour. Users happily adopt an unusual experience, if it does the job.',
      render: () => (
        <>
          <A d={0.3} k="blur" as="blockquote" className="tr-voice">
            “Never break habituated behaviour. Users happily adopt an unusual experience, if it does the job.”
          </A>
          <A d={2.4} className="tr-by">
            <b>What I took away</b>
          </A>
        </>
      ),
    },
    {
      id: 'end',
      label: 'The end',
      dur: 5,
      say: 'Redesigning the heart of options trading. Founding designer, Sensibull, 2020.',
      render: ({ replay, close }) => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Founding Designer · Sensibull · 2020
          </A>
          <A d={0.6} k="blur" as="h2" className="tr-h tr-xl">
            Redesigning the heart of <span className="tr-grad">options trading.</span>
          </A>
          <A d={1.8} className="tr-end-cta">
            <button type="button" className="tr-btn pri" onClick={close}>
              Read the full story <span aria-hidden="true">↓</span>
            </button>
            <button type="button" className="tr-btn" onClick={replay}>
              <span aria-hidden="true">↺</span> Watch again
            </button>
          </A>
        </>
      ),
    },
  ],
};
