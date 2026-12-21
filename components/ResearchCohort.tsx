import Ph from '@/components/Ph';

// Aspora's User research: how it ran, who we spoke to and why, then what we wanted to know and heard.
//   | Cohort | Users | Signal | What we asked |
//     "How it ran" and "Everyone" rows come first (their text is in the second cell)
//   | We wanted to know | What we heard |
// A number written with a "?" ("6?") isn't confirmed yet, and shows as a yellow placeholder.
export const isCohortTable = (head: string[] = []) => head[0] === 'Cohort';
export const isLearntTable = (head: string[] = []) => head[0] === 'We wanted to know';

const Face = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.2" /><path d="M3.8 20.500c0-4.900 3.700-7.300 8.200-7.300s8.200 2.400 8.200 7.300z" /></svg>
);

export function ResearchCohort({ rows }: { rows: string[][] }) {
  const how = rows.find((r) => r[0] === 'How it ran');
  const everyone = rows.find((r) => r[0] === 'Everyone');
  const groups = rows.filter((r) => r !== how && r !== everyone);
  const count = (s: string) => parseInt(s, 10) || 0;
  const total = groups.reduce((n, g) => n + count(g[1]), 0);
  const open = groups.some((g) => g[1].includes('?'));
  return (
    <div className="rc csb-breakout">
      <div className="rc-how">
        <div className="rc-call" aria-hidden="true">
          <div className="rc-share"><span /><span /><i /></div>
          <div className="rc-tile"><Face /></div>
          <div className="rc-tile"><Face /></div>
        </div>
        <div>
          <strong>{open ? <Ph>{total} users</Ph> : `${total} users`}, {how?.[1]}</strong>
          <p>{how?.[2]}</p>
        </div>
      </div>

      <div className="rc-root">
        <strong>{everyone?.[1]}</strong>
        <span>{everyone?.[2]}</span>
      </div>
      <svg className="rc-lines" viewBox="0 0 600 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M300 0C300 26 100 14 100 44M300 0V44M300 0C300 26 500 14 500 44" />
      </svg>
      <ul className="rc-groups">
        {groups.map(([name, n, signal, ask], i) => (
          <li key={name} className={i ? undefined : 'lead'}>
            <div className="rc-top">
              <strong>{name}</strong>
              {n.includes('?') ? <Ph>{count(n)}</Ph> : <span>{n}</span>}
            </div>
            <div className="rc-faces" aria-hidden="true">{Array.from({ length: count(n) }, (_, k) => <Face key={k} />)}</div>
            <p>{signal}</p>
            <p className="rc-ask">{ask}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResearchLearnt({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="rc rc-learnt csb-breakout">
      <div className="rc-pair rc-head" aria-hidden="true"><span>{head[0]}</span><i /><span>{head[1]}</span></div>
      {rows.map(([ask, heard]) => (
        <div key={ask} className="rc-pair">
          <span>{ask}</span>
          <svg viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h37M33 1.500 38 6l-5 4.500" /></svg>
          <strong>{heard}</strong>
        </div>
      ))}
    </div>
  );
}
