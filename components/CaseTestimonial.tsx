'use client';
import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/media';

// The closing testimonial video on a case study, after the takeaways. Keyed by slug;
// case studies without an entry show nothing.
//
// It starts playing by itself, without sound, once half of it is on screen (browsers
// don't allow sound before a click). "Play with sound" restarts it from the beginning
// with sound and the normal player controls. It pauses when scrolled away.
// Only the name and role sit below it: the video speaks for itself.
type Testimonial = { first: string; name: string; role: string; video: string; poster: string };

const TESTIMONIALS: Record<string, Testimonial> = {
  impactcraft: {
    first: 'Girish',
    name: 'Girish Phansalkar',
    role: 'Co-founder & CEO, ImpactCraft',
    video: img('testimonials/test-video-1.mp4'),
    poster: '/images/testimonials/girish-poster.jpg',
  },
  'gold-sip': {
    first: 'Ashutosh',
    name: 'Ashutosh Rungta',
    role: 'Product Head, Aspora',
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
      <div className="cs-testi-cap">
        <b>{t.name}</b>
        <span>{t.role}</span>
      </div>
    </div>
  );
}
