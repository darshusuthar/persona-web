import { A, vars, type Scene } from './types';

// Timing and drawing helpers for trailer scenes.

/* ---------- pacing ----------
   Every beat stays on screen for as long as it takes to read: a second to find it,
   plus about 0.3s a word (roughly 200 words a minute), never under 1.8s. Scenes build
   their schedules with `timeline`, so the pace stays the same everywhere. */
export const rt = (text: string, min = 1.8) => Math.max(min, 1 + text.trim().split(/\s+/).length * 0.3);

export function timeline(start = 0) {
  let t = start;
  return {
    get t() {
      return t;
    },
    /** Hold for `s` seconds; returns when this beat starts. */
    step(s: number) {
      const a = t;
      t += s;
      return a;
    },
    /** Hold for as long as `text` takes to read, plus `extra`; returns when it starts. */
    read(text: string, extra = 0) {
      const a = t;
      t += rt(text) + extra;
      return a;
    },
  };
}

/* ---------- a screenshot, explained one part at a time ---------- */

type Box = [number, number, number, number]; // x, y, w, h

export type SpotDef = { box: Box; text: string; tag?: string };

type SpotlightProps = {
  id: string; // unique per use; names the spotlight's keyframes
  src: string;
  iw: number; // the image's natural width
  crop: Box; // the part of the image shown in the frame, in image px
  x: number; // the frame on the canvas
  y: number;
  w: number;
  enter: number; // when the frame arrives
  spots: SpotDef[]; // boxes in image px
  times: number[]; // when each spot is shown
  end: number; // when the spotlight and captions leave
  cap: { x: number; y: number; w: number }; // where captions sit (y is their middle)
  counter?: boolean; // show "1 / 5" over each caption
  pan?: { at: number; by: number; dur: number }; // afterwards, scroll the image down `by` image px
  frame?: string; // extra class on the frame, e.g. a phone outline
};

// A real screenshot in a frame. For each part in turn: a soft tap lands on it, the
// rest of the screen dims around it (the light glides from part to part), and one
// caption explains it, always in the same place.
export function Spotlight(p: SpotlightProps) {
  const [cx, cy, cw, ch] = p.crop;
  const s = p.w / cw;
  const h = ch * s;
  const PAD = 10;
  const r = p.spots.map(({ box: [bx, by, bw, bh] }) => ({
    l: (bx - cx) * s - PAD,
    t: (by - cy) * s - PAD,
    w: bw * s + PAD * 2,
    h: bh * s + PAD * 2,
  }));
  const T0 = p.times[0] - 0.6;
  const span = p.end - T0;
  const pc = (t: number) => `${Math.min(100, Math.max(0, ((t - T0) / span) * 100)).toFixed(2)}%`;
  const fr = (t: number, i: number, o: number) =>
    `${pc(t)}{left:${r[i].l}px;top:${r[i].t}px;width:${r[i].w}px;height:${r[i].h}px;opacity:${o}}`;
  let kf = fr(T0, 0, 0) + fr(p.times[0], 0, 1);
  for (let i = 1; i < r.length; i++) kf += fr(p.times[i] - 0.7, i - 1, 1) + fr(p.times[i], i, 1);
  kf += fr(p.end - 0.5, r.length - 1, 1) + fr(p.end, r.length - 1, 0);
  const name = `trSpot_${p.id}`;
  const n = p.spots.length;

  return (
    <>
      <style>{`@keyframes ${name}{${kf}}`}</style>
      <A d={p.enter} k="pop" className={`tr-ann-frame${p.frame ? ` ${p.frame}` : ''}`} style={{ left: p.x, top: p.y, width: p.w, height: h }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt=""
          className={p.pan ? 'tr-ann-pan' : undefined}
          style={{
            width: p.iw * s,
            ...vars({
              '--x0': `${-cx * s}px`,
              '--y0': `${-cy * s}px`,
              '--y1': `${-(cy + (p.pan?.by ?? 0)) * s}px`,
              '--pa': `${p.pan?.at ?? 0}s`,
              '--pd': `${p.pan?.dur ?? 0}s`,
            }),
          }}
        />
        <span
          className="tr-hole"
          style={{ animation: `${name} ${span}s cubic-bezier(.6,0,.3,1) ${T0}s both` }}
          aria-hidden="true"
        />
        {r.map((b, i) => (
          <span
            key={i}
            className="tr-tap"
            style={{ left: b.l + b.w / 2, top: b.t + b.h / 2, ...vars({ '--d': `${p.times[i] - 0.25}s` }) }}
            aria-hidden="true"
          />
        ))}
      </A>
      <div className="tr-caps" style={{ left: p.cap.x, top: p.cap.y, width: p.cap.w }}>
        {p.spots.map((sp, i) => (
          <div
            key={i}
            className="tr-cap"
            style={vars({ '--d': `${p.times[i]}s`, '--e': `${(i < n - 1 ? p.times[i + 1] : p.end) - 0.4}s` })}
          >
            {p.counter || sp.tag ? <i>{sp.tag ?? `${i + 1} / ${n}`}</i> : null}
            <b>{sp.text}</b>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- captions on their own (same look, same place) ---------- */

export function Caps({
  x,
  y,
  w,
  items,
  align = 'left',
}: {
  x: number;
  y: number;
  w: number;
  items: { at: number; until: number; text: string; tag?: string; cls?: string }[];
  align?: 'left' | 'center';
}) {
  return (
    <div className={`tr-caps${align === 'center' ? ' c' : ''}`} style={{ left: x, top: y, width: w }}>
      {items.map((c, i) => (
        <div
          key={i}
          className={`tr-cap${c.cls ? ` ${c.cls}` : ''}`}
          style={vars({ '--d': `${c.at}s`, '--e': `${c.until - 0.4}s` })}
        >
          {c.tag ? <i>{c.tag}</i> : null}
          <b>{c.text}</b>
        </div>
      ))}
    </div>
  );
}

/* ---------- what testing changed (a scene both stories share) ---------- */

export type Finding = { heard: string; did: string };

// One finding at a time, as cause and effect: what we heard in testing on the left,
// then a line draws across to what we changed because of it on the right (stacked,
// top to bottom, on tall screens). Goes right after the directions, since testing
// ran alongside every round.
export function findingsScene(items: Finding[]): Scene {
  const tl = timeline(0.4 + rt('Tested with users at every round. What testing changed.') - 1.2);
  const t = items.map((f) => {
    const at = tl.read(f.heard);
    const did = tl.read(f.did, 0.8);
    return { at, did };
  });
  const dur = tl.t + 0.3;
  return {
    id: 'testing',
    label: 'What testing changed',
    dur,
    say: `We tested with users at every round. ${items.map((f) => `We heard: ${f.heard} So we changed: ${f.did}`).join(' ')}`,
    render: () => (
      <>
        <div className="tr-head">
          <A d={0.2} k="fade" className="tr-eyebrow">
            Tested with users at every round
          </A>
          <A d={0.4} as="h2" className="tr-h tr-hs">
            What testing <span className="tr-grad">changed.</span>
          </A>
        </div>
        {items.map((f, i) => {
          const last = i === items.length - 1;
          return (
            <div
              key={i}
              className="tr-find"
              style={vars({ '--d': `${t[i].at}s`, '--e': last ? '9999s' : `${t[i + 1].at - 0.45}s`, '--f': `${t[i].did}s` })}
            >
              <div className="tr-find-pair">
                <div className="tr-find-card heard">
                  <span className="tr-find-lab">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 16 14H9l-4 3v-3H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5z" />
                    </svg>
                    What we heard
                  </span>
                  <b>{f.heard}</b>
                </div>
                <div className="tr-find-link" aria-hidden="true">
                  <span className="tr-find-line" />
                  <span className="tr-find-arrow">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" />
                    </svg>
                  </span>
                </div>
                {/* the change's place is held from the start, so the pair never looks half empty */}
                <div className="tr-find-slot">
                  <span className="tr-find-wait" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <div className="tr-find-card did">
                    <span className="tr-find-lab">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                      </svg>
                      What we changed
                    </span>
                    <b>{f.did}</b>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="tr-dots">
          {items.map((_, i) => (
            <i key={i} style={vars({ '--d': `${t[i].at}s` })} />
          ))}
        </div>
      </>
    ),
  };
}
