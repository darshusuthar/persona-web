import { img } from '@/lib/media';
import { A, vars, type Trailer } from './types';
import { Caps, Spotlight, findingsScene, rt, timeline, type Finding, type SpotDef } from './draw';

// The ImpactCraft trailer: the whole case study, start to finish. One idea at a
// time, drawn with lines and motion, and every beat held for as long as it takes to
// read (see `rt` in draw.tsx). It opens with how the product works and exactly where
// it broke. Every fact comes from the case study (Supabase blocks and
// lib/caseOverview.tsx) or its screenshots; keep them in step if either changes.

const SHOT = {
  old: img('case-studies/ic-old.png'),
  d1: img('case-studies/ic-iteration-1.png'), // 1300 wide
  d2: img('case-studies/ic-iterations-1.png'), // 1300 wide
  d3: img('case-studies/ic-iteration-3.png'), // 1440 wide
  final: img('case-studies/ic-final.png'), // 1440 wide
};

const C = (tall: boolean) => ({ W: tall ? 720 : 1280, H: tall ? 1280 : 720 });
type Box = [number, number, number, number];

/* ---------- 2 · how ImpactCraft works ---------- */

const SOURCES = ['Emails', 'Slack', 'Support tickets', 'Product usage', 'Accounting', 'Finance', 'CRM'];
const SIGNALS = [
  { t: 'At risk', tone: 'risk', ex: 'Payment success fell 4%' },
  { t: 'Pattern', tone: 'pat', ex: 'Monday settlement delays' },
  { t: 'Renewal', tone: 'ren', ex: 'Contract due in 30 days' },
  { t: 'Expansion', tone: 'exp', ex: 'Usage spiking in one team' },
];
const FLOW_STEPS = [
  'It reads every place a customer leaves a trace.',
  'Its AI turns all that activity into signals, for every account.',
  'Each signal is typed: a risk, a pattern, a renewal or a chance to grow.',
];
const FLOW = (() => {
  const tl = timeline(0.8);
  const s1 = tl.read(FLOW_STEPS[0], 0.6);
  const s2 = tl.read(FLOW_STEPS[1], 0.4);
  const s3 = tl.read(FLOW_STEPS[2], 0.8);
  return { s1, s2, s3, end: tl.t };
})();

function flowGeo(tall: boolean) {
  if (!tall) {
    const core = { x: 640, y: 396 };
    const src = SOURCES.map((_, i) => ({ x: 200, y: 210 + i * 62 }));
    const sig = SIGNALS.map((_, j) => ({ x: 1060, y: 246 + j * 100 }));
    return {
      core,
      src,
      sig,
      inPath: (p: { x: number; y: number }) => `M${p.x + 96} ${p.y} C${p.x + 220} ${p.y} ${core.x - 240} ${core.y} ${core.x - 122} ${core.y}`,
      outPath: (q: { x: number; y: number }) => `M${core.x + 122} ${core.y} C${core.x + 240} ${core.y} ${q.x - 240} ${q.y} ${q.x - 122} ${q.y}`,
    };
  }
  const core = { x: 360, y: 610 };
  // short names on the top row, the three long ones below (same order as SOURCES)
  const src = [
    { x: 105, y: 290 }, // Emails
    { x: 275, y: 290 }, // Slack
    { x: 130, y: 372 }, // Support tickets
    { x: 360, y: 372 }, // Product usage
    { x: 590, y: 372 }, // Accounting
    { x: 445, y: 290 }, // Finance
    { x: 615, y: 290 }, // CRM
  ];
  const sig = SIGNALS.map((_, j) => ({ x: j % 2 ? 530 : 190, y: j < 2 ? 830 : 950 }));
  return {
    core,
    src,
    sig,
    inPath: (p: { x: number; y: number }) => `M${p.x} ${p.y + 22} C${p.x} ${p.y + 140} ${core.x} ${core.y - 190} ${core.x} ${core.y - 66}`,
    outPath: (q: { x: number; y: number }) => `M${core.x} ${core.y + 66} C${core.x} ${core.y + 170} ${q.x} ${q.y - 150} ${q.x} ${q.y - 44}`,
  };
}

/* ---------- 3 · where it broke ---------- */

const WHERE_TITLE = 'Every signal lands on one page.';
const WHERE_CAPS = ['Priorities: the first screen every CSM opens each morning.', 'And this is exactly where it broke.'];
const WHERE = (() => {
  const fly = 1.4; // signals start flying in
  const tl = timeline(Math.max(fly + 4 * 0.45 + 1.4, 0.2 + rt(WHERE_TITLE)));
  const c1 = tl.read(WHERE_CAPS[0], 0.3);
  const c2 = tl.read(WHERE_CAPS[1], 1);
  return { fly, c1, c2, end: tl.t };
})();

function whereGeo(tall: boolean) {
  if (!tall) {
    const scr = { x: 360, y: 200, w: 560, h: 330 };
    return { scr, pills: SIGNALS.map((_, j) => ({ x: 150, y: 230 + j * 90 })), cap: { x: 190, y: 612, w: 900 } };
  }
  const scr = { x: 50, y: 450, w: 620, h: 360 };
  return {
    scr,
    pills: SIGNALS.map((_, j) => ({ x: j % 2 ? 530 : 190, y: j < 2 ? 300 : 370 })),
    cap: { x: 40, y: 930, w: 640 },
  };
}

/* ---------- 4 · one screen, four roles ---------- */

const ROLES = [
  ['Executive', 'the high-level read'],
  ['Manager', 'risks and updates'],
  ['Senior CSM', 'the next action'],
  ['CSM', 'the next action'],
];
const ROLES_CAP = 'No segments. No ranking. No obvious place to start.';
const ROLE_T = (() => {
  const tl = timeline(2);
  const at = ROLES.map(([r, n]) => tl.read(`${r} wants ${n}`, -0.2));
  const warn = tl.step(0.8);
  const cap = tl.read(ROLES_CAP, 0.9);
  return { at, warn, cap, end: tl.t };
})();

function rolesGeo(tall: boolean) {
  if (!tall) {
    const scr = { x: 370, y: 230, w: 540, h: 320 };
    const pos = [
      { x: 170, y: 300, side: 'l' },
      { x: 170, y: 480, side: 'l' },
      { x: 1110, y: 300, side: 'r' },
      { x: 1110, y: 480, side: 'r' },
    ];
    return {
      scr,
      pos,
      cap: { x: 190, y: 640, w: 900 },
      path: (r: { x: number; y: number; side: string }) => {
        const ey = r.y < 400 ? scr.y + 110 : scr.y + 210;
        return r.side === 'l'
          ? `M${r.x + 118} ${r.y} C${r.x + 170} ${r.y} ${scr.x - 50} ${ey} ${scr.x} ${ey}`
          : `M${r.x - 118} ${r.y} C${r.x - 170} ${r.y} ${scr.x + scr.w + 50} ${ey} ${scr.x + scr.w} ${ey}`;
      },
    };
  }
  const scr = { x: 50, y: 470, w: 620, h: 360 };
  const pos = [
    { x: 190, y: 330, side: 't' },
    { x: 530, y: 330, side: 't' },
    { x: 190, y: 970, side: 'b' },
    { x: 530, y: 970, side: 'b' },
  ];
  return {
    scr,
    pos,
    cap: { x: 40, y: 1140, w: 640 },
    path: (r: { x: number; y: number; side: string }) => {
      const ex = r.x < 360 ? scr.x + 200 : scr.x + scr.w - 200;
      return r.side === 't'
        ? `M${r.x} ${r.y + 52} C${r.x} ${r.y + 100} ${ex} ${scr.y - 50} ${ex} ${scr.y}`
        : `M${r.x} ${r.y - 52} C${r.x} ${r.y - 100} ${ex} ${scr.y + scr.h + 50} ${ex} ${scr.y + scr.h}`;
    },
  };
}

/* ---------- 5 · a CSM's whole day ---------- */

const STAGES = ['Handover', 'Requirements', 'Documentation', 'Sign-off', 'Custom builds', 'Collaboration', 'Go-live', 'Hypercare'];
const WALK_FROM = 1.8;
const WALK_FOR = 9.6; // about 1.4s a stage, long enough to read each one

function walkGeo(tall: boolean) {
  return STAGES.map((_, i) =>
    tall ? { x: i % 2 ? 470 : 250, y: 430 + i * 110 } : { x: 130 + i * 146, y: i % 2 ? 470 : 390 }
  );
}

/* ---------- 6 · how each stage felt ---------- */

const FEELINGS: [string, string, number][] = [
  ['Handover', 'Neutral', 0],
  ['Requirements', 'Frustration', -1.2],
  ['Documentation', 'Overload', -2],
  ['Sign-off', 'Stress', -2.6],
  ['Builds', 'Uncertainty', -2.1],
  ['Collaboration', 'Overload', -2.8],
  ['Go-live', 'Anxiety', -3.2],
  ['Hypercare', 'Relief', 1.2],
  ['All accounts', 'Overwhelm', -3.4],
];
const EX = (i: number) => 70 + i * 120;
const EY = (lvl: number) => 150 - lvl * 62;
const EMO_PATH = FEELINGS.map(([, , l], i) => `${i ? 'L' : 'M'}${EX(i)} ${EY(l)}`).join(' ');
const DRAW_FROM = 1.4;
const DRAW_FOR = 8;

/* ---------- 8 · five things we heard ---------- */

const HEARD = [
  ['Overwhelm', 'Too many accounts, across too many tools.'],
  ['Too late', 'Problems surfaced only once they hurt.'],
  ['Scattered', 'Nothing important lived in one place.'],
  ['Guesswork', 'The CSM had to interpret everything.'],
  ['Different needs', 'Leaders want the read. Doers want the next step.'],
];
const HEARD_T = (() => {
  const tl = timeline(1);
  const at = HEARD.map(([w, l]) => tl.read(`${w} ${l}`, 0.7));
  return { at, end: tl.t };
})();

/* ---------- 9 · three directions ---------- */

type Dir = { n: string; src: string; iw: number; crop: Box; spots: SpotDef[]; keep: boolean; why: string };
const DIRS: Dir[] = [
  {
    n: 'One calm stream',
    src: SHOT.d1,
    iw: 1300,
    crop: [360, 180, 580, 470],
    spots: [
      { box: [493, 195, 314, 28], text: 'Insights, sorted by date.' },
      { box: [390, 281, 520, 131], text: 'Each one a plain sentence: no type, no value, no action.' },
    ],
    keep: false,
    why: 'Everything looked equally important.',
  },
  {
    n: 'A monitor and activity',
    src: SHOT.d2,
    iw: 1300,
    crop: [140, 60, 1020, 500],
    spots: [
      { box: [153, 215, 315, 307], text: 'The account numbers, in one monitor.' },
      { box: [583, 228, 214, 24], text: 'Activity, typed as a risk or an opportunity.' },
    ],
    keep: true,
    why: 'The numbers up top, and typed cards.',
  },
  {
    n: 'Patterns and segments',
    src: SHOT.d3,
    iw: 1440,
    crop: [110, 80, 1220, 620],
    spots: [
      { box: [798, 240, 412, 28], text: 'Patterns, like high revenue at risk.' },
      { box: [300, 658, 380, 28], text: 'Customer segments: red, yellow, near renewal.' },
    ],
    keep: true,
    why: 'Segments and patterns, as filters.',
  },
];
const DIR_T = (() => {
  const tl = timeline(0.6);
  return DIRS.map((d) => {
    const start = tl.step(2); // the name, and the screen arriving
    const spots = d.spots.map((s) => tl.read(s.text, 0.3));
    const verdict = tl.read(`${d.keep ? 'Kept' : 'Dropped'} ${d.why}`, 0.9);
    const end = tl.step(0.2);
    return { start, spots, verdict, end };
  });
})();
const DIR_END = DIR_T[DIR_T.length - 1].end;

/* ---------- 9b · what testing changed ---------- */

const FINDINGS: Finding[] = [
  {
    heard: 'With no value, no action and no role, every insight looked equally important.',
    did: 'Every card now leads with its action and shows the value at stake.',
  },
  {
    heard: 'The monitor pulled the numbers together, but every type of signal still mixed into one stream.',
    did: 'Each signal is now typed: at risk, pattern, renewal or expansion.',
  },
  { heard: 'Scanning categories beat scanning rows.', did: 'Segments and patterns became filters every role can use.' },
  {
    heard: 'The integrations, tracking and BRD drafting the team relied on already worked well.',
    did: 'We left them alone, and moved reporting-style depth into its own tabs.',
  },
];

/* ---------- 10 · combining what worked ---------- */

const PIECES = [
  { from: 'From direction 2', what: 'The numbers, up top.' },
  { from: 'From direction 3', what: 'Segments and patterns, as filters.' },
  { from: 'From direction 1', what: 'Date order, and now by value too.' },
  { from: 'From direction 2, rebuilt', what: 'Typed cards that lead with the action.' },
];
const COMBINE_TITLE = 'Then we combined what worked.';
const PIECE_T = (() => {
  const tl = timeline(0.2 + rt(COMBINE_TITLE) - 0.4);
  const at = PIECES.map((p) => tl.read(p.what, 0.6));
  const badge = tl.read('The priority feed', 1.2);
  return { at, badge, end: tl.t };
})();

/* ---------- 11 · the priority feed ---------- */

const FEED_CROP: Box = [330, 300, 765, 340];
const FEED_SPOTS: SpotDef[] = [
  { box: [345, 313, 595, 33], text: 'Each role picks its own slice.' },
  { box: [932, 374, 146, 120], text: 'Sorted by time, or by value at stake.' },
  { box: [374, 452, 330, 43], text: 'Every card leads with the action.' },
  { box: [374, 567, 262, 33], text: 'Its type, value at stake and evidence.' },
  { box: [972, 568, 78, 30], text: 'One tap turns it into a task.' },
];
const FEED_T = (() => {
  const tl = timeline(2.2);
  const at = FEED_SPOTS.map((s) => tl.read(s.text, 0.4));
  const end = tl.t;
  const pan = tl.step(0.4);
  tl.step(4.4);
  return { at, end, pan, total: tl.t };
})();

export const IMPACTCRAFT: Trailer = {
  cta: 'Watch a story instead',
  preload: Object.values(SHOT),
  scenes: [
    {
      id: 'open',
      label: 'Cold open',
      dur: 6.5,
      say: 'Every morning, one screen decides where a customer success team starts.',
      render: () => (
        <>
          <A d={0.3} k="fade" className="tr-eyebrow">
            A case study by Darshan Suthar
          </A>
          <A d={1} k="blur" as="h2" className="tr-h tr-xl">
            Every morning, <span className="tr-grad">one screen.</span>
          </A>
          <A d={2.6} className="tr-p">
            It decides where a customer success team starts.
          </A>
        </>
      ),
    },
    {
      id: 'flow',
      label: 'How ImpactCraft works',
      dur: FLOW.end + 0.3,
      say: `How ImpactCraft works. ${FLOW_STEPS.join(' ')}`,
      render: ({ tall }) => {
        const g = flowGeo(tall);
        const { W, H } = C(tall);
        const { s1, s2, s3 } = FLOW;
        return (
          <>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                How ImpactCraft works
              </A>
            </div>
            <svg className="tr-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {g.src.map((p, i) => (
                <g key={i}>
                  <path d={g.inPath(p)} pathLength={1} className="tr-line" style={vars({ '--d': `${s1 + 0.3 + i * 0.35}s` })} />
                  <path d={g.inPath(p)} pathLength={1} className="tr-flow" style={vars({ '--d': `${s2 + 0.3 + i * 0.15}s` })} />
                </g>
              ))}
              {g.sig.map((q, j) => (
                <g key={j}>
                  <path d={g.outPath(q)} pathLength={1} className="tr-line" style={vars({ '--d': `${s3 + j * 0.55}s` })} />
                  <path d={g.outPath(q)} pathLength={1} className="tr-flow out" style={vars({ '--d': `${s3 + 0.8 + j * 0.55}s` })} />
                </g>
              ))}
            </svg>
            {SOURCES.map((s, i) => (
              <A key={s} d={s1 + i * 0.35} k="pop" className="tr-node tr-src-node" style={{ left: g.src[i].x, top: g.src[i].y }}>
                <i />
                {s}
              </A>
            ))}
            <A d={s2} k="pop" className="tr-node tr-core" style={{ left: g.core.x, top: g.core.y, ...vars({ '--r': `${s2 + 0.8}s` }) }}>
              <span className="tr-core-ring" />
              <b>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.5l2.2 7.3 7.3 2.2-7.3 2.2-2.2 7.3-2.2-7.3L2.5 12l7.3-2.2z" fill="currentColor" />
                </svg>
                ImpactCraft AI
              </b>
              <span>reads every source</span>
            </A>
            {SIGNALS.map((s, j) => (
              <A key={s.t} d={s3 + 0.3 + j * 0.55} k="pop" className="tr-node tr-sig-node" style={{ left: g.sig[j].x, top: g.sig[j].y }}>
                <span className={`tr-tag ${s.tone}`}>{s.t}</span>
                <span className="tr-sig-ex">{s.ex}</span>
              </A>
            ))}
            <Caps
              x={tall ? 40 : 90}
              y={tall ? 1150 : 648}
              w={tall ? 640 : 1100}
              align="center"
              items={[
                { at: s1, until: s2, text: FLOW_STEPS[0] },
                { at: s2, until: s3, text: FLOW_STEPS[1] },
                { at: s3, until: 9999, text: FLOW_STEPS[2] },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'where',
      label: 'Where it broke',
      dur: WHERE.end + 0.3,
      say: `${WHERE_TITLE} ${WHERE_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const g = whereGeo(tall);
        const cx = g.scr.x + g.scr.w / 2;
        const cy = g.scr.y + g.scr.h / 2;
        return (
          <>
            <div className="tr-head">
              <A d={0.2} as="h2" className="tr-h tr-hs">
                Every signal lands on <span className="tr-grad">one page.</span>
              </A>
            </div>
            <div
              className="tr-scr tr-scr-where"
              style={{ left: g.scr.x, top: g.scr.y, width: g.scr.w, height: g.scr.h, ...vars({ '--d': '0.9s', '--w': `${WHERE.c2}s` }) }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SHOT.old} alt="" className="still" />
            </div>
            {SIGNALS.map((s, j) => (
              <span
                key={s.t}
                className="tr-node tr-fly"
                style={{
                  left: g.pills[j].x,
                  top: g.pills[j].y,
                  ...vars({ '--d': `${WHERE.fly + j * 0.45}s`, '--dx': `${cx - g.pills[j].x}px`, '--dy': `${cy - g.pills[j].y}px` }),
                }}
              >
                <span className={`tr-tag big ${s.tone}`}>{s.t}</span>
              </span>
            ))}
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                { at: WHERE.c1, until: WHERE.c2, text: WHERE_CAPS[0] },
                { at: WHERE.c2, until: 9999, text: WHERE_CAPS[1], cls: 'warn' },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'roles',
      label: 'The problem',
      dur: ROLE_T.end + 0.3,
      say: `One screen served four roles. Executives wanted the high-level read, managers wanted risks and updates, and CSMs wanted their next action. Everyone got the same dump. ${ROLES_CAP}`,
      render: ({ tall }) => {
        const g = rolesGeo(tall);
        const { W, H } = C(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.2} as="h2" className="tr-h tr-hs">
                One screen. <span className="tr-grad">Four roles.</span>
              </A>
            </div>
            <A
              d={0.8}
              k="pop"
              className="tr-scr"
              style={{ left: g.scr.x, top: g.scr.y, width: g.scr.w, height: g.scr.h, ...vars({ '--w': `${ROLE_T.warn}s` }) }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SHOT.old} alt="" />
              <A d={ROLE_T.warn} k="pop" className="tr-stamp">
                Same dump for everyone
              </A>
            </A>
            <svg className="tr-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" style={vars({ '--w': `${ROLE_T.warn}s` })}>
              {g.pos.map((r, i) => (
                <path key={i} d={g.path(r)} pathLength={1} className="tr-line tr-line-warn" style={vars({ '--d': `${ROLE_T.at[i] + 0.3}s` })} />
              ))}
            </svg>
            {ROLES.map(([role, need], i) => (
              <A key={role} d={ROLE_T.at[i]} k="pop" className="tr-node tr-role-node" style={{ left: g.pos[i].x, top: g.pos[i].y }}>
                <b>{role}</b>
                <span>wants {need}</span>
              </A>
            ))}
            <Caps x={g.cap.x} y={g.cap.y} w={g.cap.w} align="center" items={[{ at: ROLE_T.cap, until: 9999, text: ROLES_CAP }]} />
          </>
        );
      },
    },
    {
      id: 'day',
      label: 'Research',
      dur: WALK_FROM + WALK_FOR + 1.6,
      say: 'We shadowed a customer success manager through their whole day: handover, requirements, documentation, sign-off, custom builds, collaboration, go-live and hypercare.',
      render: ({ tall }) => {
        const pts = walkGeo(tall);
        const { W, H } = C(tall);
        const n = pts.length - 1;
        const stops = pts.map((p, i) => `${((i / n) * 100).toFixed(2)}%{transform:translate(${p.x}px,${p.y}px)}`).join('');
        const name = tall ? 'trWalkT' : 'trWalkW';
        return (
          <>
            <style>{`@keyframes ${name}{${stops}}`}</style>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                Chapter 1 · Research
              </A>
              <A d={0.5} as="h2" className="tr-h tr-hs">
                We shadowed a CSM’s <span className="tr-grad">whole day.</span>
              </A>
            </div>
            <svg className="tr-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              <path
                d={pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')}
                pathLength={1}
                className="tr-line tr-road"
                style={vars({ '--d': `${WALK_FROM}s`, '--t': `${WALK_FOR}s` })}
              />
            </svg>
            {pts.map((p, i) => (
              <A
                key={i}
                d={WALK_FROM + (WALK_FOR * i) / n - 0.15}
                k="pop"
                className={`tr-stop${tall ? (i % 2 ? ' r' : ' l') : i % 2 ? ' down' : ' up'}`}
                style={{ left: p.x, top: p.y }}
              >
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{STAGES[i]}</span>
              </A>
            ))}
            <span className="tr-walker" style={{ animation: `${name} ${WALK_FOR}s ${WALK_FROM}s linear both` }} aria-hidden="true" />
          </>
        );
      },
    },
    {
      id: 'feelings',
      label: 'How it felt',
      dur: DRAW_FROM + DRAW_FOR + 2.8,
      say: 'We mapped how each stage felt: frustration, overload, stress, anxiety, a moment of relief, then straight back to overwhelm.',
      render: ({ tall }) => (
        <>
          <A d={0.2} as="h2" className="tr-h">
            And how each stage <span className="tr-grad">felt.</span>
          </A>
          {tall ? (
            <ol className="tr-feel">
              {FEELINGS.map(([stage, feel, lvl], i) => (
                <A key={i} as="li" d={DRAW_FROM + (DRAW_FOR * i) / (FEELINGS.length - 1)} k="left" className={lvl > 0 ? 'good' : lvl <= -3 ? 'bad' : ''}>
                  <span>{stage}</span>
                  <b>{feel}</b>
                </A>
              ))}
            </ol>
          ) : (
            <svg className="tr-emo" viewBox="0 0 1100 470" aria-hidden="true">
              <defs>
                <linearGradient id="trEmoG" x1="0" x2="1">
                  <stop offset="0" stopColor="#a79bf0" />
                  <stop offset=".6" stopColor="#d59bd0" />
                  <stop offset="1" stopColor="#eaa58c" />
                </linearGradient>
              </defs>
              <line x1="40" x2="1060" y1={EY(0)} y2={EY(0)} className="tr-emo-zero" />
              <path d={EMO_PATH} pathLength={1} className="tr-emo-line" style={vars({ '--d': `${DRAW_FROM}s`, '--t': `${DRAW_FOR}s` })} />
              {FEELINGS.map(([stage, feel, lvl], i) => {
                const d = DRAW_FROM + (DRAW_FOR * i) / (FEELINGS.length - 1);
                const x = EX(i);
                const y = EY(lvl);
                const up = lvl > 0 || i === 0;
                const last = i === FEELINGS.length - 1;
                return (
                  <g key={i} className={`tr-emo-pt tr-a tr-fade${lvl > 0 ? ' good' : lvl <= -3 ? ' bad' : ''}`} style={vars({ '--d': `${d}s` })}>
                    {last ? <circle cx={x} cy={y} r={8} className="tr-emo-ring" style={vars({ '--d': `${d + 0.4}s` })} /> : null}
                    <circle cx={x} cy={y} r={8} />
                    <text x={x} y={up ? y - 22 : y + 36} textAnchor="middle" className={`tr-emo-feel${last ? ' big' : ''}`}>
                      {feel}
                    </text>
                    <text x={x} y={455} textAnchor="middle" className="tr-emo-stage">
                      {stage}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </>
      ),
    },
    {
      id: 'quote',
      label: '“You figure it out”',
      dur: 6,
      say: 'You figure it out. That is what vague clients often left CSMs with.',
      render: () => (
        <>
          <h2 className="tr-quote">
            {['“You', 'figure', 'it', 'out.”'].map((w, i) => (
              <A key={w} as="span" d={0.4 + i * 0.35} k="blur">
                {w}
              </A>
            ))}
          </h2>
          <A d={2.6} className="tr-p tr-small">
            What vague clients often left CSMs with.
          </A>
        </>
      ),
    },
    {
      id: 'heard',
      label: 'What we heard',
      dur: HEARD_T.end + 0.3,
      say: 'Five things we heard: overwhelm, problems found too late, everything scattered, guesswork, and different needs for different roles.',
      render: () => (
        <>
          <div className="tr-head">
            <A d={0.2} k="fade" className="tr-eyebrow">
              Five things we heard
            </A>
          </div>
          {HEARD.map(([word, line], i) => {
            const d = HEARD_T.at[i];
            const lastOne = i === HEARD.length - 1;
            return (
              <div key={word} className="tr-cyc" style={vars({ '--d': `${d}s`, '--e': lastOne ? '9999s' : `${HEARD_T.at[i + 1] - 0.45}s` })}>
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
    {
      id: 'directions',
      label: 'Three directions',
      dur: DIR_END + 0.3,
      say: 'We explored three directions. One calm stream sorted by date was dropped, because everything looked equally important. A monitor with typed activity gave us the numbers up top and typed cards. Patterns and customer segments gave us filters.',
      render: ({ tall }) => (
        <>
          <div className="tr-head">
            <A d={0.1} k="fade" className="tr-eyebrow">
              Chapter 2 · Three directions we explored
            </A>
          </div>
          {DIRS.map((dir, i) => {
            const t = DIR_T[i];
            const lastOne = i === DIRS.length - 1;
            const fw = tall ? 640 : 600;
            const fh = (dir.crop[3] * fw) / dir.crop[2];
            const fx = tall ? 40 : 90;
            const fy = tall ? 360 : 384 - fh / 2;
            const cap = tall ? { x: 40, y: fy + fh + 110, w: 640 } : { x: 760, y: 410, w: 420 };
            return (
              <div key={dir.n} className="tr-panel" style={vars({ '--d': `${t.start}s`, '--e': lastOne ? '9999s' : `${t.end - 0.5}s` })}>
                <A d={t.start + 0.1} k={tall ? 'up' : 'left'} className="tr-dir-head">
                  <b>{dir.n}</b>
                </A>
                <Spotlight
                  id={`dir${i}${tall ? 't' : 'w'}`}
                  src={dir.src}
                  iw={dir.iw}
                  crop={dir.crop}
                  x={fx}
                  y={fy}
                  w={fw}
                  enter={t.start + 0.3}
                  spots={dir.spots}
                  times={t.spots}
                  end={t.verdict}
                  cap={cap}
                />
                <Caps
                  x={cap.x}
                  y={cap.y}
                  w={cap.w}
                  items={[
                    {
                      at: t.verdict,
                      until: lastOne ? 9999 : t.end + 1,
                      tag: dir.keep ? '✓ Kept' : '✕ Dropped',
                      text: dir.why,
                      cls: dir.keep ? 'keep' : 'drop',
                    },
                  ]}
                />
              </div>
            );
          })}
        </>
      ),
    },
    findingsScene(FINDINGS),
    {
      id: 'combine',
      label: 'Combining what worked',
      dur: PIECE_T.end + 0.3,
      say: 'Then we combined what worked: the numbers up top from direction two, segments and patterns as filters from direction three, date order and now value too from direction one, and typed cards that lead with the action. Together, the priority feed.',
      render: ({ tall }) => {
        const { W, H } = C(tall);
        const ox = tall ? 70 : 640;
        const oy = tall ? 250 : 130;
        // each piece fades in bright, steps back when the next one arrives, and comes
        // back to full with the badge (one keyframe set per piece)
        const span = PIECE_T.badge + 0.6;
        const pct = (t: number) => `${((t / span) * 100).toFixed(2)}%`;
        const pieceKf = PIECES.map((_, k) => {
          const a = PIECE_T.at[k];
          if (k === PIECES.length - 1) return `@keyframes trPiece${k}{0%,${pct(a)}{opacity:0}${pct(a + 0.6)},100%{opacity:1}}`;
          const n = PIECE_T.at[k + 1];
          return `@keyframes trPiece${k}{0%,${pct(a)}{opacity:0}${pct(a + 0.6)}{opacity:1}${pct(n)}{opacity:1}${pct(n + 0.5)},${pct(PIECE_T.badge)}{opacity:.35}100%{opacity:1}}`;
        }).join('');
        const pv = (k: number) => ({ animation: `trPiece${k} ${span}s linear both` });
        return (
          <>
            <style>{pieceKf}</style>
            <div className="tr-head">
              <A d={0.2} as="h2" className="tr-h tr-hs">
                Then we combined <span className="tr-grad">what worked.</span>
              </A>
            </div>
            <svg className="tr-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              <g transform={`translate(${ox} ${oy})`}>
                <rect x={0} y={0} width={580} height={480} rx={18} pathLength={1} className="tr-draw-box tr-wire-page" style={vars({ '--d': '0.9s' })} />
                {/* 1 · the numbers */}
                <g className="tr-piece-g" style={pv(0)}>
                  <rect x={20} y={22} width={540} height={58} rx={10} className="tr-wire-card" />
                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <g key={k}>
                      <rect x={38 + k * 88} y={36} width={44} height={7} rx={3} className="tr-wire-dim" />
                      <rect x={38 + k * 88} y={52} width={62} height={13} rx={4} className="tr-wire-fill" />
                    </g>
                  ))}
                </g>
                {/* 2 · segments and patterns */}
                <g className="tr-piece-g" style={pv(1)}>
                  {[
                    [20, 64],
                    [94, 116],
                    [220, 104],
                    [334, 92],
                    [436, 70],
                  ].map(([x, w], k) => (
                    <rect key={k} x={x} y={102} width={w} height={26} rx={13} className={k === 0 ? 'tr-wire-chip on' : 'tr-wire-chip'} />
                  ))}
                </g>
                {/* 3 · sort by time or value */}
                <g className="tr-piece-g" style={pv(2)}>
                  <rect x={446} y={146} width={114} height={26} rx={8} className="tr-wire-chip" />
                  <text x={503} y={164} textAnchor="middle" className="tr-wire-txt">
                    Time · Value
                  </text>
                </g>
                {/* 4 · typed, action-first cards */}
                <g className="tr-piece-g" style={pv(3)}>
                  {[0, 1, 2].map((c) => {
                    const y = 188 + c * 96;
                    return (
                      <g key={c}>
                        <rect x={20} y={y} width={540} height={84} rx={12} className="tr-wire-card" />
                        <rect x={38} y={y + 16} width={64} height={18} rx={9} className={`tr-wire-tag t${c}`} />
                        <rect x={38} y={y + 44} width={250} height={12} rx={4} className="tr-wire-fill" />
                        <rect x={38} y={y + 64} width={330} height={7} rx={3} className="tr-wire-dim" />
                        <rect x={470} y={y + 29} width={72} height={26} rx={9} className="tr-wire-btn" />
                      </g>
                    );
                  })}
                </g>
              </g>
            </svg>
            <Caps
              x={tall ? 60 : 90}
              y={tall ? 880 : 390}
              w={tall ? 600 : 470}
              items={PIECES.map((p, k) => ({
                at: PIECE_T.at[k],
                until: k < PIECES.length - 1 ? PIECE_T.at[k + 1] : PIECE_T.badge,
                tag: p.from,
                text: p.what,
              }))}
            />
            <A
              d={PIECE_T.badge}
              k="pop"
              className="tr-feed-badge"
              style={tall ? { left: 360, top: 880 } : { left: 330, top: 390 }}
            >
              = The priority feed
            </A>
          </>
        );
      },
    },
    {
      id: 'feed',
      label: 'The priority feed',
      dur: FEED_T.total + 0.3,
      say: `The priority feed. ${FEED_SPOTS.map((s) => s.text).join(' ')}`,
      render: ({ tall }) => (
        <>
          <div className="tr-head">
            <A d={0.1} k="fade" className="tr-eyebrow">
              Chapter 3 · The solution
            </A>
            <A d={0.4} as="h2" className="tr-h tr-hs">
              The <span className="tr-grad">priority feed.</span>
            </A>
          </div>
          <Spotlight
            id={`feed${tall ? 't' : 'w'}`}
            src={SHOT.final}
            iw={1440}
            crop={FEED_CROP}
            x={tall ? 40 : 70}
            y={tall ? 340 : 231}
            w={tall ? 640 : 760}
            enter={1}
            spots={FEED_SPOTS}
            times={FEED_T.at}
            end={FEED_T.end}
            cap={tall ? { x: 40, y: 760, w: 640 } : { x: 890, y: 400, w: 330 }}

            pan={{ at: FEED_T.pan, by: 820, dur: 4.2 }}
          />
        </>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      dur: 9.5,
      say: 'The North Star: critical signals acted on within 24 hours went from 18 percent on the old dashboard to 74 percent with the priority feed. Measured from real activity, not surveys.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            The North Star
          </A>
          <A d={0.5} as="h2" className="tr-h">
            Critical signals acted on within 24 hours
          </A>
          <div className="tr-bars">
            <A d={1.4} k="fade" className="tr-barrow">
              <span className="tr-barlab">Old dashboard</span>
              <div className="tr-bartrack">
                <span className="tr-barfill old" style={vars({ '--w': '18%', '--d': '1.7s' })} />
              </div>
              <b className="tr-count" style={vars({ '--to': 18, '--d': '1.7s' })} />
            </A>
            <A d={2.8} k="fade" className="tr-barrow">
              <span className="tr-barlab">Priority feed</span>
              <div className="tr-bartrack">
                <span className="tr-barfill new" style={vars({ '--w': '74%', '--d': '3.1s' })} />
              </div>
              <b className="tr-count tr-grad" style={vars({ '--to': 74, '--d': '3.1s' })} />
            </A>
          </div>
          <A d={6} className="tr-p tr-small">
            Measured from real activity in email, Slack and CRM, not surveys.
          </A>
        </>
      ),
    },
    {
      id: 'voice',
      label: 'The verdict',
      dur: 10,
      say: 'Girish Phansalkar, co-founder and CEO of ImpactCraft: we were already demoing the product, but this new version changed how those demos land. Customers get it faster, and our confidence and conversions are both higher.',
      render: () => (
        <>
          <A d={0.3} k="blur" as="blockquote" className="tr-voice">
            “We were already demoing the product, but this new version changed how those demos land. Customers get
            it faster, and our confidence and conversions are both higher.”
          </A>
          <A d={2.4} className="tr-by">
            <b>Girish Phansalkar</b>
            <span>Co-founder &amp; CEO, ImpactCraft</span>
          </A>
        </>
      ),
    },
    {
      id: 'end',
      label: 'The end',
      dur: 5,
      say: 'Turning AI signals into a daily priority feed. Lead designer, ImpactCraft, 2025.',
      render: ({ replay, close }) => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Lead Designer · ImpactCraft · 2025
          </A>
          <A d={0.6} k="blur" as="h2" className="tr-h tr-xl">
            Turning AI signals into a daily <span className="tr-grad">priority feed.</span>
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
