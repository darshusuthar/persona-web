'use client';
import { img } from '@/lib/media';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useFlipCards, type FlipCard } from './useFlipCards';

// The hero's photos as four cards hanging from a rope that sags across the hero.
// Each card sways a little on its string, tilts towards the pointer with a soft
// shine, and at its own random moment flips over to show another photo from the
// pool (never one already showing). Clicking or tapping a card opens the photo
// bigger, in its frame, in a pop-up with a physical-looking close button.
// Phones get two shorter ropes with two cards each.
//
// DUMMY CAPTIONS: line 1 roughly describes each photo, line 2 (place · year) is a
// placeholder. Replace both with the real details.
const CAPTIONS: Record<number, [string, string]> = {
  1: ['Catching up with founders', 'Bengaluru · 2024'],
  2: ['Design team offsite', 'Bengaluru · 2023'],
  3: ['Produx team day out', 'Pune · 2023'],
  4: ['Speaking at a design meetup', 'Bengaluru · 2024'],
  5: ['With the Produx designers', 'Pune · 2022'],
  6: ['Design review with Produx', 'Pune · 2023'],
  7: ['Hosting a design meetup', 'Bengaluru · 2024'],
  8: ['Running a portfolio workshop', 'Mumbai · 2024'],
  9: ['With a podcast guest', 'Bengaluru · 2024'],
  10: ['Q&A at a design meetup', 'Bengaluru · 2024'],
  11: ['Client visit with the team', 'Bengaluru · 2023'],
  12: ['Design community session', 'Bengaluru · 2024'],
  13: ['Teaching product design', 'Pune · 2023'],
  14: ['With design leaders', 'Bengaluru · 2024'],
  15: ['After a talk on product design', 'Pune · 2024'],
  16: ['Celebrating with the team', 'Pune · 2023'],
  17: ["Visiting a client's office", 'Bengaluru · 2024'],
  18: ['With a guest at a design event', 'Bengaluru · 2024'],
  19: ['Strategy session with founders', 'Mumbai · 2024'],
  20: ['Workshop with client leaders', 'Bengaluru · 2023'],
  21: ['Podcast set, ready to record', 'Bengaluru · 2025'],
  22: ['Behind the podcast scenes', 'Bengaluru · 2025'],
  23: ['Panel on design careers', 'Bengaluru · 2024'],
  24: ['With a guest at a book launch', 'Bengaluru · 2024'],
};

const url = (n: number) => img(`media/hero-${n}.jpg`);
const CAPTION_BY_URL = Object.fromEntries(Object.entries(CAPTIONS).map(([n, c]) => [url(Number(n)), c]));

// start with the team photos, then the rest of the pool
const START = [6, 4, 2, 1];
const ORDERED = [...START, ...Array.from({ length: 24 }, (_, i) => i + 1).filter((n) => !START.includes(n))].map(url);

// Rope shape. It runs from 30% past the left edge to 30% past the right, well beyond
// the content column, so it seems to come in from outside the hero (which clips it;
// its far ends fade out), starts
// ROPE_TOP px down and sags `sag` px at the middle. pinY is the rope's height at a
// card's centre, so each string starts on the rope.
const ROPE_TOP = 10;
const OVER = 0.3;
const pinY = (k: number, n: number, sag: number) => {
  const t = ((k + 0.5) / n + OVER) / (1 + 2 * OVER);
  return ROPE_TOP + 4 * t * (1 - t) * sag;
};

type RowProps = {
  cards: FlipCard[];
  idx: number[]; // which cards hang on this rope
  drops: number[]; // string length below the rope, per card, for a staggered line
  sag: number;
  held: RefObject<Set<number>>;
  open: (photo: Shown) => void;
};

type Shown = { url: string; label: string; from: HTMLElement };

function tilt(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
  el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
}

function untilt(el: HTMLDivElement) {
  el.style.setProperty('--ry', '0deg');
  el.style.setProperty('--rx', '0deg');
}

function Rope({ cards, idx, drops, sag, held, open }: RowProps) {
  const n = idx.length;
  const h = ROPE_TOP + sag + 4;
  return (
    <div className="hr-row">
      <svg className="hr-rope" viewBox={`0 0 1000 ${h}`} preserveAspectRatio="none" style={{ height: h }} aria-hidden="true">
        <path d={`M0 ${ROPE_TOP} Q500 ${ROPE_TOP + 2 * sag} 1000 ${ROPE_TOP}`} vectorEffect="non-scaling-stroke" />
      </svg>
      {idx.map((i, k) => {
        const c = cards[i];
        const front = CAPTION_BY_URL[c.a]?.[0];
        const back = CAPTION_BY_URL[c.b]?.[0];
        const showing = c.turns % 2 ? c.b : c.a;
        const label = (c.turns % 2 ? back : front) ?? 'Photo of Darshan';
        const style = {
          '--pin': `${pinY(k, n, sag)}px`,
          '--drop': `${drops[k]}px`,
          '--turn': `${c.turns * 180}deg`,
          '--sway-d': `${5.2 + ((i * 7) % 5) * 0.55}s`,
          '--sway-o': `${-i * 1.7}s`,
        } as CSSProperties;
        return (
          <div className="hr-col" key={i} style={style}>
            <div className="hr-swing">
              <span className="hr-string" aria-hidden="true" />
              <span className="hr-pin" aria-hidden="true" />
              <div
                className="hr-tilt"
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`${label}. Open larger photo`}
                onPointerEnter={() => held.current.add(i)}
                onPointerMove={tilt}
                onPointerLeave={(e) => {
                  held.current.delete(i);
                  untilt(e.currentTarget);
                }}
                onClick={(e) => open({ url: showing, label, from: e.currentTarget })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open({ url: showing, label, from: e.currentTarget });
                  }
                }}
              >
                <div className="hr-flip">
                  {/* each face carries its own clip, so the clip turns over with the card */}
                  <div className="hr-face">
                    <span className="hr-clip" aria-hidden="true" />
                    <span className="hr-img" style={{ backgroundImage: `url(${c.a})` }} />
                  </div>
                  <div className="hr-face hr-back">
                    <span className="hr-clip" aria-hidden="true" />
                    <span className="hr-img" style={{ backgroundImage: `url(${c.b})` }} />
                  </div>
                </div>
                <span className="hr-shine" aria-hidden="true" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HeroPhotos() {
  // a hovered card holds its photo until the pointer leaves
  const held = useRef<Set<number>>(new Set());
  const { cards } = useFlipCards(ORDERED, 4, held);
  const [shown, setShown] = useState<Shown | null>(null);
  const shared = { cards, held, open: setShown };
  return (
    <div className="hi-photos">
      {shown ? <PhotoPopup photo={shown} onClose={() => setShown(null)} /> : null}
      {/* wider screens: one rope, four cards */}
      <div className="hr hr-wide">
        <Rope {...shared} idx={[0, 1, 2, 3]} drops={[28, 56, 34, 62]} sag={46} />
      </div>
      {/* phones: two ropes, two cards each */}
      <div className="hr hr-narrow">
        <Rope {...shared} idx={[0, 1]} drops={[22, 38]} sag={24} />
        <Rope {...shared} idx={[2, 3]} drops={[34, 20]} sag={24} />
      </div>
    </div>
  );
}

// The photo, bigger, in the same white frame, over a dimmed and blurred page.
// Closes with the button on the frame's corner, a click outside, or Esc, and
// hands focus back to the card that opened it.
function PhotoPopup({ photo, onClose }: { photo: Shown; onClose: () => void }) {
  const [closing, setClosing] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const close = () => setClosing(true);

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setClosing(true);
      if (e.key === 'Tab') {
        // the close button is the only control, so keep focus on it
        e.preventDefault();
        closeBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      html.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!closing) return;
    const t = window.setTimeout(() => {
      onClose();
      photo.from.focus({ preventScroll: true });
    }, 280);
    return () => window.clearTimeout(t);
  }, [closing, onClose, photo.from]);

  return createPortal(
    <div
      className={`hp-lb${closing ? ' out' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={photo.label}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <figure className="hp-lb-frame">
        <span className="hp-lb-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.url} alt={photo.label} />
        </span>
        <button ref={closeBtn} type="button" className="hp-lb-close" aria-label="Close photo" onClick={close}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
          </svg>
        </button>
      </figure>
    </div>,
    document.body
  );
}
