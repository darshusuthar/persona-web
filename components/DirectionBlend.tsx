// What each explored direction brought to the final design, drawn from
//   | Iteration | What we kept |
// with the points split by ";". The last row is the result the three lines join into.
export const isBlendTable = (head: string[] = []) => head[0] === 'Iteration' && head[1] === 'What we kept';

const points = (s = '') => s.split(';').map((p) => p.trim()).filter(Boolean);

export function DirectionBlend({ rows }: { rows: string[][] }) {
  const dirs = rows.slice(0, -1);
  const [name, line] = rows[rows.length - 1] ?? [];
  return (
    <div className="db csb-breakout">
      <ol className="db-dirs">
        {dirs.map(([dir, kept]) => (
          <li key={dir} className="db-dir">
            <b className="db-name">{dir}</b>
            <ul>{points(kept).map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
      <svg className="db-join" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0C50 30 150 26 150 56" />
        <path d="M150 0V56" />
        <path d="M250 0C250 30 150 26 150 56" />
      </svg>
      {name && (
        <div className="db-final">
          <span className="db-final-k">Brought together into</span>
          <b>{name}</b>
          {line && <p>{line}</p>}
        </div>
      )}
    </div>
  );
}
