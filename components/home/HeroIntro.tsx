import { BRANDS, BrandLogo } from '@/lib/brands';
import HeroPhotos from './HeroPhotos';

// Feedback hero, centred: a small "I am Darshan Suthar" over a two-line story headline,
// a row of four photos that flip at random, then three columns that spell out the story
// (lead product designer, founder, host), each with its proof number,
// and the row of company logos under them.

const LOGOS = ['impactcraft', 'aspora', 'meesho', 'sensibull', 'teemfit'];

const FACTS = [
  {
    k: 'Lead product designer',
    n: '8+ years',
    d: 'Hands-on design for AI-powered B2B tools and consumer fintech at Sensibull, ImpactCraft, Meesho and Aspora. Hired, mentored and reviewed designers along the way.',
  },
  {
    k: 'Founder · teem.fit',
    n: '1,000+ designers',
    d: 'Took a hiring platform for designers from idea to launch, with 20+ hiring teams on board.',
  },
  {
    k: "Host · Darshan's Diary",
    n: '35+ leaders',
    d: 'Conversations with design and product leaders from teams like Razorpay, Pocket FM and smallcase, since 2024.',
  },
];

export default function HeroIntro() {
  return (
    <section className="hi" data-nav="light">
      <div className="hw-glow" aria-hidden="true">
        <span className="hw-glow-blob hw-glow-a" />
        <span className="hw-glow-blob hw-glow-b" />
        <span className="hw-glow-blob hw-glow-c" />
        <span className="hw-glow-blob hw-glow-d" />
        <span className="hw-glow-blob hw-glow-e" />
      </div>
      {/* a quiet resume download in the top-right corner, level with the nav */}
      <a className="hi-resume" href="/Darshan_Suthar_Resume.pdf" download="Darshan_Suthar_Resume.pdf">
        Resume
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" />
        </svg>
      </a>
      <div className="wrap">
        <div className="hi-text">
          <h1 className="hi-h">
            {/* .hi-name is where the loading screen's name lands (HomeLoader.tsx) */}
            <span className="hi-hello">
              I am <span className="hi-name">Darshan Suthar</span>
            </span>
            <span className="hi-story">Lead product designer, founder of teem.fit, and host of Darshan&apos;s Diary</span>
          </h1>
        </div>
        <HeroPhotos />
        <ul className="hi-facts">
          {FACTS.map((f) => (
            <li key={f.k}>
              <span className="hi-fk">{f.k}</span>
              <b className="hi-fn">{f.n}</b>
              <p className="hi-fd">{f.d}</p>
            </li>
          ))}
        </ul>
        <div className="hi-logos">
          <div className="hi-logos-row">
            {LOGOS.map((k) => (
              <BrandLogo key={k} b={BRANDS[k]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
