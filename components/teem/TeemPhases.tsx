// The plan, on the teem.fit page: what was in scope for each phase, why in that order, and how
// it earns. TeemJourney follows, and tells how phase one came together.
import type { CSSProperties } from 'react';
import { Face, I, Ic } from './art';

const PHASES = [
  {
    tag: 'Phase 1',
    status: 'Built',
    title: 'Recruiters first',
    goal: 'Help a recruiter find the right designer, fast.',
    why: 'Recruiters only come if there are good profiles to see. That database couldn’t fill itself, so we built it before anything else.',
    scope: [
      [I.video, 'Assess designers on a recorded call'],
      [I.spark, 'AI agents that turn each call into a profile'],
      [I.filter, 'Filters that match a recruiter’s own criteria'],
      [I.lock, 'A paywall before any profile opens'],
    ],
    earns: 'Recruiters pay to open profiles.',
  },
  {
    tag: 'Phase 2',
    status: 'Planned',
    title: 'Designers next',
    goal: 'Give designers a reason to come back, and to pay.',
    why: 'By then recruiters are on board and already reaching out, so designers know the platform and have a reason to use it.',
    scope: [
      [I.user, 'Manage their own profile'],
      [I.report, 'See their latest assessment and report'],
      [I.again, 'Retake an assessment that didn’t go well'],
      [I.mentor, 'Mentorship from leaders in design'],
    ],
    earns: 'Designers pay for a premium plan: mentorship, and up to 3 assessments a year.',
  },
];

// a recruiter in the middle, designers circling them; the ones that match are locked
const ORBITS = [
  { r: 88, t: 70, spots: [[0, 1], [95, 0], [185, 1], [270, 0]] },
  { r: 164, t: 110, back: true, spots: [[12, 1], [60, 0], [118, 0], [165, 1], [205, 0], [262, 0], [318, 0]] },
  { r: 248, t: 160, spots: [[5, 0], [32, 0], [150, 0], [178, 0], [205, 0], [335, 0]] },
];
function RecruiterScene() {
  let n = 62;
  return (
    <div className="tp-scene" aria-hidden="true">
      {ORBITS.map((o) => <span key={o.r} className="tp-ring" style={{ '--r': `${o.r}px` } as CSSProperties} />)}
      {ORBITS.map((o) => (
        <div key={o.r} className={`tp-orbit${o.back ? ' back' : ''}`} style={{ '--r': `${o.r}px`, '--t': `${o.t}s` } as CSSProperties}>
          {o.spots.map(([a, hit]) => (
            <div key={a} className={`tp-spot ${hit ? 'hit' : 'dim'}`} style={{ '--a': `${a}deg` } as CSSProperties}>
              <span>
                <span className="tj-face">
                  <Face i={++n} />
                  {hit ? <i className="tj-badge"><Ic d={I.lock} /></i> : null}
                </span>
              </span>
            </div>
          ))}
        </div>
      ))}
      <div className="tp-hero recruiter"><span className="tj-face"><Face i={62} /></span></div>
    </div>
  );
}

// one designer in the middle, with what phase two gives them. [x, y] wide, then on phones
const GIVES = [
  { d: I.user, t: 'My profile', at: [-158, -48, -94, -78] },
  { d: I.report, t: 'My report', at: [-168, 42, -96, 70] },
  { d: I.again, t: 'New assessment', at: [158, -46, 76, -78] },
  { d: '', t: 'My mentor', at: [160, 44, 88, 70] },
];
function DesignerScene() {
  return (
    <div className="tp-scene" aria-hidden="true">
      {[88, 164, 248].map((r) => <span key={r} className="tp-ring" style={{ '--r': `${r}px` } as CSSProperties} />)}
      {GIVES.map((g, i) => (
        <div key={g.t} className="tp-float" style={{ '--x': `${g.at[0]}px`, '--y': `${g.at[1]}px`, '--mx': `${g.at[2]}px`, '--my': `${g.at[3]}px`, '--d': `${i * -1.3}s` } as CSSProperties}>
          <span className="tj-chip">{g.d ? <Ic d={g.d} /> : <span className="tj-face"><Face i={58} /></span>}{g.t}</span>
        </div>
      ))}
      <div className="tp-hero designer"><span className="tj-face"><Face i={35} /></span></div>
    </div>
  );
}

export default function TeemPhases() {
  return (
    <section className="tf-section" aria-labelledby="tp-plan">
      <div className="tf-cmp-head">
        <h2 className="tf-h2" id="tp-plan">Planned in two phases</h2>
        <p className="tf-cmp-sub">
          A hiring platform needs both recruiters and designers. Each side got its own phase, in the order that
          made sense for the business.
        </p>
      </div>
      <div className="tp-phases">
        {PHASES.map((p, i) => (
          <article className={`tp-phase${i ? ' next' : ''}`} key={p.tag}>
            {i ? <DesignerScene /> : <RecruiterScene />}
            <div className="tp-top">
              <span className="tp-k">{p.tag}</span>
              <span className="tp-status">{p.status}</span>
            </div>
            <h3>{p.title}</h3>
            <p className="tp-goal">{p.goal}</p>
            <div className="tp-row">
              <span className="tp-k">{i ? 'Why next' : 'Why first'}</span>
              <p>{p.why}</p>
            </div>
            <div className="tp-row">
              <span className="tp-k">In scope</span>
              <ul>
                {p.scope.map(([d, t]) => (
                  <li key={t}><i><Ic d={d} /></i>{t}</li>
                ))}
              </ul>
            </div>
            <div className="tp-earns">
              <i><Ic d={i ? I.star : I.open} /></i>
              <div>
                <span className="tp-k">How it earns</span>
                <p>{p.earns}</p>
              </div>
            </div>
          </article>
        ))}
        <span className="tp-then" aria-hidden="true"><Ic d={I.arrow} /></span>
      </div>
    </section>
  );
}
