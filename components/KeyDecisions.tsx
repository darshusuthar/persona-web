import type { ReactNode } from 'react';

// Key design decisions as a 2 by 2 grid of cards: what was decided, in a line or two.
// Drawn from a markdown table (| Key decision | What we did |) by CaseStudyBlocks.
export const isDecisionsTable = (head: string[] = []) => head[0] === 'Key decision';

// one icon per card, in order: blend, act, roles, light
const ICONS: ReactNode[] = [
  <path key="b" d="M9.2 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11zM14.8 6.5a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11z" />,
  <path key="a" d="M13 3.5L5.5 13.2H11L10 20.5l8-10h-5.7z" />,
  <path key="r" d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1M15 5v4M9 10v4M17 15v4" />,
  <path key="l" d="M4.5 5h15v14h-15zM4.5 9h15M9.5 5v4M14.5 5v4" />,
];

export default function KeyDecisions({ rows }: { rows: string[][] }) {
  return (
    <ul className="kd">
      {rows.map(([title, what], i) => (
        <li key={title}>
          <span className="kd-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i % ICONS.length]}</svg>
          </span>
          <b>{title}</b>
          <p>{what}</p>
        </li>
      ))}
    </ul>
  );
}
