'use client';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// A sideways carousel that runs the full width of the screen: the current card sits
// in the middle and the cards either side peek in, faded. Swipe, scroll or use the
// previous / next arrows at the right end of the title row, which grey out at either
// end. Used for Shipped work, and for Produx (its banner, then the testimonials,
// which are narrower), so cards can differ in width.
//
// align="start" (Produx): cards line up with the left edge of the content column
// instead of the middle, so a narrow card can sit fully in view beside a wide one;
// only cards running outside the column are faded.
type Props = {
  title: ReactNode;
  sub: ReactNode;
  children: ReactNode;
  label?: string; // what the cards are, for screen readers
  item?: string; // one card, for the arrow labels
  trackClass?: string;
  align?: 'center' | 'start';
};

export default function WorkCarousel({
  title,
  sub,
  children,
  label = 'Case studies',
  item = 'case study',
  trackClass = '',
  align = 'center',
}: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    const cards = [...el.children] as HTMLElement[];
    if (align === 'start') {
      // fade the cards that run outside the content column
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      const l = el.scrollLeft + pad - 2;
      const r = el.scrollLeft + el.clientWidth - pad + 2;
      cards.forEach((c) => c.classList.toggle('off', c.offsetLeft < l || c.offsetLeft + c.offsetWidth > r));
      return;
    }
    // fade every card except the one nearest the middle
    const mid = el.scrollLeft + el.clientWidth / 2;
    let near = 0;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      const best = Math.abs(cards[near].offsetLeft + cards[near].offsetWidth / 2 - mid);
      if (d < best) near = i;
    });
    cards.forEach((c, i) => c.classList.toggle('off', i !== near));
  }, [align]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  // Bring the next (or previous) card to the middle, whatever its width.
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    if (align === 'start') {
      // step to the next card's left edge, lined up with the column
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      const at = el.scrollLeft + pad;
      let cur = 0;
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft - at) < Math.abs(cards[cur].offsetLeft - at)) cur = i;
      });
      const to = cards[Math.min(cards.length - 1, Math.max(0, cur + dir))];
      if (to) el.scrollTo({ left: to.offsetLeft - pad });
      return;
    }
    const mid = el.scrollLeft + el.clientWidth / 2;
    let near = 0;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < Math.abs(cards[near].offsetLeft + cards[near].offsetWidth / 2 - mid)) near = i;
    });
    const next = cards[Math.min(cards.length - 1, Math.max(0, near + dir))];
    if (next) el.scrollTo({ left: next.offsetLeft + next.offsetWidth / 2 - el.clientWidth / 2 });
  };

  return (
    <>
      <div className="wk-top">
        {title}
        <div className="wk-nav">
          <button type="button" className="wk-arrow" aria-label={`Previous ${item}`} disabled={atStart} onClick={() => go(-1)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3.5L5.5 8 10 12.5" />
            </svg>
          </button>
          <button type="button" className="wk-arrow" aria-label={`Next ${item}`} disabled={atEnd} onClick={() => go(1)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" />
            </svg>
          </button>
        </div>
      </div>
      {sub}
      <div className={`wk-track ${trackClass}`} ref={track} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
    </>
  );
}
