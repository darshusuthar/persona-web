'use client';
import { useRef, useState, type ReactNode } from 'react';

// A tray of phone screens that opens on its four most important ones. "See all states" at the bottom
// brings in the rest, in their original order and columns. The screens to hide carry .csb-extra.
export function ScreenGroup({ total, columns, className = '', children }: { total: number; columns: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toggle = () => {
    setOpen(!open);
    // closing removes rows above the button: bring the group back into view if its top has gone
    if (open) requestAnimationFrame(() => {
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  };
  return (
    <div ref={ref} className={`csb-gallery ${open ? columns : 'g4 few'} ${className}`.trim()}>
      {children}
      <button type="button" className="csb-more" onClick={toggle} aria-expanded={open}>
        {open ? 'Show fewer' : `See all ${total} states`}
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </button>
    </div>
  );
}
