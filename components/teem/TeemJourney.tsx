'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Face, I, Ic, TOP } from './art';

// How phase one came together, told on scroll. The words sit in the middle; the story plays on
// the rings around them: a call becomes content, content becomes a profile, profiles fill the
// rings, a recruiter filters, pays and picks, and it ends on what phase one reached.
// The scene is drawn on a fixed stage (wide: 1280x800, tall for phones: 390x760) scaled to fit.
// Each node says where it is at each beat; CSS transitions do the moving.

const BEATS = [
  {
    k: 'The call',
    t: 'It starts with a conversation.',
    d: 'We assess each designer on a live online call, and record the whole session.',
    n: 'We ran the first ones by hand, to learn what was worth keeping.',
  },
  {
    k: 'The AI agents',
    t: 'Then the agents get to work.',
    d: 'One recording becomes a video, a written profile and an assessment report.',
    n: 'A repeatable scoring line reads the transcript and names strengths and gaps.',
  },
  {
    k: 'The CMS',
    t: 'It all comes together as a profile.',
    d: 'The pieces land in our CMS and go live as one finished profile.',
    n: 'Content updates without a code change.',
  },
  {
    k: 'The database',
    t: 'Profile by profile, a database grows.',
    d: 'Every designer is in the same format, so they’re easy to search and compare.',
    n: 'A Java backend and a React front end, built to scale.',
  },
  {
    k: 'The recruiter',
    t: 'Now a recruiter walks in.',
    d: 'They set the criteria for their opening, and the right designers stand out.',
    n: 'Hiring teams request access first. Consent stayed the top priority.',
  },
  {
    k: 'The paywall',
    t: 'Every profile is locked.',
    d: 'Tap on any designer and the paywall comes first.',
    n: 'This is where phase one earns.',
  },
  {
    k: 'The match',
    t: 'They pick who to talk to.',
    d: 'The full profile opens, and the first chat starts from trust, not from zero.',
    n: '',
  },
  { k: 'Phase one, done', t: '', d: '', n: '' },
];
const LAST = BEATS.length - 1;

type XY = [number, number];
const R = (n: number) => Math.round(n * 10) / 10;
const WIDE = { w: 1280, h: 800, cx: 640, cy: 400, rings: [245, 350, 500, 670] };
const TALL = { w: 390, h: 760, cx: 195, cy: 355, rings: [176, 245, 315, 395] };
const at = (tall: boolean, ring: number, deg: number): XY => {
  const s = tall ? TALL : WIDE;
  // phones have no room at the sides, so left becomes top and right becomes bottom
  const left = deg > 90 && deg < 270;
  const a = ((tall ? (left ? 270 + (deg - 180) * 0.6 : 90 - deg * 0.6) : deg) * Math.PI) / 180;
  return [R(s.cx + s.rings[ring] * Math.cos(a)), R(s.cy + s.rings[ring] * Math.sin(a))];
};

/* ---------- the crowd: [ring, angle] ---------- */
const CROWD: XY[] = [
  ...[-50, -17, 17, 50, 130, 163, 197, 230].map((a): XY => [1, a]),
  ...[-40, -20, 2, 21, 40, 140, 159, 180, 201, 220].map((a): XY => [2, a]),
  ...[-27, -9, 10, 27, 153, 171, 190, 207].map((a): XY => [3, a]),
];
const PICK = 10, FIRST = 5; // the designer who gets picked; the designer from the first call
const MATCH = [1, 4, 7, PICK, 16];
const TURN = [0, 0, 0, -6, 0, 4, 4, -5];
const TEAMS: XY[] = [[1, -34], [1, 34], [1, 146], [1, 214], [2, -30], [2, 150], [2, 211], [2, 31]];

type At = { p: XY; s?: number; o?: number; cls?: string };
type Node = { key: string; z?: number; delay?: number; el: ReactNode; f: (b: number, tall: boolean) => At | null };

const nodes: Node[] = [];
CROWD.forEach(([ring, a], i) => {
  nodes.push({
    key: `c${i}`,
    z: i === PICK || i === FIRST ? 4 : 2,
    delay: i === FIRST ? 0 : (i % 9) * 0.06,
    el: (
      <span className="tj-face">
        <Face i={i} />
        <i className="tj-badge lock"><Ic d={I.lock} /></i>
        <i className="tj-badge open"><Ic d={I.open} /></i>
      </span>
    ),
    f: (b, tall) => {
      const home = at(tall, ring, a + TURN[b]);
      if (i === FIRST && b < 3) {
        // the designer on the first call, who then becomes the first profile
        if (b === 0) return { p: tall ? [98, 118] : [290, 400], s: tall ? 1.5 : 2 };
        if (b === 1) return { p: tall ? [98, 118] : [160, 210], s: 1, o: 0 };
        return { p: tall ? [158, 94] : [205, 378], s: tall ? 1.05 : 1.15 };
      }
      if (b < 3) return null;
      if (tall && ring === 3) return null;
      // on phones the recruiter stands on the lower inner ring, so it clears for them
      if (tall && ring === 1 && i < 4 && (b === 4 || b === 5)) return { p: home, s: 0.8, o: 0 };
      const match = MATCH.includes(i);
      if (b === 4) return { p: home, s: match ? 1.25 : 0.9, o: match ? 1 : 0.22, cls: match ? 'hit' : '' };
      if (b === 5) return { p: home, s: match ? 1.25 : 0.9, o: match ? 1 : 0.22, cls: match ? 'hit locked' : '' };
      if (b === 6)
        return i === PICK
          ? { p: tall ? [292, 118] : [990, 400], s: tall ? 1.5 : 2, cls: 'hit opened' }
          : { p: home, s: 0.8, o: ring === 1 ? 0 : 0.12 };
      return { p: home, s: tall && b === LAST ? 0.85 : 1 };
    },
  });
});

// the other side of the call: us first, then the recruiter
nodes.push({
  key: 'us', z: 4, el: <span className="tj-face us"><Face i={28} /></span>,
  f: (b, tall) => (b === 0 ? { p: tall ? [292, 118] : [990, 400], s: tall ? 1.5 : 2 } : null),
});
nodes.push({
  key: 'rec', z: 6, el: <span className="tj-face team"><Face i={32} /></span>,
  f: (b, tall) => {
    if (b === 4 || b === 5) return { p: tall ? [195, 562] : [640, 676], s: tall ? 1.4 : 1.7 };
    if (b === 6) return { p: tall ? [98, 118] : [290, 400], s: tall ? 1.5 : 2 };
    if (b === 7 && !tall) return { p: [640, 700], s: 1.3 };
    return null;
  },
});
TEAMS.forEach(([ring, a], i) =>
  nodes.push({
    key: `t${i}`, z: 3, delay: 0.3 + i * 0.07,
    el: <span className="tj-face team"><Face i={36 + i} /></span>,
    f: (b, tall) => (b === 7 && !(tall && ring === 2) ? { p: at(tall, ring, a + TURN[7]), s: tall ? 0.85 : 0.95 } : null),
  })
);

const chip = (key: string, label: ReactNode, cls: string, f: Node['f'], delay = 0, z = 5): void => {
  nodes.push({ key, z, delay, el: <span className={`tj-chip ${cls}`}>{label}</span>, f });
};
// the session, along the line between the two of them
chip('s1', 'Introduction', '', (b, t) => (b === 0 ? { p: t ? [78, 574] : at(false, 1, 146) } : null), 0.35);
chip('s2', 'Case study', '', (b, t) => (b === 0 ? { p: t ? [195, 612] : at(false, 1, 112) } : null), 0.55);
chip('s3', 'Whiteboarding', '', (b, t) => (b === 0 ? { p: t ? [304, 574] : at(false, 1, 70) } : null), 0.75);
chip('tape', <><i className="tj-dot" />Recording</>, 'dark', (b, t) =>
  b === 0 ? { p: t ? [195, 70] : at(false, 1, 34) } : b === 1 ? { p: t ? [78, 78] : [175, 205] } : null, 0.2);
// what comes out: made by the agents, gathered by the CMS, and what the recruiter unlocks
const OUT: [string, string, string, XY[], XY[]][] = [
  ['o1', I.video, 'Video', [at(false, 1, -40), at(false, 2, -22), [1090, 262]], [[74, 574], [74, 640], [74, 574]]],
  ['o2', I.text, 'Text', [at(false, 1, 0), at(false, 2, 0), [1150, 400]], [[195, 612], [195, 668], [195, 612]]],
  ['o3', I.report, 'Assessment report', [at(false, 1, 40), at(false, 2, 22), [1090, 538]], [[294, 574], [294, 640], [294, 574]]],
];
OUT.forEach(([key, d, label, w, t], i) =>
  chip(key, <><Ic d={d} />{label}</>, 'violet', (b, tall) => {
    const k = b === 1 ? 0 : b === 2 ? 1 : b === 6 ? 2 : -1;
    return k < 0 ? null : { p: (tall ? t : w)[k] };
  }, 0.45 + i * 0.15)
);
nodes.push({
  key: 'agent', z: 5, delay: 0.1, el: <span className="tj-orb"><Ic d={I.spark} /></span>,
  f: (b, t) => (b === 1 ? { p: t ? [195, 122] : [290, 400], s: t ? 0.8 : 1 } : null),
});
nodes.push({
  key: 'cms', z: 5, delay: 0.15, el: <span className="tj-orb plain"><Ic d={I.cms} /></span>,
  f: (b, t) => (b === 2 ? { p: t ? [195, 560] : [990, 400], s: t ? 0.75 : 0.9 } : null),
});
nodes.push({
  key: 'card', z: 3, delay: 0.5,
  el: (
    <span className="tj-card">
      <i /><i /><i />
      <em><Ic d={I.check} />Published</em>
    </span>
  ),
  f: (b, t) => (b === 2 ? { p: t ? [195, 112] : [250, 400], s: t ? 0.82 : 1 } : null),
});
chip('f1', 'Role', 'amber', (b, t) => (b === 4 ? { p: t ? [98, 548] : [520, 722] } : null), 0.35, 7);
chip('f2', 'Skills', 'amber', (b, t) => (b === 4 ? { p: t ? [195, 618] : [640, 756] } : null), 0.5, 7);
chip('f3', 'Experience', 'amber', (b, t) => (b === 4 ? { p: t ? [300, 548] : [772, 722] } : null), 0.65, 7);
chip('pay', <><Ic d={I.lock} />Paywall</>, 'dark', (b, t) => (b === 5 ? { p: t ? [195, 615] : [890, 690] } : null), 0.35, 7);
chip('talk', <><Ic d={I.chat} />Let’s talk</>, 'green', (b, t) => (b === 6 ? { p: t ? [195, 78] : at(false, 1, 90) } : null), 0.6, 7);

/* ---------- lines ---------- */
const arc = (from: number, to: number, sweep: 0 | 1) => {
  const [a, b] = [at(false, 1, from), at(false, 1, to)];
  const span = sweep ? (to - from + 360) % 360 : (from - to + 360) % 360;
  return `M${a}A350 350 0 ${span > 180 ? 1 : 0} ${sweep} ${b}`;
};
const pickAt = (t: boolean) => at(t, CROWD[PICK][0], CROWD[PICK][1] + TURN[5]);
const LINES: { key: string; on: number; wide: string; tall: string; c?: string; d?: number }[] = [
  { key: 'l0', on: 0, wide: arc(180, 0, 0), tall: 'M98 118C130 60 260 60 292 118' },
  { key: 'l1', on: 1, wide: 'M175 205C175 320 200 400 290 400', tall: 'M78 78C120 78 160 90 195 122' },
  { key: 'l2', on: 1, wide: arc(180, 0, 1), tall: 'M195 122C90 170 14 220 14 355S30 540 74 574', c: 'v', d: 0.25 },
  { key: 'l3', on: 1, wide: arc(180, 40, 0), tall: 'M195 122C300 170 376 220 376 355S350 540 294 574M74 574C110 606 150 612 195 612', c: 'v', d: 0.25 },
  { key: 'l4', on: 2, wide: 'M1104 213C1104 320 1060 400 990 400', tall: 'M74 640C80 590 140 562 195 560', c: 'v' },
  { key: 'l5', on: 2, wide: 'M1140 400H990', tall: 'M195 668V560', c: 'v' },
  { key: 'l6', on: 2, wide: 'M1104 587C1104 480 1060 400 990 400', tall: 'M294 640C290 590 250 562 195 560', c: 'v' },
  { key: 'l7', on: 2, wide: arc(0, 180, 1), tall: 'M195 560C320 545 376 470 376 355S330 130 250 112', c: 'v', d: 0.3 },
  { key: 'l8', on: 5, wide: `M640 676C780 740 1040 700 ${pickAt(false)}`, tall: `M195 562L${pickAt(true)}`, c: 'dash' },
  { key: 'l9', on: 6, wide: arc(180, 0, 0), tall: 'M98 118C130 60 260 60 292 118', c: 'g' },
];

const CONFETTI = Array.from({ length: 34 }, (_, i) => {
  const a = i * 2.399, r = 0.42 + ((i * 37) % 60) / 100;
  return { x: R(Math.cos(a) * r * 100), y: R(Math.sin(a) * r * 100), c: TOP[i % 6], r: (i * 47) % 360 };
});

export default function TeemJourney() {
  const outer = useRef<HTMLDivElement>(null);
  const [b, setB] = useState(0);
  const [size, setSize] = useState({ tall: false, scale: 1 });

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const p = -el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight);
      setB(Math.max(0, Math.min(LAST, Math.floor(p * BEATS.length))));
    };
    const fit = () => {
      const w = document.documentElement.clientWidth, h = window.innerHeight;
      const tall = w < 860;
      const s = tall ? TALL : WIDE;
      setSize({ tall, scale: Math.min(w / s.w, h / s.h, 1.3) });
      read();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    fit();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', fit);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', fit);
    };
  }, []);

  const { tall, scale } = size;
  const S = tall ? TALL : WIDE;
  return (
    <section className="tj" aria-labelledby="tj-h">
      <div className="tf-cmp-head">
        <h2 className="tf-h2" id="tj-h">How phase one came together</h2>
        <p className="tf-cmp-sub">From a single call to a place recruiters pay to search.</p>
      </div>
      <div className="tj-track" ref={outer} style={{ height: `${BEATS.length * 68 + 100}vh` }}>
        <div className="tj-view">
          <div className={`tj-stage${tall ? ' tall' : ''}`} style={{ width: S.w, height: S.h, transform: `translate(-50%,-50%) scale(${scale})` }}>
            <svg className="tj-lines" viewBox={`0 0 ${S.w} ${S.h}`} width={S.w} height={S.h} aria-hidden="true">
              {S.rings.map((r) => <circle key={r} className="tj-ring" cx={S.cx} cy={S.cy} r={r} />)}
              {/* the inner ring closes as the story goes */}
              <circle className="tj-prog" cx={S.cx} cy={S.cy} r={S.rings[0]} pathLength={1} style={{ strokeDashoffset: 1 - (b + 1) / BEATS.length }} transform={`rotate(-90 ${S.cx} ${S.cy})`} />
              {LINES.map((l) => (
                <path key={l.key} className={`tj-line ${l.c ?? ''}${l.on === b ? ' on' : ''}`} d={tall ? l.tall : l.wide} pathLength={1} style={{ '--d': `${l.d ?? 0}s` } as CSSProperties} />
              ))}
            </svg>

            <div aria-hidden="true">
              {nodes.map((n) => {
                // a node that isn't in this beat waits, unseen, where it was or will be next
                let pos = n.f(b, tall);
                const seen = !!pos;
                for (let k = 1; !pos && k <= LAST; k++) pos = n.f(Math.max(0, b - k), tall) ?? n.f(Math.min(LAST, b + k), tall);
                if (!pos) return null;
                return (
                  <div
                    key={n.key}
                    className={`tj-n ${seen ? pos.cls ?? '' : 'off'}`}
                    style={{ transform: `translate(${pos.p[0]}px,${pos.p[1]}px)`, zIndex: n.z, '--s': seen ? pos.s ?? 1 : 0.4, '--o': seen ? pos.o ?? 1 : 0, '--d': `${seen ? n.delay ?? 0 : 0}s` } as CSSProperties}
                  >
                    {n.el}
                  </div>
                );
              })}
              <div className={`tj-confetti${b === LAST ? ' go' : ''}`} style={{ left: S.cx, top: S.cy }}>
                {CONFETTI.map((c, i) => (
                  <i key={i} style={{ background: c.c, '--x': `${c.x * (tall ? 1.9 : 6)}px`, '--y': `${c.y * (tall ? 3.4 : 3.9)}px`, '--r': `${c.r}deg`, '--d': `${(i % 7) * 0.03}s` } as CSSProperties} />
                ))}
              </div>
            </div>

            <ol className="tj-words" style={{ left: S.cx, top: S.cy }}>
              {BEATS.map((x, i) => (
                <li key={x.k} className={i === b ? 'on' : i < b ? 'past' : ''}>
                  <span className="tj-k">{x.k}</span>
                  {i === LAST ? (
                    <div className="tj-end">
                      <p><b>1,000+</b> designers onboarded</p>
                      <p><b>20+</b> hiring teams onboarded</p>
                    </div>
                  ) : (
                    <>
                      <h3>{x.t}</h3>
                      <p>{x.d}</p>
                      {x.n ? <small>{x.n}</small> : null}
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
