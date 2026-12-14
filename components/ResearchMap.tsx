import type { ReactNode } from 'react';

// Two visuals for a User research section, each drawn from a markdown table that
// CaseStudyBlocks swaps for it (a table it doesn't recognise stays a table):
//  - ResearchPeople: who was interviewed, as a small org tree next to what each level
//    looks after.  | <title> | How many | Looks after | Responsibility |
//    "How many" can be empty; "Looks after" names People and/or Accounts.
//  - ResearchSteps: the process, as steps in a row.  | Research step | What we did |

type Cell = string;
const PEOPLE = '#5746d8', ACCOUNT = '#b87514';

export const isPeopleTable = (head: Cell[] = [], rows: Cell[][]) =>
  head[1] === 'How many' && head[2] === 'Looks after' && rows.length === 3;
export const isStepsTable = (head: Cell[] = []) => head[0] === 'Research step';

const pop = (i: number) => ({ transitionDelay: `${0.15 + i * 0.07}s` });

function Person({ x, y, i, r = 23 }: { x: number; y: number; i: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="rm-pop" style={pop(i)}>
        <circle r={r} fill="#efedff" stroke={PEOPLE} strokeWidth="1.5" />
        <g fill={PEOPLE} transform={`scale(${r / 23})`}>
          <circle cy="-6" r="5.2" />
          <path d="M-10.5 11.5c0-6.4 4.6-9.6 10.5-9.6s10.5 3.2 10.5 9.6z" />
        </g>
      </g>
    </g>
  );
}

// three accounts in a row, as little office buildings
function Accounts({ x, y, i }: { x: number; y: number; i: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="rm-pop" style={pop(i)}>
        {[-27, 0, 27].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <rect x="-11" y="-11" width="22" height="22" rx="6" fill="#fdf3e0" stroke={ACCOUNT} strokeWidth="1.3" />
            <path d="M-4.5 6.5v-12h9v12M-1.6 -2.2h.1M1.6 -2.2h.1M-1.6 1.2h.1M1.6 1.2h.1" fill="none" stroke={ACCOUNT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
    </g>
  );
}

const link = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (y2 - y1) / 2;
  return `M${x1} ${y1}C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2}`;
};

export function ResearchPeople({ head, rows }: { head: Cell[]; rows: Cell[][] }) {
  // tree: one leader, two senior CSMs (with their own accounts), four CSMs with accounts
  const L = { x: 262, y: 66 };
  const S = [{ x: 122, y: 202 }, { x: 402, y: 202 }];
  const C = [{ x: 52, p: 0 }, { x: 192, p: 0 }, { x: 332, p: 1 }, { x: 472, p: 1 }];
  const CY = 330, AY = 406;
  return (
    <div className="rm csb-breakout">
      <p className="rm-title">{head[0]}</p>
      <div className="rm-tree">
        <svg viewBox="0 0 560 440" aria-hidden="true">
          <g fill="none" strokeWidth="1.6">
            <g stroke="#b3aaf0">
              {S.map((s, k) => <path className="rm-link" pathLength={1} key={k} d={link(L.x, L.y + 23, s.x, s.y - 23)} />)}
              {C.map((c, k) => <path className="rm-link" pathLength={1} key={k} d={link(S[c.p].x, S[c.p].y + 23, c.x, CY - 23)} />)}
            </g>
            <g stroke="#e3bf83">
              {S.map((s, k) => <path className="rm-link" pathLength={1} key={k} d={`M${s.x + 23} ${s.y}H${s.x + 46}`} />)}
              {C.map((c, k) => <path className="rm-link" pathLength={1} key={k} d={`M${c.x} ${CY + 23}V${AY - 11}`} />)}
            </g>
          </g>
          <Person {...L} i={0} r={27} />
          {S.map((s, k) => <Person {...s} i={2 + k} key={k} />)}
          {S.map((s, k) => <Accounts x={s.x + 84} y={s.y} i={4 + k} key={k} />)}
          {C.map((c, k) => <Person x={c.x} y={CY} i={6 + k} key={k} />)}
          {C.map((c, k) => <Accounts x={c.x} y={AY} i={9 + k} key={k} />)}
        </svg>
        <ul>
          {rows.map(([who, count, after, what]) => (
            <li key={who}>
              <b>{who}{count ? <em>{count}</em> : null}</b>
              <p>{what}</p>
              <span className="rm-tags">
                <i className={/people/i.test(after) ? 'p on' : 'p'}>People</i>
                <i className={/account/i.test(after) ? 'a on' : 'a'}>Accounts</i>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// one icon per step, in order: roles, numbers, the day, synthesis
const ICONS: ReactNode[] = [
  <path key="r" d="M12 4.5v5M5.5 14.5v-2.5h13v2.5M12 9.5v2.5M9.5 2.5h5v3h-5zM3 15h5v4.5H3zM16 15h5v4.5h-5z" />,
  <path key="n" d="M4 20h16M7 16.5v-5M12 16.5v-10M17 16.5v-7" />,
  <path key="d" d="M12 7v5l3.2 2M12 3.5a8.5 8.5 0 1 1 0 17a8.5 8.5 0 0 1 0-17z" />,
  <path key="s" d="M5 5l6 6.5V19l2 1.5v-9L19 5zM8.5 5h7" />,
];

export function ResearchSteps({ rows }: { rows: Cell[][] }) {
  return (
    <div className="rm rm-steps csb-breakout">
      <p className="rm-title">Research plan</p>
      <ol>
        {rows.map(([step, what], i) => (
          <li key={step}>
            <span className="rm-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i % ICONS.length]}</svg>
            </span>
            <b>{step}</b>
            <p>{what}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
