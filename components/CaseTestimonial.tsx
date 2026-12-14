'use client';
import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/media';

// The closing testimonial video on a case study, after the takeaways. Keyed by slug;
// case studies without an entry show nothing.
//
// It starts playing by itself, without sound, once half of it is on screen (browsers
// don't allow sound before a click). "Play with sound" restarts it from the beginning
// with sound and the normal player controls. It pauses when scrolled away.
// Quotes are from the videos, with fillers trimmed.
type Testimonial = { first: string; name: string; role: string; quote: string; video: string; poster: string };

const TESTIMONIALS: Record<string, Testimonial> = {
  impactcraft: {
    first: 'Girish',
    name: 'Girish Phansalkar',
    role: 'Co-founder & CEO, ImpactCraft',
    quote: 'It never felt like we were working with an extended team. It felt like we were working with our own team members.',
    video: img('testimonials/test-video-1.mp4'),
    poster: '/images/testimonials/girish-poster.jpg',
  },
  'gold-sip': {
    first: 'Ashutosh',
    name: 'Ashutosh Rungta',
    role: 'Product Head, Aspora',
    quote:
      'A lot of users, including my close friends and family, use all the Aspora products, and they’ve repeatedly called out gold as the best design we have.',
    video: img('testimonials/ashutosh-aspora.mp4'),
    poster: '/images/testimonials/ashutosh-poster.jpg',
  },
};

export default function CaseTestimonial({ slug }: { slug: string }) {
  const t = TESTIMONIALS[slug];
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        // only the silent preview starts by itself; with sound on, the visitor is in control
        else if (!sound && !still) v.play().catch(() => {});
      },
      { threshold: 0.5 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [sound]);

  if (!t) return null;

  const playWithSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setSound(true);
    v.focus({ preventScroll: true });
  };

  return (
    <div className="cs-testi csb-xwide" role="group" aria-labelledby="cs-testi-h">
      <h2 id="cs-testi-h">Hear it from {t.first}</h2>
      <div className="cs-testi-frame">
        <video
          ref={ref}
          src={t.video}
          poster={t.poster}
          muted={!sound}
          loop={!sound}
          controls={sound}
          playsInline
          preload="none"
          tabIndex={sound ? 0 : -1}
          aria-label={`Video testimonial from ${t.name}, ${t.role}`}
          onError={() => setFailed(true)}
        />
        {sound || failed ? null : (
          <button type="button" className="cs-testi-play" onClick={playWithSound}>
            <span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 3.4v9.2a.6.6 0 0 0 .9.5l7.4-4.6a.6.6 0 0 0 0-1L5.9 2.9a.6.6 0 0 0-.9.5z" fill="currentColor" />
              </svg>
              Play with sound
            </span>
          </button>
        )}
      </div>
      <figure className="cs-testi-cap">
        <blockquote>“{t.quote}”</blockquote>
        <figcaption>
          <b>{t.name}</b>
          <span>{t.role}</span>
        </figcaption>
      </figure>
    </div>
  );
}
