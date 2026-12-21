// Aspora's problem, told once: one sentence over 100 buyers, then the business side and the user side of it.
//   | The problem | In one line | Chart | Note |
//   "Everyone"          "54 of 100"               dots, that many filled
//   "Business problem"  "May 39, Jun 31, Jul 27"  a line, one point per month
//   "User problem"      "Money home 6, Gold 1"    six months in a row, that many filled
// The goals, from  | Goal | Now | Target |  each on a 0 to 100 line.
// And the opportunity, from  | Funnel test | Intent |  as two bars.
export const isProblemTable = (head: string[] = []) => head[0] === 'The problem';
export const isGoalsTable = (head: string[] = []) => head[0] === 'Goal' && head[1] === 'Now';
export const isIntentTable = (head: string[] = []) => head[0] === 'Funnel test';

type Pair = { name: string; v: number };
const pairs = (s: string): Pair[] =>
  s.split(',').map((p) => p.trim().match(/^(.+?)\s+([\d.]+)$/)).flatMap((m) => (m ? [{ name: m[1], v: Number(m[2]) }] : []));

// Every point carries its value, so the line can fill the height without an axis.
function Line({ data }: { data: Pair[] }) {
  const vs = data.map((d) => d.v);
  const lo = Math.min(...vs);
  const span = Math.max(...vs) - lo || 1;
  const pts = data.map((d, i) => ({ ...d, x: 22 + (i * 256) / (data.length - 1), y: 74 - ((d.v - lo) / span) * 46 }));
  return (
    <svg className="gs-line" viewBox="0 0 300 108" role="img" aria-label={data.map((d) => `${d.name} ${d.v}%`).join(', ')}>
      <path d={`M${pts.map((p) => `${p.x} ${p.y}`).join('L')}`} />
      {pts.map((p) => (
        <g key={p.name}>
          <circle cx={p.x} cy={p.y} r="5" />
          <text className="v" x={p.x} y={p.y - 14}>{p.v}%</text>
          <text x={p.x} y="104">{p.name}</text>
        </g>
      ))}
    </svg>
  );
}

function Bars({ data, on }: { data: Pair[]; on: number }) {
  return (
    <ul className="gs-bars">
      {data.map((d, i) => (
        <li key={d.name} className={i === on ? 'on' : undefined}>
          <span>{d.name}</span>
          <span className="gs-track"><i style={{ width: `${d.v}%` }} /></span>
          <span className="gs-v">{d.v}%</span>
        </li>
      ))}
    </ul>
  );
}

// The same six months, twice: what they already do every month, and what they did with gold.
function Months({ data }: { data: Pair[] }) {
  return (
    <ul className="pb-months">
      {data.map((d, i) => (
        <li key={d.name} className={i ? 'gold' : undefined}>
          <span>{d.name}</span>
          <span className="pb-row" role="img" aria-label={`${d.v} of 6 months`}>
            {Array.from({ length: 6 }, (_, m) => <i key={m} className={m < d.v ? 'on' : undefined} />)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ProblemBoard({ rows }: { rows: string[][] }) {
  const [[, line, dots], ...sides] = rows;
  const [on, all] = dots.split(' of ').map(Number);
  return (
    <div className="pb">
      <p className="pb-line">{line}</p>
      <div className="pb-dots" role="img" aria-label={`${on} of ${all} buyers bought once`}>
        {Array.from({ length: all }, (_, i) => <i key={i} className={i < on ? 'on' : undefined} />)}
      </div>
      <div className="pb-key" aria-hidden="true">
        <span style={{ width: `${on}%` }}>{on} bought once</span>
        <span>{all - on} bought again</span>
      </div>
      <div className="pb-sides">
        {sides.map(([side, what, data, note]) => {
          const p = pairs(data);
          return (
            <div key={side} className="pb-side">
              <span className="pb-tag">{side}</span>
              <strong>{what}</strong>
              <div className="pb-chart">{p.length > 2 ? <Line data={p} /> : <Months data={p} />}</div>
              <p>{note}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Goals({ rows }: { rows: string[][] }) {
  return (
    <ul className="pb-goals">
      {rows.map(([goal, now, target]) => {
        const [a, b] = [now, target].map((v) => parseFloat(v.replace(/[^\d.]/g, '')));
        return (
          <li key={goal}>
            <span className="pb-goal">{goal}</span>
            <span className="pb-scale" aria-hidden="true">
              <i style={{ left: `${Math.min(a, b)}%`, width: `${Math.abs(b - a)}%` }} />
              <b style={{ left: `${a}%` }} />
              <b className="to" style={{ left: `${b}%` }} />
            </span>
            <span className="pb-nums"><span>{now}</span> → <strong>{target}</strong></span>
          </li>
        );
      })}
    </ul>
  );
}

// The first row is the one to notice.
export function IntentBars({ rows }: { rows: string[][] }) {
  return (
    <div className="gs-intent">
      <Bars data={rows.map(([name, v]) => ({ name, v: parseFloat(v) }))} on={0} />
    </div>
  );
}
