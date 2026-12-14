import type { CSSProperties } from 'react';

// How the priority feed decides what comes first: each signal type placed by how soon it
// matters (left to right) and how much is at stake (bottom to top), next to the questions
// behind it and the part of the card that answers each one. Drawn by CaseStudyBlocks from a
// markdown table: | Priority signal | Example | How soon | Value at stake | (both 0 to 100).
export const isPriorityTable = (head: string[] = [], rows: string[][]) =>
  head[0] === 'Priority signal' && rows.every((r) => r.length === 4 && r.slice(2).every((v) => v !== '' && !isNaN(+v)));

// [text, background, border], in the colours of the product's own cards (ic-card-states.webp)
const TONES: Record<string, [string, string, string]> = {
  'at risk': ['#b3301d', '#fde7e3', '#f5c6bd'],
  pattern: ['#6d35b5', '#f1e7fc', '#dcc6f5'],
  renewal: ['#8a5608', '#fdf0d6', '#f0d9ae'],
  expansion: ['#1f5f9e', '#e4f0fb', '#bed9f1'],
  relationship: ['#1f6e44', '#e2f4ea', '#b9e0c9'],
  opportunity: ['#a13670', '#fce8f2', '#f2c6dc'],
};
const tone = (type: string): CSSProperties => {
  const [color, background, borderColor] = TONES[type.toLowerCase()] ?? ['#55555c', '#f1f1f4', '#dcdce2'];
  return { color, background, borderColor };
};

// the chips are the ones on the first card of the final screen
const ASKS = [
  { q: 'What kind of signal is it?', a: 'The type sets the colour and the filter it sits under.', chip: 'At risk' },
  { q: 'How soon does it matter?', a: 'A renewal date or a fresh drop moves a card up.', chip: 'Sort by time' },
  { q: 'How much is at stake?', a: 'The account’s yearly revenue, so a big risk isn’t buried.', chip: '₹3.6Cr ARR' },
  { q: 'What is it based on?', a: 'The signal count shows the evidence behind the card.', chip: '3 signals' },
];

const half = (v: number) => v >= 50;
const zone = (soon: number, value: number) =>
  half(value) ? (half(soon) ? 'Do first' : 'Plan next') : half(soon) ? 'Handle quickly' : 'Keep watching';

export default function PriorityMap({ rows }: { rows: string[][] }) {
  const items = rows.map(([type, example, soon, value]) => ({ type, example, soon: +soon, value: +value }));
  const label = `Where each signal lands: ${items.map((s) => `${s.type} (${s.example.toLowerCase()}), ${zone(s.soon, s.value).toLowerCase()}`).join('; ')}.`;
  return (
    <div className="rm pm csb-breakout">
      <div className="pm-map" role="img" aria-label={label}>
        <span className="pm-y"><i>Less</i><b>Value at stake</b><i>More</i></span>
        <div className="pm-grid">
          <span className="pm-z">Plan next</span>
          <span className="pm-z first">Do first</span>
          <span className="pm-z">Keep watching</span>
          <span className="pm-z">Handle quickly</span>
          {items.map((s, i) => (
            <span className="pm-at" key={s.type} style={{ left: `${s.soon}%`, top: `${100 - s.value}%` }}>
              <span className="rm-pop" style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                <b style={tone(s.type)}>{s.type}</b>
                <small>{s.example}</small>
              </span>
            </span>
          ))}
        </div>
        <span className="pm-x"><i>Later</i><b>How soon it matters</b><i>Now</i></span>
      </div>
      <ul className="pm-asks">
        {ASKS.map((x, i) => (
          <li key={x.q}>
            <b>{x.q}</b>
            <p>{x.a}</p>
            <span className="pm-chip" style={i ? undefined : tone(x.chip)}>{x.chip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
