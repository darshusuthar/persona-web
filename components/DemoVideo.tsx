'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// A silent screen recording in place of a screenshot: loops while it's in view, rests when
// scrolled away. The bar under it plays, pauses and moves through the recording; it sits below
// the picture so it never covers the product. Visitors who prefer less motion get the still.
export default function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // paused by the visitor, so scrolling must not restart it
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [len, setLen] = useState(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (v.duration) setLen(v.duration); // metadata can arrive before React does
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

  // timeupdate only fires about four times a second; follow each frame so the bar glides
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      if (ref.current) setAt(ref.current.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const seek = (t: number) => {
    if (ref.current) ref.current.currentTime = t;
    setAt(t);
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
        preload="metadata"
        onClick={toggle}
        onLoadedMetadata={(e) => setLen(e.currentTarget.duration)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="csb-demo-bar">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={playing ? 'M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z' : 'M5 2.8v10.4L13 8z'} fill="currentColor" />
          </svg>
        </button>
        <input
          type="range"
          min={0}
          max={len || 1}
          step={0.05}
          value={Math.min(at, len || 1)}
          disabled={!len}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Video timeline"
          aria-valuetext={`${clock(at)} of ${clock(len)}`}
          style={{ '--at': `${len ? (at / len) * 100 : 0}%` } as CSSProperties}
        />
        <span>{clock(at)} / {clock(len)}</span>
      </div>
    </div>
  );
}
