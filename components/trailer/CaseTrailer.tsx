'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Trailer } from './types';
import { IMPACTCRAFT } from './impactcraft';
import { ASPORA_GOLD } from './aspora';
import { SENSIBULL } from './sensibull';
import { MEESHO } from './meesho';
import '@/app/trailer.css';

// "Watch the story": a button under a case study's subtitle that opens a short,
// film-like trailer of the whole case study. Plays on its own, scene by scene, with
// play / pause, previous / next and a progress bar you can tap to jump to a scene.
// Keys: Space pauses, ← → change scene, Esc closes.

const TRAILERS: Record<string, Trailer> = { impactcraft: IMPACTCRAFT, 'gold-sip': ASPORA_GOLD, builder: SENSIBULL, checkout: MEESHO };

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const FADE_OUT = 0.6; // seconds a scene spends fading out before the next one
const BAR_H = 68; // room for the controls under the picture

// Fetch the trailer's screenshots ahead of time, so scenes don't show them loading.
const preload = (t: Trailer) =>
  t.preload?.forEach((src) => {
    const im = new Image();
    im.src = src;
  });

export default function CaseTrailer({ slug }: { slug: string }) {
  const t = TRAILERS[slug];
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => {
    setOpen(false);
    btn.current?.focus();
  }, []);
  if (!t) return null;
  return (
    <>
      <div className="tr-cta-row">
        <button
          ref={btn}
          type="button"
          className={`tr-cta${t.theme ? ` tr-${t.theme}` : ''}`}
          onPointerEnter={() => preload(t)}
          onFocus={() => preload(t)}
          onClick={() => {
            preload(t);
            setOpen(true);
          }}
          aria-haspopup="dialog"
        >
          <span className="tr-cta-play" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M5 3.2v9.6L13 8z" fill="currentColor" />
            </svg>
          </span>
          {t.cta}
        </button>
      </div>
      {mounted && open ? createPortal(<Player t={t} onClose={close} />, document.body) : null}
    </>
  );
}

function Player({ t, onClose }: { t: Trailer; onClose: () => void }) {
  const scenes = t.scenes;
  const total = scenes.reduce((a, s) => a + s.dur, 0);
  const starts = scenes.map((_, i) => scenes.slice(0, i).reduce((a, s) => a + s.dur, 0));

  const [idx, setIdx] = useState(0);
  const [run, setRun] = useState(0); // bumps on replay, so scene 1 restarts its animations
  const [playing, setPlaying] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const [fit, setFit] = useState({ s: 0, tall: false });
  const [hover, setHover] = useState<number | null>(null); // the timeline slot being pointed at

  const elapsed = useRef(0);
  const segs = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const W = fit.tall ? 720 : 1280;
  const H = fit.tall ? 1280 : 720;

  const paint = useCallback(() => {
    segs.current?.style.setProperty('--p', String(Math.min(1, elapsed.current / scenes[idx].dur)));
    if (time.current) time.current.textContent = `${fmt(starts[idx] + elapsed.current)} / ${fmt(total)}`;
  }, [idx, scenes, starts, total]);

  const go = useCallback(
    (i: number) => {
      elapsed.current = 0;
      setLeaving(false);
      setDone(false);
      setIdx(Math.max(0, Math.min(scenes.length - 1, i)));
    },
    [scenes.length]
  );

  const replay = useCallback(() => {
    go(0);
    setRun((r) => r + 1);
    setPlaying(true);
  }, [go]);

  // Scale the fixed canvas to fit the space, like a video; portrait on tall screens.
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight - BAR_H; // the controls sit right under the picture
      const tall = w / h < 0.9;
      setFit({ s: Math.min(w / (tall ? 720 : 1280), h / (tall ? 1280 : 720)), tall });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The clock: advances the current scene, fades it out near its end, then moves on.
  useEffect(() => {
    paint();
    if (!playing || done) return;
    let raf = 0;
    // wall-clock time, like the CSS animations, so the two stay in step on slow devices
    const t0 = performance.now() - elapsed.current * 1000;
    const dur = scenes[idx].dur;
    const lastScene = idx === scenes.length - 1;
    const tick = (now: number) => {
      elapsed.current = Math.max(0, (now - t0) / 1000);
      paint();
      if (!lastScene && elapsed.current >= dur - FADE_OUT) setLeaving(true);
      if (elapsed.current >= dur) {
        if (lastScene) {
          elapsed.current = dur;
          paint();
          setDone(true);
        } else go(idx + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, done, idx, scenes, go, paint]);

  // Lock the page behind, focus the close button, and handle keys.
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(idx + 1);
      else if (e.key === 'ArrowLeft') go(elapsed.current > 1.5 ? idx : idx - 1);
      else if (e.key === ' ' || e.key === 'k') {
        if ((e.target as HTMLElement)?.tagName === 'BUTTON') return; // let the button handle it
        e.preventDefault();
        if (done) replay();
        else setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, go, idx, done, replay]);

  const scene = scenes[idx];
  const toggle = () => (done ? replay() : setPlaying((p) => !p));

  return (
    <div className={`tr-root${t.theme ? ` tr-${t.theme}` : ''}`} role="dialog" aria-modal="true" aria-label="Case study trailer" onClick={onClose}>
      <button ref={closeBtn} type="button" className="tr-x" aria-label="Close trailer" onClick={onClose}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
        </svg>
      </button>
      <div className="tr-frame" ref={frame}>
        {fit.s > 0 ? (
          <div className="tr-box" style={{ width: W * fit.s, height: H * fit.s }} onClick={(e) => e.stopPropagation()}>
            <div
              className={`tr-canvas${fit.tall ? ' tall' : ''}${playing && !done ? '' : ' paused'}`}
              style={{ width: W, height: H, transform: `scale(${fit.s})` }}
              onClick={(e) => {
                // a tap on the picture pauses or plays; buttons inside a scene do their own thing
                if (!(e.target as HTMLElement).closest('button')) toggle();
              }}
            >
              <div className="tr-glow" aria-hidden="true">
                <span className="a" />
                <span className="b" />
                <span className="c" />
              </div>
              <div key={`${run}-${idx}`} className={`tr-scene tr-s-${scene.id}${leaving ? ' out' : ''}`}>
                {scene.render({ tall: fit.tall, replay, close: onClose })}
              </div>
              <div className="tr-vignette" aria-hidden="true" />
            </div>
          </div>
        ) : null}
      <div
        className="tr-bar"
        style={{ width: fit.s ? W * fit.s : undefined }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="tr-ctl" onClick={toggle} aria-label={done ? 'Watch again' : playing ? 'Pause' : 'Play'}>
          {done ? (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 3.2v9.6L13 8z" fill="currentColor" />
            </svg>
          )}
        </button>
        <div className="tr-segs" ref={segs} onPointerLeave={() => setHover(null)}>
          {scenes.map((s, i) => {
            return (
              <button
                key={s.id}
                type="button"
                className={`tr-seg${i < idx || (done && i === idx) ? ' past' : i === idx ? ' now' : ''}`}
                style={{ flexGrow: s.dur }}
                onClick={() => {
                  go(i);
                  setPlaying(true);
                }}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                aria-label={`Scene ${i + 1}: ${s.label}`}
              >
                <i />
                {/* the name sits over the playing scene, or over the one you point at */}
                <span className={`tr-seg-tip${i === (hover ?? idx) ? ' show' : ''}`} aria-hidden="true">
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
        <span className="tr-time" ref={time} aria-hidden="true">
          0:00 / {fmt(total)}
        </span>
      </div>
      </div>
      <p className="tr-sr" aria-live="polite">
        {scene.say}
      </p>
    </div>
  );
}
