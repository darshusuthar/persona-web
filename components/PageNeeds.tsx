import type { ReactNode } from 'react';

// What users needed from the Priorities page, drawn from  | Need | What we heard |
// The first need was the loudest, so it gets the wide card; the rest sit two by two.
export const isNeedsTable = (head: string[] = []) => head[0] === 'Need' && head[1] === 'What we heard';

// one icon per need, in order: where to start, early warning, one place, what to do, what's mine
const ICONS: ReactNode[] = [
  <path key="a" d="M4 6h16M4 12h10M4 18h6M18 15v6M15.5 18.5L18 21l2.5-2.5" />,
  <path key="b" d="M12 4l8.5 15h-17zM12 10v4M12 16.6v.4" />,
  <path key="c" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  <path key="d" d="M5 12h12M13 7l5 5-5 5" />,
  <path key="e" d="M12 4.5a3 3 0 1 1 0 6a3 3 0 0 1 0-6zM6 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />,
];

export function PageNeeds({ rows }: { rows: string[][] }) {
  return (
    <div className="pn csb-breakout">
      <ul>
        {rows.map(([need, heard], i) => (
          <li key={need} className={i === 0 ? 'pn-top' : undefined}>
            <span className="pn-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i % ICONS.length]}</svg>
            </span>
            <div>
              <b>“{need}”</b>
              <p>{heard}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
