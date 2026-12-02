'use client';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

// Each card has a front and a back. At its own random moment a card loads a new
// photo onto the face that's hidden and turns over to show it, always in the same
// direction. A photo is never on show on two cards at once. `flip(i)` turns a card
// over straight away (used for clicks and taps).
export type FlipCard = { a: string; b: string; turns: number };

const MIN_WAIT = 3200; // ms between flips for one card (random in [MIN, MAX])
const MAX_WAIT = 8200;
// Let people take in the cards first: nothing flips before FIRST_MIN, and the
// first flips are spread out until FIRST_MAX.
const FIRST_MIN = 6000;
const FIRST_MAX = 14000;

// `paused` (optional): indexes of cards that must hold their photo for now (e.g. while hovered).
export function useFlipCards(pool: string[], count: number, paused?: RefObject<Set<number>>) {
  const [cards, setCards] = useState<FlipCard[]>(() =>
    Array.from({ length: count }, (_, i) => ({ a: pool[i % pool.length], b: pool[i % pool.length], turns: 0 }))
  );
  const flipRef = useRef<(i: number, now?: boolean) => void>(() => {});

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true;
    const timers: number[] = [];
    const busy = new Set<number>();
    // What each card currently shows, kept outside React state for picking.
    const showing = cards.map((c) => (c.turns % 2 ? c.b : c.a));

    const schedule = (i: number, first = false) => {
      if (still) return;
      window.clearTimeout(timers[i]);
      const wait = first
        ? FIRST_MIN + Math.random() * (FIRST_MAX - FIRST_MIN)
        : MIN_WAIT + Math.random() * (MAX_WAIT - MIN_WAIT);
      timers[i] = window.setTimeout(() => turn(i), wait);
    };

    const turn = (i: number, now = false) => {
      if (!alive || busy.has(i)) return;
      if (!now && paused?.current?.has(i)) return schedule(i); // held: try again later
      const used = new Set(showing);
      const avail = pool.filter((u) => !used.has(u));
      if (!avail.length) return schedule(i);
      const next = avail[Math.floor(Math.random() * avail.length)];
      showing[i] = next; // reserve it so no other card picks it meanwhile
      busy.add(i);
      const im = new Image();
      const go = () => {
        busy.delete(i);
        if (!alive) return;
        setCards((prev) =>
          prev.map((c, j) =>
            j !== i ? c : c.turns % 2 ? { a: next, b: c.b, turns: c.turns + 1 } : { a: c.a, b: next, turns: c.turns + 1 }
          )
        );
        schedule(i);
      };
      im.onload = go;
      im.onerror = go;
      im.src = next;
    };

    flipRef.current = (i: number) => turn(i, true);
    for (let i = 0; i < count; i++) schedule(i, true);
    return () => {
      alive = false;
      flipRef.current = () => {};
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, count]);

  const flip = useCallback((i: number) => flipRef.current(i), []);
  return { cards, flip };
}
