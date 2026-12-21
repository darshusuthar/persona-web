'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { img } from '@/lib/media';
import { GIRISH_QUOTE } from '@/lib/quotes';

type T = {
  id: string | number;
  avatar_url: string | null;
  video_url: string | null;
  person_name?: string | null;
  company?: string | null;
  quote?: string | null;
};

// Testimonial cards, as slides in the Produx carousel (after the studio banner): a B2B/B2C
// tag and a Play link (when there's a video) along the top, the quote, then who said it at
// the bottom. Renders just the cards; the video player opens over the page.

// Names, roles and the one line from each video (transcribed from the testimonial videos;
// the CMS has older names/roles and no quotes yet); keyed by the CMS name.
const PEOPLE: Record<string, { name?: string; role: string; quote: string }> = {
  'Girish Phansalkar': {
    role: 'Co-founder',
    quote: GIRISH_QUOTE,
  },
  'Arun Amudhan': {
    role: 'Founder',
    quote: 'More than technical discussions, we had a lot of business discussions, and they were able to incorporate all of that into a great UX.',
  },
  Pradeep: {
    role: 'Founder',
    quote: 'Any mother who sees the app today loves it, and it stands out among the competition.',
  },
  Pashang: {
    role: 'Co-founder',
    quote: 'They went above and beyond simply creating an appealing design. Their designs make complex processes easy to navigate.',
  },
  'Ashutosh Rungta': {
    role: 'Product Head',
    quote: '',
  },
  'Kaitlin Guarino': {
    role: 'COO & Co-founder',
    quote: '',
  },
  'Madhura Bhattad': {
    name: 'Madhur Bhattad',
    role: 'Product Head',
    quote: 'They often went through multiple iterations to help balance business and user needs.',
  },
};

// Who each team builds for, shown as a tab on the card's top edge. Keyed by the CMS company name.
const KIND: Record<string, 'B2B' | 'B2C'> = {
  ImpactCraft: 'B2B',
  ImpacrCraft: 'B2B', // CMS spelling
  EasyGTM: 'B2B',
  KreditMind: 'B2B',
  StratosX: 'B2B',
  Aspora: 'B2C',
  Mumfy: 'B2C',
  SportsHedge: 'B2C',
};

// Each company's public website, linked from its name on the card. Keyed by the CMS company name.
// SportsHedge has no live site (the domain is parked), so it stays plain text.
const SITE: Record<string, string> = {
  ImpactCraft: 'https://impactcraft.ai/',
  ImpacrCraft: 'https://impactcraft.ai/', // CMS spelling
  EasyGTM: 'https://easygtm.com/',
  KreditMind: 'https://kreditmind.com/',
  StratosX: 'https://www.stratosx.ai/',
  Mumfy: 'https://mumfy.app/',
  Aspora: 'https://www.aspora.com/',
};

// Testimonials that live in code rather than the CMS.
const EXTRA: T[] = [
        {
          id: 'stratosx-kaitlin',
          person_name: 'Kaitlin Guarino',
          company: 'StratosX',
          avatar_url: '/images/testimonials/kaitlin-guarino.webp',
          video_url: null,
          // approved by Kaitlin
          quote:
            'Airline recovery is complex by nature. Darshan designed it as one ecosystem: predicting disruptions, running live operations and optimising after, as three modules we sell to airlines.',
        },
        {
          id: 'aspora-ashutosh',
          person_name: 'Ashutosh Rungta',
          company: 'Aspora',
          avatar_url: '/images/testimonials/ashutosh-aspora.jpg',
          // in Supabase Storage; the web-ready file is exports/testimonials/ashutosh-aspora.mp4
          video_url: img('testimonials/ashutosh-aspora.mp4'),
          // from his video at 2:43, fillers trimmed
          quote:
            'A lot of users, including my close friends and family, use all the Aspora products, and they’ve repeatedly called out gold as the best design we have.',
        },
];

// The order the cards appear in, by company (CMS spelling included). Aspora sits right after StratosX;
// anything not listed goes after these, in CMS order.
const ORDER = ['StratosX', 'Aspora', 'ImpactCraft', 'EasyGTM', 'KreditMind', 'Mumfy', 'SportsHedge'];
const rank = (company?: string | null) => {
  const i = ORDER.indexOf(company === 'ImpacrCraft' ? 'ImpactCraft' : (company ?? ''));
  return i === -1 ? ORDER.length : i;
};

// A small video chip: a dark round play icon (reads as a clip at a glance) and the length,
// read from the video's metadata so it never goes stale.
function PlayChip({ src, onPlay, label }: { src: string; onPlay: () => void; label: string }) {
  const [len, setLen] = useState<string | null>(null);
  useEffect(() => {
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => {
      const s = Math.round(v.duration);
      if (Number.isFinite(s) && s > 0) setLen(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);
      v.removeAttribute('src');
    };
    v.src = src;
    return () => {
      v.onloadedmetadata = null;
      v.removeAttribute('src');
    };
  }, [src]);
  return (
    <button className="tq-play" onClick={onPlay} aria-label={label}>
      <span className="tq-play-ic" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M5.5 3.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1l-7-4.4a.6.6 0 0 0-.9.5z" fill="currentColor" />
        </svg>
      </span>
      {len ? <span className="tq-play-len">{len}</span> : null}
    </button>
  );
}

export default function TestimonialQuotes({ items: cms }: { items: T[] }) {
  const items = [...(cms ?? []), ...EXTRA]
    .map((t, i) => ({ t, i }))
    .sort((a, b) => rank(a.t.company) - rank(b.t.company) || a.i - b.i)
    .map(({ t }) => t);
  const [video, setVideo] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = video ? 'hidden' : '';
  }, [video]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setVideo(null);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, []);

  if (!items?.length) return null;

  return (
    <>
      {items.map((t) => (
        <figure
          className={`tq-card${KIND[t.company ?? ''] ? ` k-${KIND[t.company ?? ''].toLowerCase()}` : ''}`}
          key={t.id}
        >
          {/* top row: B2B/B2C on the left, Play (when there's a video) on the right */}
          <div className="tq-top">
            {KIND[t.company ?? ''] ? <span className="tq-kind">{KIND[t.company ?? '']}</span> : <span />}
            {t.video_url ? (
              <PlayChip
                src={t.video_url}
                onPlay={() => setVideo(t.video_url)}
                label={`Play video from ${PEOPLE[t.person_name ?? '']?.name ?? t.person_name}`}
              />
            ) : null}
          </div>
          {/* quote from the CMS, else the line taken from the video; no placeholder on the live site */}
          {t.quote || PEOPLE[t.person_name ?? '']?.quote ? (
            <blockquote>{`“${t.quote || PEOPLE[t.person_name ?? '']?.quote}”`}</blockquote>
          ) : null}
          <figcaption>
            <span
              className="tq-av"
              style={{ backgroundImage: t.avatar_url ? `url(${t.avatar_url})` : undefined }}
              aria-hidden="true"
            >
              {t.avatar_url ? null : (PEOPLE[t.person_name ?? '']?.name ?? t.person_name ?? '?').charAt(0)}
            </span>
            <span className="tq-who">
              <b>{PEOPLE[t.person_name ?? '']?.name ?? t.person_name}</b>
              <span>
                {PEOPLE[t.person_name ?? '']?.role}
                {PEOPLE[t.person_name ?? '']?.role && t.company ? ', ' : null}
                {t.company && SITE[t.company] ? (
                  <a className="tq-co" href={SITE[t.company]} target="_blank" rel="noopener noreferrer">
                    {t.company === 'ImpacrCraft' ? 'ImpactCraft' : t.company}
                  </a>
                ) : (
                  t.company
                )}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}

      {/* the player opens over the whole page, so it lives on <body>, not in the carousel */}
      {mounted
        ? createPortal(
            <div className={`vid-modal${video ? ' open' : ''}`} aria-hidden={!video}>
              <div className="vid-backdrop" onClick={() => setVideo(null)} />
              <div className="vid-frame">
                <button className="vid-close" onClick={() => setVideo(null)} aria-label="Close video">
                  ✕
                </button>
                <div className="vid-embed">
                  {video && <video src={video} controls autoPlay playsInline preload="metadata" />}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
