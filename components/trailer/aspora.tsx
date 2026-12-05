import type { CSSProperties } from 'react';
import { img } from '@/lib/media';
import { A, vars, type Trailer } from './types';
import { Caps, Spotlight, findingsScene, rt, timeline, type Finding, type SpotDef } from './draw';

// The Aspora Gold SIP trailer: the case study start to finish, told the same way as
// the ImpactCraft one (one idea at a time, every beat held for as long as it takes to
// read, see `rt` in draw.tsx). Every fact comes from the case study (Supabase blocks
// for slug "gold-sip" and lib/caseOverview.tsx) or its screenshots; keep them in step.
// Results aren't in yet, so the story ends on the PRD's targets, never on outcomes.

const S = (name: string) => img(`case-studies/aspora/${name}.webp`);
const SHOT = {
  oldBuy: S('ob_1'),
  oldReview: S('ob_3'),
  oldCert: S('ob_6'),
  d1: S('dA_2'),
  d2: S('dB_3'),
  d3: S('dC_4'),
  d4: S('dD_1'),
  d5: S('dE_2'),
  d6: S('dF_2'),
  buy: S('f_sip_weekly'),
  often: S('f_howoften_weekly'),
  tracker: S('states__tracker-gift-next'),
  home: S('vault__gold-home-no-sip-yet'),
  paying: S('fp_setting_up'),
  saving: S('afterpay__7-2a-weekly-saving-is-on-lands'),
  building: S('states__tracker-building'),
  exitOld: S('s_e7_exit'),
  exitNew: S('skipstop__idea-14b-on-autopilot-simplified-copy'),
};

const PHONE = 874 / 402; // every screen is a phone screen at this shape

// A phone screen on the canvas. `w` sets its size; `--w` (in style) dims it later.
function Phone({ src, w, cls = '', style }: { src: string; w: number; cls?: string; style?: CSSProperties }) {
  return (
    <div className={`tr-phone ${cls}`.trim()} style={{ width: w, height: w * PHONE, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
    </div>
  );
}

// One keyframe set per item: each fades in bright, steps back when the next arrives,
// and every one comes back to full at `all`.
function focusKf(name: string, at: number[], all: number) {
  const span = all + 0.6;
  const pct = (t: number) => `${((t / span) * 100).toFixed(2)}%`;
  const css = at
    .map((a, k) => {
      if (k === at.length - 1) return `@keyframes ${name}${k}{0%,${pct(a)}{opacity:0}${pct(a + 0.6)},100%{opacity:1}}`;
      const n = at[k + 1];
      return `@keyframes ${name}${k}{0%,${pct(a)}{opacity:0}${pct(a + 0.6)}{opacity:1}${pct(n)}{opacity:1}${pct(n + 0.5)},${pct(all)}{opacity:.35}100%{opacity:1}}`;
    })
    .join('');
  return { css, style: (k: number): CSSProperties => ({ animation: `${name}${k} ${span}s linear both` }) };
}

/* ---------- 2 · the users: money home every month, gold once ---------- */

const HABIT_TITLE = 'Money home, every month.';
const HABIT_CAPS = [
  'Indian expats in the UAE send money home on Aspora, every month.',
  'Gold sat right next to it: trusted, insured and easy to buy.',
  'But it was a one-off. More than half never bought again.',
];
const HABIT = (() => {
  const tl = timeline(0.2 + rt(HABIT_TITLE) - 0.6);
  const c1 = tl.read(HABIT_CAPS[0], 1);
  const c2 = tl.read(HABIT_CAPS[1], 0.4);
  const c3 = tl.read(HABIT_CAPS[2], 1.2);
  return { c1, c2, c3, end: tl.t };
})();
const MONTHS = 'JFMAMJJASOND'.split('');

function habitGeo(tall: boolean) {
  return tall
    ? { x: (i: number) => 85 + i * 50, money: 470, gold: 680, lab: (y: number) => ({ left: 70, top: y - 66 }), months: 740, cap: { x: 40, y: 960, w: 640 } }
    : { x: (i: number) => 430 + i * 62, money: 300, gold: 420, lab: (y: number) => ({ left: 90, top: y - 16, width: 280 }), months: 470, cap: { x: 90, y: 610, w: 1100 } };
}

/* ---------- 3 · the problem, in four numbers ---------- */

const STATS = [
  ['54%', 'of our UAE gold buyers bought exactly once.'],
  ['~30%', 'were still buying a month later, and it was falling.'],
  ['76%', 'of buy value was sold back in August, up from 15% in June.'],
  ['4.9%', 'of repeat buys came a month apart. Almost nobody had a monthly rhythm.'],
];
const STAT_T = (() => {
  const tl = timeline(1);
  const at = STATS.map(([w, l]) => tl.read(`${w} ${l}`, 0.9));
  return { at, end: tl.t };
})();

/* ---------- 4 · the old buy ---------- */

const OLD = [
  { n: 'Buy', src: SHOT.oldBuy },
  { n: 'Review & pay', src: SHOT.oldReview },
  { n: 'Certificate', src: SHOT.oldCert },
];
const OLD_CAPS = ['Simple and careful. Users loved the certificate at the end.', 'But nothing in it brought you back.'];
const OLD_T = (() => {
  const tl = timeline(1);
  const at = OLD.map(() => tl.step(0.5));
  tl.step(0.6);
  const c1 = tl.read(OLD_CAPS[0], 0.3);
  const c2 = tl.read(OLD_CAPS[1], 1.3);
  return { at, c1, c2, end: tl.t };
})();

/* ---------- 6 · research ---------- */

const APPS = [
  ['Jar', 'A tiny daily habit'],
  ['Gullak', 'What your gold becomes'],
  ['Paytm Gold', 'Start from ₹51, a plain ledger'],
  ['CRED · Jupiter', 'Rewards and premium polish'],
];
const RES_CAPS = [
  'For each app our users know, one question: what does it anchor people on?',
  'Our bar: ask less up front, show the outcome honestly, design life after setup.',
];
const RES_T = (() => {
  const tl = timeline(0.4 + rt('We benchmarked the apps our users know.') - 0.6);
  const c1 = tl.read(RES_CAPS[0], -0.6);
  const at = APPS.map(([n, a]) => tl.read(`${n} ${a}`, 0.2));
  const c2 = tl.read(RES_CAPS[1], 1);
  return { c1, at, c2, end: tl.t };
})();

function appGeo(tall: boolean) {
  return tall
    ? { w: 300, pos: APPS.map((_, i) => ({ left: i % 2 ? 380 : 40, top: i < 2 ? 420 : 650 })), cap: { x: 40, y: 1000, w: 640 } }
    : { w: 250, pos: APPS.map((_, i) => ({ left: 80 + i * 290, top: 270 })), cap: { x: 90, y: 600, w: 1100 } };
}

/* ---------- 7 · six directions ---------- */

type Tone = 'drop' | 'part' | 'keep';
const VERDICT: Record<Tone, string> = { drop: '✕ Dropped', part: '◐ Partly kept', keep: '✓ Became the spine' };
const DIRS: { n: string; src: string; tone: Tone; why: string }[] = [
  { n: 'SIP as its own product', src: SHOT.d1, tone: 'drop', why: 'Two doors to the same gold, and a “how many payments?” step users rejected.' },
  { n: 'Educate, reward, then commit', src: SHOT.d2, tone: 'part', why: 'Picking 1%, 3%, 6% or 12% back confused people. Rewards stopped being a choice.' },
  { n: 'Celebrate the plan', src: SHOT.d3, tone: 'drop', why: 'It thanked people before anything was charged. We rewrote it to say only what was true.' },
  { n: 'One question per screen', src: SHOT.d4, tone: 'part', why: 'The schedule sheet and the weekly tracker stayed. Three stacked controls were too much.' },
  { n: 'Processing everything', src: SHOT.d5, tone: 'part', why: 'A processing state on every buy over-promised. We kept it for the first payment only.' },
  { n: 'A buy page like a transfer', src: SHOT.d6, tone: 'keep', why: 'Modelled on the money transfer users already make. One page for one-time and SIP.' },
];
const DIR_T = (() => {
  const tl = timeline(0.6);
  return DIRS.map((d) => {
    const start = tl.step(1.6);
    const why = tl.read(d.why, 0.6);
    const end = tl.step(0.2);
    return { start, why, end };
  });
})();
const DIR_END = DIR_T[DIR_T.length - 1].end;

/* ---------- 7b · what testing changed (the purple research notes) ---------- */

const FINDINGS: Finding[] = [
  {
    heard: '“I have this goal, I have that goal, and because of that I want to start the SIP.”',
    did: 'We kept the future number, but as a plan people can read, not a promise.',
  },
  {
    heard: 'Education and nudges at every step didn’t make buying any better.',
    did: 'Most nudges came out of the buy journey. Only the ones for lapsed savers stayed.',
  },
  {
    heard: 'Two numbers on one screen confused people. They needed to know what leaves their bank, and when.',
    did: 'The instalment became the hero, and the projection moved into a tap-to-open breakdown.',
  },
  {
    heard: 'A heavy “are you sure?” sheet, just for tapping back, frustrated people.',
    did: 'Leaving the buy page now offers one light thing: a price alert, once per session.',
  },
];

// a phone on the left, its name and caption on the right (stacked on tall screens)
function panelGeo(tall: boolean) {
  return tall
    ? { phone: { x: 230, y: 420, w: 260 }, head: { left: 40, right: 40, top: 222 }, cap: { x: 40, y: 1110, w: 640 } }
    : { phone: { x: 190, y: 104, w: 256 }, head: { left: 530, right: 110, top: 190 }, cap: { x: 530, y: 430, w: 640 } };
}

/* ---------- 8 · the calls that shaped it ---------- */

const CALLS: { title: string; src: string; spots: SpotDef[] }[] = [
  {
    title: 'SIP is the default, not a second product.',
    src: SHOT.buy,
    spots: [
      { box: [40, 222, 724, 82], text: 'One buy page. SIP opens by default; one-time is a tap away.' },
      { box: [32, 1544, 740, 104], text: 'The button states the commitment: “Start Đ100 a week”.' },
    ],
  },
  {
    title: 'Weekly by default, though “SIP” means monthly.',
    src: SHOT.often,
    spots: [
      { box: [40, 650, 724, 82], text: '45% of repeat gaps were under a day. Only 4.9% were a month apart.' },
      { box: [40, 1294, 724, 240], text: 'So we designed to behaviour: first buy today, then every Monday.' },
    ],
  },
  {
    title: 'Rewards are applied, never chosen.',
    src: SHOT.tracker,
    spots: [
      { box: [344, 676, 116, 120], text: 'The reward is a date on the tracker, not a choice during setup.' },
      { box: [198, 830, 408, 82], text: 'Miss a week, and none of your progress is lost.' },
    ],
  },
];
const CALL_T = (() => {
  const tl = timeline(0.6);
  return CALLS.map((c) => {
    const start = tl.read(c.title, -0.4);
    const spots = c.spots.map((s) => tl.read(s.text, 0.4));
    const end = tl.step(0.4);
    return { start, spots, end };
  });
})();
const CALL_END = CALL_T[CALL_T.length - 1].end;

/* ---------- 9 · five moments ---------- */

const MOMENTS = [
  { n: 'Discover', src: SHOT.home, text: 'A Gold home that changes with you: no SIP yet, active or lapsed.' },
  { n: 'Set up', src: SHOT.buy, text: 'One page, one decision at a time, ending in “Start Đ100 a week”.' },
  { n: 'Pay', src: SHOT.paying, text: 'If the first payment is slow, it says exactly what it knows.' },
  { n: 'Celebrate', src: SHOT.saving, text: '“Your weekly saving is on”, with one clear next step.' },
  { n: 'Live with it', src: SHOT.building, text: 'A tracker worth opening in week nine.' },
];
const MOMENTS_END = 'Each moment had its own job, and its own idea of honest.';
const MOM_T = (() => {
  const tl = timeline(0.4 + rt('Five moments, each with one job.') - 0.4);
  const at = MOMENTS.map((m) => tl.read(m.text, 0.4));
  const all = tl.read(MOMENTS_END, 1);
  return { at, all, end: tl.t };
})();

function momGeo(tall: boolean) {
  if (!tall) return { w: 150, pos: MOMENTS.map((_, i) => ({ left: 125 + i * 220, top: 180 })), cap: { x: 90, y: 630, w: 1100 } };
  const row = [
    { left: 60, top: 320 },
    { left: 290, top: 320 },
    { left: 520, top: 320 },
    { left: 175, top: 700 },
    { left: 405, top: 700 },
  ];
  return { w: 140, pos: row, cap: { x: 40, y: 1130, w: 640 } };
}

/* ---------- 10 · stopping a SIP ---------- */

const EXIT_CAPS = [
  'Our first idea listed what you’d lose: “Your 12% reward: Lost.”',
  'Effective on paper. Corrosive to trust.',
  'The final nudge reminds you what the SIP does for you, with a guilt-free “Stop anyway”.',
];
const EXIT_T = (() => {
  const tl = timeline(0.4 + rt('The hardest screen: stopping a SIP.') - 0.6);
  const c1 = tl.read(EXIT_CAPS[0], 0.2);
  const c2 = tl.read(EXIT_CAPS[1], 0.6);
  const c3 = tl.read(EXIT_CAPS[2], 1.2);
  return { c1, c2, c3, end: tl.t };
})();

function exitGeo(tall: boolean) {
  return tall
    ? { w: 230, a: { left: 95, top: 330 }, b: { left: 395, top: 330 }, cap: { x: 40, y: 1050, w: 640 } }
    : { w: 215, a: { left: 150, top: 165 }, b: { left: 410, top: 165 }, cap: { x: 700, y: 400, w: 500 } };
}

/* ---------- 11 · targets ---------- */

const TARGETS = [
  ['SIP funnel conversion', '~3%', '7%'],
  ['M+3 SIP retention', '17%', '60%'],
  ['Sell-to-buy ratio', '76%', '< 40%'],
];

export const ASPORA_GOLD: Trailer = {
  cta: 'Watch a story instead',
  theme: 'gold',
  preload: Object.values(SHOT),
  scenes: [
    {
      id: 'open',
      label: 'Cold open',
      dur: 6.5,
      say: 'People bought gold on Aspora once. Then most of them never came back.',
      render: () => (
        <>
          <A d={0.3} k="fade" className="tr-eyebrow">
            A case study by Darshan Suthar
          </A>
          <A d={1} k="blur" as="h2" className="tr-h tr-xl">
            People bought gold <span className="tr-grad">once.</span>
          </A>
          <A d={2.6} className="tr-p">
            Then most of them never came back.
          </A>
        </>
      ),
    },
    {
      id: 'users',
      label: 'The users',
      dur: HABIT.end + 0.3,
      say: `${HABIT_TITLE} ${HABIT_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const g = habitGeo(tall);
        const fillFrom = HABIT.c1 + 0.5;
        return (
          <>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                The users
              </A>
              <A d={0.4} as="h2" className="tr-h tr-hs">
                Money home, <span className="tr-grad">every month.</span>
              </A>
            </div>
            <A d={HABIT.c1} k="fade" className="tr-layer">
              <span className={`tr-row-lab${tall ? '' : ' r'}`} style={g.lab(g.money)}>
                Money sent home
              </span>
              {MONTHS.map((_, i) => (
                <span key={i} className="tr-mo m" style={{ left: g.x(i), top: g.money, ...vars({ '--d': `${fillFrom + i * 0.22}s` }) }} />
              ))}
            </A>
            <A d={HABIT.c2} k="fade" className="tr-layer">
              <span className={`tr-row-lab${tall ? '' : ' r'}`} style={g.lab(g.gold)}>
                Gold bought
              </span>
              {MONTHS.map((_, i) => (
                <span
                  key={i}
                  className={`tr-mo ${i ? 'x' : 'g'}`}
                  style={{ left: g.x(i), top: g.gold, ...vars(i ? { '--w': `${HABIT.c3 + 0.4 + i * 0.06}s` } : { '--d': `${HABIT.c2 + 0.6}s` }) }}
                />
              ))}
              {MONTHS.map((m, i) => (
                <span key={`l${i}`} className="tr-mo-l" style={{ left: g.x(i), top: g.months }}>
                  {m}
                </span>
              ))}
            </A>
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                { at: HABIT.c1, until: HABIT.c2, text: HABIT_CAPS[0] },
                { at: HABIT.c2, until: HABIT.c3, text: HABIT_CAPS[1] },
                { at: HABIT.c3, until: 9999, text: HABIT_CAPS[2], cls: 'warn' },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'problem',
      label: 'The problem',
      dur: STAT_T.end + 0.3,
      say: `The problem. ${STATS.map(([w, l]) => `${w} ${l}`).join(' ')}`,
      render: () => (
        <>
          <div className="tr-head">
            <A d={0.2} k="fade" className="tr-eyebrow">
              Chapter 1 · The problem
            </A>
          </div>
          {STATS.map(([word, line], i) => {
            const lastOne = i === STATS.length - 1;
            return (
              <div key={word} className="tr-cyc" style={vars({ '--d': `${STAT_T.at[i]}s`, '--e': lastOne ? '9999s' : `${STAT_T.at[i + 1] - 0.45}s` })}>
                <b className="tr-cyc-word">{word}</b>
                <span className="tr-cyc-line">{line}</span>
              </div>
            );
          })}
          <div className="tr-dots">
            {STATS.map((_, i) => (
              <i key={i} style={vars({ '--d': `${STAT_T.at[i]}s` })} />
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'old',
      label: 'The old buy',
      dur: OLD_T.end + 0.3,
      say: `Before: a careful three-step buy. Order, review and pay, then a certificate. ${OLD_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const w = tall ? 200 : 184;
        const xs = tall ? [20, 260, 500] : [314, 548, 782];
        return (
          <>
            <div className="tr-head">
              <A d={0.2} as="h2" className="tr-h tr-hs">
                Before: a careful <span className="tr-grad">three-step buy.</span>
              </A>
            </div>
            {OLD.map((o, i) => (
              <A key={o.n} d={OLD_T.at[i]} k="up" className="tr-moment" style={{ left: xs[i], top: tall ? 330 : 150, width: w }}>
                <Phone src={o.src} w={w} style={vars({ '--w': `${OLD_T.c2 + 0.2}s` })} />
                <b>{o.n}</b>
              </A>
            ))}
            <Caps
              x={tall ? 40 : 90}
              y={tall ? 1010 : 650}
              w={tall ? 640 : 1100}
              align="center"
              items={[
                { at: OLD_T.c1, until: OLD_T.c2, text: OLD_CAPS[0] },
                { at: OLD_T.c2, until: 9999, text: OLD_CAPS[1], cls: 'warn' },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'bet',
      label: 'The bet',
      dur: 13,
      say: 'In funnel tests, a SIP drew twice the intent of plain gold: 44 percent against 22. So the bet: make a SIP, gold bought for you every week or month, the main way to buy.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            The opportunity
          </A>
          <A d={0.5} as="h2" className="tr-h">
            In tests, a SIP drew <span className="tr-grad">2× the intent.</span>
          </A>
          <div className="tr-bars">
            <A d={1.6} k="fade" className="tr-barrow">
              <span className="tr-barlab">Plain gold</span>
              <div className="tr-bartrack">
                <span className="tr-barfill old" style={vars({ '--w': '22%', '--d': '1.9s' })} />
              </div>
              <b className="tr-count" style={vars({ '--to': 22, '--d': '1.9s' })} />
            </A>
            <A d={3} k="fade" className="tr-barrow">
              <span className="tr-barlab">Gold SIP</span>
              <div className="tr-bartrack">
                <span className="tr-barfill new" style={vars({ '--w': '44%', '--d': '3.3s' })} />
              </div>
              <b className="tr-count tr-grad" style={vars({ '--to': 44, '--d': '3.3s' })} />
            </A>
          </div>
          <A d={6} className="tr-p tr-small">
            So the bet: make a SIP, gold bought for you every week or month, the main way to buy.
          </A>
        </>
      ),
    },
    {
      id: 'research',
      label: 'Research',
      dur: RES_T.end + 0.3,
      say: `We benchmarked the apps our users already know. ${RES_CAPS[0]} ${APPS.map(([n, a]) => `${n}: ${a}.`).join(' ')} ${RES_CAPS[1]}`,
      render: ({ tall }) => {
        const g = appGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                Chapter 2 · Research
              </A>
              <A d={0.4} as="h2" className="tr-h tr-hs">
                We benchmarked the apps <span className="tr-grad">our users know.</span>
              </A>
            </div>
            {APPS.map(([name, anchor], i) => (
              <A key={name} d={RES_T.at[i]} k="pop" className="tr-app" style={{ ...g.pos[i], width: g.w }}>
                <b>{name}</b>
                <i>Anchors on</i>
                <span>{anchor}</span>
              </A>
            ))}
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                { at: RES_T.c1, until: RES_T.c2, text: RES_CAPS[0] },
                { at: RES_T.c2, until: 9999, text: RES_CAPS[1] },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'directions',
      label: 'Six directions',
      dur: DIR_END + 0.3,
      say: `We explored six directions, tested with users as we went. ${DIRS.map((d) => `${d.n}: ${VERDICT[d.tone].slice(2)}. ${d.why}`).join(' ')}`,
      render: ({ tall }) => {
        const g = panelGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.1} k="fade" className="tr-eyebrow">
                Chapter 3 · Six directions, tested as we went
              </A>
            </div>
            {DIRS.map((dir, i) => {
              const t = DIR_T[i];
              const lastOne = i === DIRS.length - 1;
              return (
                <div key={dir.n} className="tr-panel" style={vars({ '--d': `${t.start}s`, '--e': lastOne ? '9999s' : `${t.end - 0.5}s` })}>
                  <A d={t.start + 0.2} k="pop" className="tr-moment" style={{ left: g.phone.x, top: g.phone.y, width: g.phone.w }}>
                    <Phone src={dir.src} w={g.phone.w} />
                  </A>
                  <A d={t.start + 0.1} k={tall ? 'up' : 'left'} className="tr-dir-head" style={g.head}>
                    <b>{dir.n}</b>
                  </A>
                  <Caps
                    x={g.cap.x}
                    y={g.cap.y}
                    w={g.cap.w}
                    items={[{ at: t.why, until: lastOne ? 9999 : t.end + 1, tag: VERDICT[dir.tone], text: dir.why, cls: dir.tone }]}
                  />
                </div>
              );
            })}
          </>
        );
      },
    },
    findingsScene(FINDINGS),
    {
      id: 'calls',
      label: 'The calls',
      dur: CALL_END + 0.3,
      say: `The calls that shaped it. ${CALLS.map((c) => `${c.title} ${c.spots.map((s) => s.text).join(' ')}`).join(' ')}`,
      render: ({ tall }) => {
        const g = panelGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.1} k="fade" className="tr-eyebrow">
                Chapter 4 · The calls that shaped it
              </A>
            </div>
            {CALLS.map((c, i) => {
              const t = CALL_T[i];
              const lastOne = i === CALLS.length - 1;
              return (
                <div key={c.title} className="tr-panel" style={vars({ '--d': `${t.start}s`, '--e': lastOne ? '9999s' : `${t.end - 0.5}s` })}>
                  <A d={t.start + 0.1} k={tall ? 'up' : 'left'} className="tr-dir-head" style={g.head}>
                    <b>{c.title}</b>
                  </A>
                  <Spotlight
                    id={`call${i}${tall ? 't' : 'w'}`}
                    src={c.src}
                    iw={804}
                    crop={[0, 0, 804, 1748]}
                    x={g.phone.x}
                    y={g.phone.y}
                    w={g.phone.w}
                    enter={t.start + 0.3}
                    spots={c.spots}
                    times={t.spots}
                    end={lastOne ? CALL_END + 0.3 : t.end}
                    cap={g.cap}
                    frame="tr-phone-frame"
                  />
                </div>
              );
            })}
          </>
        );
      },
    },
    {
      id: 'moments',
      label: 'Five moments',
      dur: MOM_T.end + 0.3,
      say: `The solution: five moments, each with one job. ${MOMENTS.map((m) => `${m.n}: ${m.text}`).join(' ')} ${MOMENTS_END}`,
      render: ({ tall }) => {
        const g = momGeo(tall);
        const kf = focusKf(`trMom${tall ? 'T' : 'W'}`, MOM_T.at, MOM_T.all);
        return (
          <>
            <style>{kf.css}</style>
            <div className="tr-head">
              <A d={0.1} k="fade" className="tr-eyebrow">
                Chapter 5 · The solution
              </A>
              <A d={0.4} as="h2" className="tr-h tr-hs">
                Five moments, each with <span className="tr-grad">one job.</span>
              </A>
            </div>
            {MOMENTS.map((m, i) => (
              <div key={m.n} className="tr-moment" style={{ ...g.pos[i], width: g.w, ...kf.style(i) }}>
                <Phone src={m.src} w={g.w} />
                <b>{m.n}</b>
              </div>
            ))}
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                ...MOMENTS.map((m, i) => ({ at: MOM_T.at[i], until: i < MOMENTS.length - 1 ? MOM_T.at[i + 1] : MOM_T.all, tag: m.n, text: m.text })),
                { at: MOM_T.all, until: 9999, text: MOMENTS_END },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'exit',
      label: 'Stopping a SIP',
      dur: EXIT_T.end + 0.3,
      say: `The hardest screen: stopping a SIP. ${EXIT_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const g = exitGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.2} as="h2" className="tr-h tr-hs">
                The hardest screen: <span className="tr-grad">stopping a SIP.</span>
              </A>
            </div>
            <A d={EXIT_T.c1 - 0.3} k="pop" className="tr-moment" style={{ ...g.a, width: g.w }}>
              <Phone src={SHOT.exitOld} w={g.w} style={vars({ '--w': `${EXIT_T.c2}s` })} />
              <b>Loss framing</b>
              <A d={EXIT_T.c2 + 0.2} k="pop" className="tr-stamp">
                Corrosive to trust
              </A>
            </A>
            <A d={EXIT_T.c3 - 0.3} k="pop" className="tr-moment" style={{ ...g.b, width: g.w }}>
              <Phone src={SHOT.exitNew} w={g.w} cls="tr-phone-hero" />
              <b>The final nudge</b>
            </A>
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align={tall ? 'center' : 'left'}
              items={[
                { at: EXIT_T.c1, until: EXIT_T.c2, text: EXIT_CAPS[0] },
                { at: EXIT_T.c2, until: EXIT_T.c3, text: EXIT_CAPS[1], cls: 'warn' },
                { at: EXIT_T.c3, until: 9999, text: EXIT_CAPS[2] },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'targets',
      label: 'How we’ll know',
      dur: 11.5,
      say: 'How we will know it worked. Targets from the PRD: SIP funnel conversion from about 3 percent to 7, three-month SIP retention from 17 to 60 percent, and the sell-to-buy ratio from 76 percent to under 40. The three-month results will be added once they are in.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            How we’ll know it worked
          </A>
          <A d={0.5} as="h2" className="tr-h tr-hs">
            Targets set in the <span className="tr-grad">PRD.</span>
          </A>
          <div className="tr-tg">
            {TARGETS.map(([label, from, to], i) => (
              <A key={label} d={1.6 + i * 1.3} k="up" className="tr-tg-row">
                <span className="tr-tg-lab">{label}</span>
                <span className="tr-tg-from">{from}</span>
                <span className="tr-tg-arr" aria-hidden="true">
                  →
                </span>
                <b className="tr-tg-to tr-grad">{to}</b>
              </A>
            ))}
          </div>
          <A d={6.4} className="tr-p tr-small">
            The three-month results will be added once they’re in.
          </A>
        </>
      ),
    },
    {
      id: 'lesson',
      label: 'The lesson',
      dur: 9.5,
      say: 'What I took away: recurring products are won after setup. The tracker, the ledger and the exit mattered as much as the buy page.',
      render: () => (
        <>
          <A d={0.3} k="blur" as="blockquote" className="tr-voice">
            “Recurring products are won after setup. The tracker, the ledger and the exit mattered as much as the buy page.”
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
      say: 'From one-time gold buys to a weekly habit. Lead designer, Aspora, 2026.',
      render: ({ replay, close }) => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Lead Designer · Aspora · 2026
          </A>
          <A d={0.6} k="blur" as="h2" className="tr-h tr-xl">
            From one-time gold buys to a <span className="tr-grad">weekly habit.</span>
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
