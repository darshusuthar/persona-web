'use client';
import { useEffect, useRef } from 'react';
import { img } from '@/lib/media';

// The founder section (teem.fit), told as you scroll: the title and subtitle fade in
// at the top of the section while the closed laptop rises from below with them. Seen
// straight on, at eye level, like Apple's product shots. Only once the section pins
// (title held at the top) does the lid lift, showing the top of the teem.fit home page;
// once it's fully open, the page scrolls down to its footer as you scroll. "Prove it
// once" and the two buttons follow under the laptop.
//
// Screen: public/images/teem-fit/teem-fit-screen.jpg, a full-page capture of
// www.teem.fit (1440px wide, top to footer).

const SCREEN = '/images/teem-fit/teem-fit-screen.jpg';

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2);

const Mark = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.5 18.5c1.4-2.2 3.3-3.2 5.5-3.2s4.1 1 5.5 3.2" />
  </svg>
);

export default function FounderSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Scroll progress → CSS variables on the track:
  // --a title fades in, --b the laptop comes up with it, --c lid opens,
  // --d the screen scrolls down the page once the lid is open.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      track.classList.add('still');
      ['--a', '--b', '--c', '--d'].forEach((k) => track.style.setProperty(k, '1'));
      track.parentElement?.style.setProperty('--k', '1');
      return;
    }
    // The stage is a full screen tall; measure the empty space under the open laptop
    // so the pitch below can tuck up into it (--gap).
    const stage = track.firstElementChild as HTMLElement | null;
    const mac = stage?.querySelector<HTMLElement>('.fdl-mac');
    const measure = () => {
      if (!stage || !mac) return;
      const bottom = mac.offsetTop + mac.offsetHeight + mac.offsetWidth * 0.05; // base + feet below the hinge
      track.parentElement?.style.setProperty('--gap', `${Math.max(0, stage.clientHeight - bottom)}px`);
    };
    measure();
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const enter = clamp(1 - r.top / vh); // 0 as the track's top reaches the bottom of the screen, 1 at the top
      const t = clamp(-r.top / Math.max(1, r.height - vh)); // progress while the stage is pinned
      // as the section scrolls in, the page turns from white to black and the title
      // from black to white (--k, on the whole section, so the pitch below stays dark)
      track.parentElement?.style.setProperty('--k', ease(clamp((enter - 0.3) / 0.45)).toFixed(4));
      // the title and the closed laptop arrive together, as the section scrolls in
      track.style.setProperty('--a', clamp((enter - 0.3) / 0.45).toFixed(4));
      track.style.setProperty('--b', ease(clamp((enter - 0.3) / 0.6)).toFixed(4));
      // the lid starts opening as soon as the section pins
      track.style.setProperty('--c', ease(clamp((t - 0.02) / 0.38)).toFixed(4));
      // the page scrolls at an even pace, starting at its very top
      track.style.setProperty('--d', clamp((t - 0.44) / 0.52).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="fd fdl" id="founder" data-nav="light">
      <div className="fdl-track" ref={trackRef}>
        <div className="fdl-stage">
          <div className="wrap fdl-head">
            <h2 className="fd-h2">Built teem.fit from scratch.</h2>
            <p className="fd-sub">
              A hiring platform for designers. I took it from idea to launch myself, with an extended tech team.
            </p>
          </div>

          <div className="fdl-mac" aria-hidden="true">
            <div className="fdl-mac-3d">
              {/* lid: hinged at the bottom; stacked layers give it thickness */}
              <div className="fdl-lid">
                <div className="fdl-lid-front">
                  <span className="fdl-cam" />
                  <div className="fdl-screen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="fdl-shot" src={SCREEN} alt="" />
                    <span className="fdl-glare" />
                  </div>
                </div>
                <div className="fdl-lid-back">
                  <Mark size={36} />
                </div>
                {/* the lid's thickness, as stacked layers of its rounded shape */}
                {[1, 2, 3, 4, 5, 6, 7].map((k) => (
                  <span key={k} className="fdl-lid-s" style={{ ['--k' as string]: k }} />
                ))}
                <span className="fdl-lid-edge" />
              </div>
              {/* base: its front face, as far forward as the closed lid reaches */}
              <div className="fdl-base">
                <span className="fdl-notch" />
                <span className="fdl-foot l" />
                <span className="fdl-foot r" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap fdl-after">
        <div className="fdl-pitch">
          <div className="fd-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fd-logo" src={img('teem-fit/teem-fit%20logo.png')} alt="teem.fit" />
          </div>
          <h3 className="fd-h3">
            Prove it once.
            <span className="fd-h3-sub">Get seen by every team.</span>
          </h3>
        </div>
        <div className="fdl-pitch">
          <p className="fd-desc">
            India&apos;s biggest home for pre-assessed designers: <b>1,000+ designers</b>, <b>20+ clients</b>, one ranked
            shortlist, so no one repeats the work.
          </p>
          <div className="fd-cta">
            <a className="fd-btn pri" href="/teem-fit">
              Read the 0 to 1 case study <span className="ar">→</span>
            </a>
            <a className="fd-btn ghost" href="https://www.teem.fit" target="_blank" rel="noopener">
              Visit teem.fit ↗
            </a>
          </div>
        </div>
        {/* "How I built it" steps hidden for now: <TeemStory /> */}
      </div>
    </section>
  );
}
