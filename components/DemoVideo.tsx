'use client';
import { useEffect, useRef, useState } from 'react';

// A silent screen recording in place of a screenshot: loops while it's in view, rests when
// scrolled away, and can be paused. Visitors who prefer less motion get the still and a play button.
export default function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // paused by the visitor, so scrolling must not restart it
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="csb-demo">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d={playing ? 'M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z' : 'M5 2.8v10.4L13 8z'} fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
