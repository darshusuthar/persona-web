'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Face, I, Ic } from './art';

// The origin story's picture: the hiring manager's requirement flows into a handover, and that is
// where it breaks, because there is no database talent acquisition can search by those criteria.
// So they search by what they can, and it takes months. Drawn on a fixed stage (wide 1200x600,
// tall for phones 390x900) scaled to fit; the lines draw in once it comes into view.

const P = {
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  ship: 'M12 3c3 2 5 5.500 5 9.500L15 16H9l-2-3.500C7 8.500 9 5 12 3zM9 16l-2 4 3-1.500M15 16l2 4-3-1.500M12 10.500v.5',
  domain: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6',
  research: 'M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM15.500 15.500L20 20',
  years: 'M5 6h14v14H5zM5 10h14M9 4v4M15 4v4',
  company: 'M4 20V6h9v14M13 10h7v10M7 9.500h3M7 13h3M7 16.500h3M16 13.500h1.500M16 16.500h1.500',
  title: I.user,
  folio: 'M4 5h16v14H4zM4 15l5-4.500 4 3.500 3-2.500 4 3.500M15.500 9a1 1 0 1 0 .1 0',
  x: 'M7 7l10 10M17 7L7 17',
};
const ASKED: [string, string][] = [
  ['Systems thinking', P.grid],
  ['Shipped 0 to 1', P.ship],
  ['B2B domain depth', P.domain],
  ['Research-led decisions', P.research],
];
const CHECKED: [string, string][] = [
  ['Years of experience', P.years],
  ['Past companies', P.company],
  ['Job titles', P.title],
  ['How the portfolio looks', P.folio],
];

type XY = [number, number];
const WIDE = {
  w: 1200, h: 700,
  hm: [86, 300] as XY, ta: [1114, 300] as XY,
  asked: [[300, 150], [300, 250], [300, 350], [300, 450]] as XY[],
  checked: [[900, 150], [900, 250], [900, 350], [900, 450]] as XY[],
  orb: [600, 300] as XY, search: [600, 572] as XY,
  drop: 'M600 400V500',
  inLine: ([x, y]: XY) => `M${x + 112} ${y}C${x + 190} ${y} 470 300 548 300`,
  outLine: ([x, y]: XY) => `M652 300C730 300 ${x - 190} ${y} ${x - 112} ${y}`,
};
const TALL = {
  w: 390, h: 900,
  hm: [195, 44] as XY, ta: [195, 852] as XY,
  asked: [[102, 150], [289, 150], [102, 200], [289, 200]] as XY[],
  checked: [[102, 700], [289, 700], [102, 750], [289, 750]] as XY[],
  orb: [195, 330] as XY, search: [195, 500] as XY,
  drop: '',
  inLine: ([x, y]: XY) => `M${x} ${y + 18}C${x} ${y + 70} 195 240 195 290`,
  outLine: ([x, y]: XY) => `M195 590C195 630 ${x} ${y - 70} ${x} ${y - 18}`,
};

const at = ([x, y]: XY, k = 0): CSSProperties => ({ left: x, top: y, '--k': k } as CSSProperties);

export default function TeemShortlist() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ tall: false, scale: 1 });
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const tall = document.documentElement.clientWidth < 860;
      setSize({ tall, scale: Math.min(1, el.clientWidth / (tall ? TALL : WIDE).w) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  const { tall, scale } = size;
  const S = tall ? TALL : WIDE;
  return (
    <section className="tg" aria-labelledby="tg-h">
      <div className="tg-head">
        <span className="tf-reveal-k">The handover</span>
        <h2 className="tf-h2" id="tg-h">Where the brief got lost</h2>
        <p className="tf-cmp-sub">
          The hiring manager asked for depth. Talent acquisition could only search what a profile showed.
        </p>
      </div>

      <div className="tg-box" ref={box} style={{ height: S.h * scale }}>
        <div
          className={`tg-stage${tall ? ' tall' : ''}${on ? ' on' : ''}`}
          style={{ width: S.w, height: S.h, transform: `translateX(-50%) scale(${scale})` }}
        >
          <span className="tg-glow" style={at(S.orb)} aria-hidden="true" />
          <svg className="tg-lines" viewBox={`0 0 ${S.w} ${S.h}`} width={S.w} height={S.h} aria-hidden="true">
            {S.asked.map((p, i) => (
              <path key={`i${i}`} className="tg-in" d={S.inLine(p)} pathLength={1} style={{ '--k': i } as CSSProperties} />
            ))}
            {S.drop && <path className="tg-drop" d={S.drop} />}
            {S.checked.map((p, i) => (
              <path key={`o${i}`} className="tg-out" d={S.outLine(p)} style={{ '--k': i } as CSSProperties} />
            ))}
          </svg>

          {/* the hiring manager and what they asked for */}
          <div className="tg-who" style={at(S.hm)}>
            <span className="tg-face hm"><Face i={71} /></span>
            <b>Hiring manager</b>
            <em>Asks for</em>
          </div>
          {ASKED.map(([t, d], i) => (
            <div key={t} className="tg-card" style={at(S.asked[i], i)}>
              <span className="tg-ic"><Ic d={d} /></span>{t}
            </div>
          ))}

          {/* the handover */}
          <div className="tg-orb" style={at(S.orb)}>
            <span><Ic d={I.again} /></span>
            <b>Requirement handover</b>
          </div>
          <div className="tg-search" style={at(S.search)}>
            <div className="tg-query">
              <Ic d={P.research} />
              <span>Systems thinking, shipped 0 to 1, B2B…</span>
            </div>
            <div className="tg-none">
              <i><Ic d={P.x} /></i>
              <p><b>No database to search by these criteria</b>So the brief gets swapped for what can be searched.</p>
            </div>
          </div>

          {/* what talent acquisition could search */}
          {CHECKED.map(([t, d], i) => (
            <div key={t} className="tg-card ta" style={at(S.checked[i], i + 4)}>
              <span className="tg-ic"><Ic d={d} /></span>{t}
            </div>
          ))}
          <div className="tg-who" style={at(S.ta)}>
            <span className="tg-face ta"><Face i={64} /></span>
            <b>Talent acquisition</b>
            <em>Searches by</em>
          </div>
        </div>
      </div>

      <p className="tg-foot">
        So the search ran round after round: <b>2–3 months</b> to shortlist the right designer.
      </p>
    </section>
  );
}
