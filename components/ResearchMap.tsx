import type { ReactNode } from 'react';

// Two visuals for a User research section, each drawn from a markdown table that
// CaseStudyBlocks swaps for it (a table it doesn't recognise stays a table):
//  - ResearchPeople: who was interviewed, as a small org tree next to what each level
//    looks after.  | <title> | How many | Looks after | Responsibility |
//    "How many" can be empty; "Looks after" names People and/or Accounts. An optional row
//    | Where we went | <place> | <place> | <time on site> | adds a quiet line under the title, and
//    | Who ran it | <text> | | | a second one.
//  - ResearchSteps: the process, as steps in a row.  | Research step | What we did |
//    A "Direction" row becomes a line under the title; "Expected result" closes the plan.

type Cell = string;
const PEOPLE = '#5746d8', ACCOUNT = '#b87514';

const isWhere = (r: Cell[]) => r[0] === 'Where we went';
const isWho = (r: Cell[]) => r[0] === 'Who ran it';
export const isPeopleTable = (head: Cell[] = [], rows: Cell[][]) =>
  head[1] === 'How many' && head[2] === 'Looks after' && rows.filter((r) => !isWhere(r) && !isWho(r)).length === 3;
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

const PIN = <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 7.6a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 0 1 0-4.8z" />;
const pin = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PIN}</svg>;

export function ResearchPeople({ head, rows: all }: { head: Cell[]; rows: Cell[][] }) {
  const where = all.find(isWhere)?.slice(1).filter(Boolean) ?? [];
  const who = all.find(isWho)?.[1];
  const rows = all.filter((r) => !isWhere(r) && !isWho(r));
  const time = where.length > 1 ? where.pop() : undefined;
  // tree: one leader, two senior CSMs (with their own accounts), four CSMs with accounts
  const L = { x: 262, y: 66 };
  const S = [{ x: 122, y: 202 }, { x: 402, y: 202 }];
  const C = [{ x: 52, p: 0 }, { x: 192, p: 0 }, { x: 332, p: 1 }, { x: 472, p: 1 }];
  const CY = 330, AY = 406;
  return (
    <div className="rm csb-breakout">
      <p className="rm-title">{head[0]}</p>
      {where.length ? (
        <p className="rm-where">
          {where.map((w) => <span key={w}>{pin}{w}</span>)}
          {time ? <span className="rm-time">{time}</span> : null}
        </p>
      ) : null}
      {who ? (
        <p className="rm-where rm-who-ran">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4.5a3 3 0 1 1 0 6a3 3 0 0 1 0-6zM6 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
            </svg>
            {who}
          </span>
        </p>
      ) : null}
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
              <b>{count ? <span className="rm-n">{count}</span> : null}{who}</b>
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

const OUT = <path d="M5 12.5l4.2 4.2L19 7" />;

export function ResearchSteps({ rows }: { rows: Cell[][] }) {
  const pick = (re: RegExp) => rows.find(([s]) => re.test(s))?.[1];
  const aim = pick(/^direction$/i), out = pick(/^expected result$/i);
  const steps = rows.filter(([s]) => !/^(direction|expected result)$/i.test(s));
  const ic = (d: ReactNode) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
  );
  return (
    <div className="rm rm-steps csb-breakout">
      <p className="rm-title">Research plan</p>
      {aim ? <p className="rm-sub">{aim}</p> : null}
      <ol>
        {steps.map(([step, what]) => (
          <li key={step}>
            <b>{step}</b>
            <p>{what}</p>
          </li>
        ))}
      </ol>
      {out ? (
        <div className="rm-end rm-out">
          <span className="rm-ic">{ic(OUT)}</span>
          <div><span className="rm-k">Expected result</span><p>{out}</p></div>
        </div>
      ) : null}
    </div>
  );
}

// What each role or level told us, drawn from  | Role or Level | Their job | Measured by | Their day | Felt most |
// A role can read "CSM · Customer Success Manager" (shown as a pill and a name); a level is just its
// name, shown with a person badge. The roles sit in order with a link between each
// pair (the "Link" column of the next role names it). A row named "Together" closes the card.
export const isRolesTable = (head: Cell[] = []) => (head[0] === 'Role' || head[0] === 'Level') && head[1] === 'Their job';

export function ResearchRoles({ head, rows }: { head: Cell[]; rows: Cell[][] }) {
  const end = rows.find(([r]) => r === 'Together')?.[1];
  const roles = rows.filter(([r]) => r !== 'Together');
  const col = (name: string) => head.indexOf(name);
  const get = (r: Cell[], name: string) => (col(name) >= 0 ? r[col(name)] : '');
  return (
    <div className="rm rm-roles csb-breakout">
      <p className="rm-title">{head[0] === 'Level' ? 'What each level told us' : 'Three roles around every account'}</p>
      <ol>
        {roles.map((r, i) => {
          const [abbr, name] = r[0].includes('·') ? r[0].split('·').map((x) => x.trim()) : ['', r[0]];
          const link = get(r, 'Link');
          return (
            <li key={r[0]} className="rm-pop" style={pop(i)}>
              {i > 0 ? <span className="rm-hand" aria-hidden="true" /> : null}
              <div className="rm-who">
                {abbr ? <span className="rm-abbr">{abbr}</span> : (
                  <svg className="rm-who-ic" viewBox="-23 -23 46 46" aria-hidden="true">
                    <circle r="21.5" fill="#efedff" stroke="#5746d8" strokeWidth="1.5" />
                    <g fill="#5746d8"><circle cy="-6" r="5.2" /><path d="M-10.5 11.5c0-6.4 4.6-9.6 10.5-9.6s10.5 3.2 10.5 9.6z" /></g>
                  </svg>
                )}
                <span className="rm-name">{name}{link ? <em>{link}</em> : null}</span>
              </div>
              <b>{r[1]}</b>
              <dl>
                <dt>Measured by</dt>
                <dd>{get(r, 'Measured by')}</dd>
                <dt>Their day</dt>
                <dd>{get(r, 'Their day')}</dd>
              </dl>
              <span className="rm-felt">Felt most: <strong>{get(r, 'Felt most')}</strong></span>
            </li>
          );
        })}
      </ol>
      {end ? <p className="rm-together">{end}</p> : null}
    </div>
  );
}
