'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// First-load screen for the home page.
//
// "Darshan Suthar", big and bold in pure white over the hero's drifting colour pools,
// while the page loads. Scrolling is locked. It waits for the full page load (window
// "load": fonts, images) AND at least MIN_MS. Then the name fades out where it is,
// the loading layer fades away, and the hero rises in from a little below, in turn:
// "I am Darshan Suthar", the headline, then the rope of photos (and the rest of the
// hero after it). The hero stays hidden behind the html.hl-intro class until then.
//
// Shown only when the browser loads the home page itself, once per visit:
// arriving at home from any other page on the site skips it (and the hero shows at once).

const MIN_MS = 4000; // minimum time on the loading screen
const MAX_MS = 10000; // never hold visitors longer than this, even if a slow image is still loading
const TEXT_FADE_MS = 500; // the name fades out
const FADE_DELAY = 250; // then the loading layer starts fading…
const FADE_MS = 900; // …over this long
const REVEAL_AT = 250; // and the hero starts rising in
const NAME = 'Darshan Suthar';

let shownThisVisit = false;

// Only show on a real page load of the home page — never when arriving at home from
// another page on the site (e.g. the case study back button), even if the visit
// started elsewhere. On the server this is always a real load of "/".
function isFreshHomeLoad(): boolean {
  if (typeof window === 'undefined') return true;
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!nav) return true;
  try {
    return new URL(nav.name).pathname === '/';
  } catch {
    return true;
  }
}

export default function HomeLoader() {
  const [phase, setPhase] = useState<'loading' | 'filling' | 'done'>(() =>
    shownThisVisit || !isFreshHomeLoad() ? 'done' : 'loading'
  );
  const [ready, setReady] = useState(false); // the name's font has loaded
  const started = useRef(performance.now());

  // Lock scrolling and start at the top while the loader is up.
  useLayoutEffect(() => {
    if (phase === 'done') return;
    const html = document.documentElement;
    html.classList.add('hl-lock');
    if (phase === 'loading') html.classList.add('hl-intro'); // keep the hero hidden for its entrance
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    return () => html.classList.remove('hl-lock');
  }, [phase]);

  // Show the name once its font is ready, so it never flashes in a fallback font.
  useEffect(() => {
    if (phase === 'done') return;
    let alive = true;
    (document.fonts?.ready ?? Promise.resolve()).then(() => alive && setReady(true));
    const t = window.setTimeout(() => alive && setReady(true), 1500);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, [phase]);

  // Wait for full load + the minimum time, then hand off to the hero.
  useEffect(() => {
    if (phase !== 'loading') return;
    shownThisVisit = true;
    let cancelled = false;
    const loaded = new Promise<void>((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', () => res(), { once: true });
      window.setTimeout(res, Math.max(0, MAX_MS - (performance.now() - started.current)));
    });
    const minTime = new Promise<void>((res) =>
      window.setTimeout(res, Math.max(0, MIN_MS - (performance.now() - started.current)))
    );
    Promise.all([loaded, minTime]).then(() => {
      if (cancelled) return;
      setPhase('filling');
    });
    return () => {
      cancelled = true;
    };
  }, [phase]);

  // Hand-off: the name fades, the layer fades, the hero rises in; then remove the
  // loader and unlock scrolling.
  useEffect(() => {
    if (phase !== 'filling') return;
    const reveal = window.setTimeout(() => document.documentElement.classList.remove('hl-intro'), REVEAL_AT);
    const t = window.setTimeout(() => setPhase('done'), FADE_DELAY + FADE_MS);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(t);
    };
  }, [phase]);

  // Never leave the hero hidden if the loader goes away early.
  useEffect(() => () => document.documentElement.classList.remove('hl-intro'), []);

  if (phase === 'done') return null;

  return (
    <div
      className={`hl${phase === 'filling' ? ' hl-out' : ''}`}
      style={{ ['--hl-text-fade' as string]: `${TEXT_FADE_MS}ms`, ['--hl-fade' as string]: `${FADE_MS}ms`, ['--hl-fade-delay' as string]: `${FADE_DELAY}ms` }}
      aria-live="polite"
      aria-busy={phase === 'loading'}
    >
      <span className="hl-sr">Loading</span>
      {/* the hero's drifting colour pools, exactly as in the hero */}
      <div className="hw-glow hl-glow" aria-hidden="true">
        <span className="hw-glow-blob hw-glow-a" />
        <span className="hw-glow-blob hw-glow-b" />
        <span className="hw-glow-blob hw-glow-c" />
        <span className="hw-glow-blob hw-glow-d" />
        <span className="hw-glow-blob hw-glow-e" />
      </div>
      <svg className={`hl-word${ready ? ' ready' : ''}`} aria-hidden="true">
        <defs>
          {/* a very faint grey shimmer that streams across the white letters without
              stopping: a repeating pattern of wide soft bands (one every 1200px)
              sliding at a steady ~720px/s, so the next band is always on its way in */}
          <linearGradient id="hl-shimmer" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0" spreadMethod="repeat">
            <stop offset="0" stopColor="#8a8a94" stopOpacity="0" />
            <stop offset="0.15" stopColor="#8a8a94" stopOpacity="0" />
            <stop offset="0.5" stopColor="#8a8a94" stopOpacity="0.14" />
            <stop offset="0.85" stopColor="#8a8a94" stopOpacity="0" />
            <stop offset="1" stopColor="#8a8a94" stopOpacity="0" />
            <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1200 0" dur="1.65s" repeatCount="indefinite" />
          </linearGradient>
        </defs>
        <text className="hl-line" x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
          {NAME}
        </text>
        <text className="hl-shimmer" x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
          {NAME}
        </text>
      </svg>
    </div>
  );
}
