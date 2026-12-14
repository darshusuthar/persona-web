// The emotional journey as a line that rises when people feel good and drops when they
// don't, with a face at every stage. Drawn from a two-column markdown table
// (Stage | What the CSM felt); CaseStudyBlocks swaps the table for this.
// Wide screens run left to right. Phones run top to bottom, so nothing has to scroll sideways.

// How good or bad each feeling is, from 1 (best) to -1 (worst), and its face.
type Mood = { v: number; face: 'smile' | 'flat' | 'unsure' | 'frown' | 'worry' | 'grit' | 'gasp' | 'dizzy' };
const MOODS: Record<string, Mood> = {
  relief: { v: 0.85, face: 'smile' },
  neutral: { v: 0, face: 'flat' },
  uncertainty: { v: -0.34, face: 'unsure' },
  frustration: { v: -0.46, face: 'frown' },
  anxiety: { v: -0.56, face: 'worry' },
  stress: { v: -0.58, face: 'grit' },
  overload: { v: -0.76, face: 'gasp' },
  overwhelm: { v: -1, face: 'dizzy' },
};
const moodOf = (feeling: string) => MOODS[feeling.toLowerCase().trim()];
export const canPlot = (rows: string[][]) => rows.length > 2 && rows.every((r) => r.length === 2 && !!moodOf(r[1]));

const GOOD = '#2b8a57', FLAT = '#85858f', LOW = '#d9822b', BAD = '#cf4a35';
const colour = (v: number) => (v > 0.1 ? GOOD : v > -0.1 ? FLAT : v > -0.5 ? LOW : BAD);
const tint = (v: number) => (v > 0.1 ? '#e3f4ea' : v > -0.1 ? '#f1f1f4' : v > -0.5 ? '#fdf0df' : '#fce8e4');

function Face({ x, y, mood, i }: { x: number; y: number; mood: Mood; i: number }) {
  const eyes = (
    <g fill="currentColor" stroke="none">
      <circle cx="-7" cy="-4" r="2.1" />
      <circle cx="7" cy="-4" r="2.1" />
    </g>
  );
  const art = {
    smile: <><path d="M-10 -3q3 -4 6 0M4 -3q3 -4 6 0" /><path d="M-9 5q9 9 18 0" /></>,
    flat: <>{eyes}<path d="M-7 8h14" /></>,
    unsure: <>{eyes}<path d="M4 -11q4 -2 7 0" /><path d="M-7 9q4 -4 7 -1t7 -3" /></>,
    frown: <>{eyes}<path d="M-11 -11l7 3M11 -11l-7 3" /><path d="M-7 10q7 -7 14 0" /></>,
    worry: <>{eyes}<path d="M-11 -8l6 -3M11 -8l-6 -3" /><path d="M-6 10q6 -5 12 0" /><path d="M16 -13q4 6 0 8q-4 -2 0 -8z" fill="#7db7e8" stroke="none" /></>,
    grit: <>{eyes}<path d="M-11 -10l6 2M11 -10l-6 2" /><rect x="-8" y="4" width="16" height="7" rx="3" /><path d="M-3 4v7M3 4v7" /></>,
    gasp: <>{eyes}<path d="M-11 -9l6 -2M11 -9l-6 -2" /><ellipse cx="0" cy="8" rx="4" ry="4.8" /></>,
    dizzy: <><path d="M-11 -8l7 7M-4 -8l-7 7M4 -8l7 7M11 -8l-7 7" /><path d="M-8 11q2 -5 4 -2t4 0t4 0t4 2" /></>,
  }[mood.face];
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="ej-face" style={{ transitionDelay: `${0.25 + i * 0.16}s`, color: colour(mood.v) }}>
        <circle r="28" fill="#fbfbfc" />
        <circle r="23" fill={tint(mood.v)} stroke="currentColor" strokeWidth="1.6" />
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{art}</g>
      </g>
    </g>
  );
}

// split a stage name over at most two lines of similar length
function wrap(s: string, max = 13): string[] {
  const w = s.split(' ');
  if (s.length <= max || w.length < 2) return [s];
  let best = 1, gap = Infinity;
  for (let k = 1; k < w.length; k++) {
    const d = Math.abs(w.slice(0, k).join(' ').length - w.slice(k).join(' ').length);
    if (d < gap) { gap = d; best = k; }
  }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}

const stops = (
  <>
    <stop offset="0" stopColor={GOOD} />
    <stop offset=".42" stopColor={GOOD} />
    <stop offset=".5" stopColor={FLAT} />
    <stop offset=".66" stopColor={LOW} />
    <stop offset="1" stopColor={BAD} />
  </>
);

export default function EmotionJourney({ rows }: { rows: string[][] }) {
  const pts = rows.map(([stage, feeling]) => ({ stage, feeling, mood: moodOf(feeling) }));
  const n = pts.length;
  const label = `Emotional journey, stage by stage: ${pts.map((p) => `${p.stage}, ${p.feeling.toLowerCase()}`).join('; ')}.`;

  // left to right
  const W = 1044, X0 = 128, X1 = 994, MID = 168, AMP = 148, BASE = 392;
  const hx = (i: number) => X0 + (i * (X1 - X0)) / (n - 1);
  const hy = (v: number) => MID - v * AMP;
  const h = pts.map((p, i) => [hx(i), hy(p.mood.v)]);
  const hPath = h.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [a, b] = h[i - 1], m = (x - a) / 2;
    return `C${a + m} ${b} ${x - m} ${y} ${x} ${y}`;
  }).join('');

  // top to bottom: worse to the left, better to the right
  const VW = 327, ROW = 92, TOP = 74, VM = 225, VA = 62;
  const vy = (i: number) => TOP + i * ROW;
  const vh = pts.map((p, i) => [VM + p.mood.v * VA, vy(i)]);
  const vPath = vh.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [a, b] = vh[i - 1], m = (y - b) / 2;
    return `C${a} ${b + m} ${x} ${y - m} ${x} ${y}`;
  }).join('');
  const VH = vy(n - 1) + 62;

  return (
    <div className="ej csb-breakout" role="img" aria-label={label}>
      <svg className="ej-h" viewBox={`0 0 ${W} 432`} aria-hidden="true">
        <defs>
          <linearGradient id="ej-gh" gradientUnits="userSpaceOnUse" x1="0" y1={MID - AMP} x2="0" y2={MID + AMP}>{stops}</linearGradient>
        </defs>
        <text className="ej-ax" x="0" y={hy(0.85) + 5}>Good</text>
        <text className="ej-ax" x="0" y={MID + 5}>Neutral</text>
        <text className="ej-ax" x="0" y={hy(-1) + 5}>Bad</text>
        <path className="ej-zero" d={`M76 ${MID}H${W}`} />
        {h.map(([x, y], i) => <path className="ej-drop" key={i} d={`M${x} ${y + 62}V${BASE - 4}`} />)}
        <path className="ej-fill" d={`${hPath}L${X1} ${MID}L${X0} ${MID}Z`} fill="url(#ej-gh)" />
        <path className="ej-line" d={hPath} pathLength={1} stroke="url(#ej-gh)" />
        {pts.map((p, i) => (
          <g key={i}>
            <Face x={h[i][0]} y={h[i][1]} mood={p.mood} i={i} />
            <text className="ej-feel" x={h[i][0]} y={h[i][1] + 47} style={{ fill: colour(p.mood.v) }}>{p.feeling}</text>
            <text className="ej-stage" x={h[i][0]} y={BASE + 18}>
              {wrap(p.stage).map((l, k) => <tspan x={h[i][0]} dy={k ? 19 : 0} key={k}>{l}</tspan>)}
            </text>
          </g>
        ))}
      </svg>
      <svg className="ej-v" viewBox={`0 0 ${VW} ${VH}`} aria-hidden="true">
        <defs>
          <linearGradient id="ej-gv" gradientUnits="userSpaceOnUse" x1={VM + VA} y1="0" x2={VM - VA} y2="0">{stops}</linearGradient>
        </defs>
        <text className="ej-ax" x={VM - VA} y="16" textAnchor="middle">Bad</text>
        <text className="ej-ax" x={VM + VA} y="16" textAnchor="middle">Good</text>
        <path className="ej-zero" d={`M${VM} 28V${VH}`} />
        <path className="ej-line" d={vPath} pathLength={1} stroke="url(#ej-gv)" />
        {pts.map((p, i) => (
          <g key={i}>
            <Face x={vh[i][0]} y={vh[i][1]} mood={p.mood} i={i} />
            <text className="ej-stage ej-l" x="0" y={vh[i][1] - 4 - (wrap(p.stage).length - 1) * 9}>
              {wrap(p.stage).map((l, k) => <tspan x="0" dy={k ? 18 : 0} key={k}>{l}</tspan>)}
              <tspan className="ej-feel ej-l" x="0" dy="19" style={{ fill: colour(p.mood.v) }}>{p.feeling}</tspan>
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
