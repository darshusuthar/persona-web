'use client';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

// Tabs that move on by themselves, each with a line that fills while it is showing. They only run in
// view, hold while the pointer is over the content, and stop once the reader picks a tab or touches the
// content. All panels share one grid cell, so the page never jumps when the tab changes.
export function AutoTabs({ tabs, label, seconds = 14 }: { tabs: { label: string; panel: ReactNode }[]; label: string; seconds?: number }) {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [hold, setHold] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // on phones the tabs scroll sideways: keep the current one in view (without moving the page)
  useEffect(() => {
    const s = strip.current;
    const t = s?.querySelectorAll<HTMLElement>('[role="tab"]')[at];
    if (s && t) s.scrollTo({ left: t.offsetLeft - (s.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
  }, [at]);

  const pick = (i: number) => {
    setAt(i);
    setAuto(false);
  };
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = (at + step + tabs.length) % tabs.length;
    pick(n);
    strip.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus();
  };

  return (
    <div ref={root} className={`at${auto ? ' auto' : ''}${auto && seen && !hold ? ' run' : ''}`}>
      <div className="at-bar">
        <div ref={strip} className="at-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
          {tabs.map((t, i) => (
            <button key={t.label} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => pick(i)}>
              {t.label}
              <span className="at-line">
                {i === at ? <i key={`${at}${auto}`} style={{ animationDuration: `${seconds}s` }} onAnimationEnd={() => setAt((at + 1) % tabs.length)} /> : null}
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="at-play" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause the tabs' : 'Play the tabs'}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={auto ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M5 3l8 5-8 5z'} /></svg>
        </button>
      </div>
      <div className="at-panels" onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onClick={() => setAuto(false)}>
        {tabs.map((t, i) => (
          <div key={t.label} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} className={i === at ? 'on' : undefined} inert={i !== at}>
            {t.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
