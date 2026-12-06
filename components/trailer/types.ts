import type { CSSProperties, ElementType, ReactNode } from 'react';
import { createElement } from 'react';

// A case study "trailer": a short, linear, film-like walk through the story, played
// scene by scene in a pop-up (CaseTrailer.tsx). Each scene is drawn on a fixed canvas
// (1280×720, or 720×1280 on tall screens) that is scaled to fit, like a video, and
// animates with CSS keyframes timed by `--d` (seconds after the scene starts).

export type Ctx = {
  tall: boolean; // portrait canvas (phones)
  replay: () => void;
  close: () => void;
};

export type Scene = {
  id: string;
  label: string; // shown on the progress bar
  dur: number; // seconds
  say: string; // what the scene says, for screen readers
  render: (c: Ctx) => ReactNode;
};

// preload: images to fetch as soon as it opens; theme: a colour set in app/trailer.css (purple by default)
export type Trailer = { cta: string; scenes: Scene[]; preload?: string[]; theme?: 'gold' | 'orange' | 'pink' };

type AProps = {
  d?: number; // delay in seconds
  k?: 'up' | 'blur' | 'fade' | 'pop' | 'left' | 'right' | 'grow';
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

// One animated element.
export function A({ d = 0, k = 'up', as = 'div', className = '', style, children }: AProps) {
  return createElement(
    as,
    { className: `tr-a tr-${k} ${className}`.trim(), style: { ['--d' as string]: `${d}s`, ...style } },
    children
  );
}

// Custom CSS properties on an element.
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
