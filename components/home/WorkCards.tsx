import Link from 'next/link';
import { BRANDS, BrandLogo } from '@/lib/brands';
import { OVERVIEW, CARD_ORDER } from '@/lib/caseOverview';
import WorkCarousel from './WorkCarousel';

type Row = { slug: string; cover_url: string | null };

// Feedback cards: a real screenshot, the logo in colour, the sector, an impact-story
// title with the result underneath, and a footer with my role and "Read more".
// The cards sit in a sideways carousel (WorkCarousel.tsx), which also draws the title row.
export default function WorkCards({ rows }: { rows: Row[] }) {
  const cover = Object.fromEntries(rows.map((r) => [r.slug, r.cover_url]));
  return (
    <WorkCarousel
      title={<h2 className="px-h2 wk-title-h">Shipped work</h2>}
      sub={<p className="px-sub">A few products from fintech, commerce and SaaS, and the difference they made.</p>}
    >
      {CARD_ORDER.map((slug) => {
        const o = OVERVIEW[slug];
        const src = o.cover ?? cover[slug];
        return (
          <Link className="wk-card" href={`/work/${slug}`} key={slug}>
            <span
              className={`wk-shot${o.shot ? ' fit' : ''}${o.shot?.multiply ? ' mul' : ''}`}
              style={o.shot ? ({ background: o.shot.bg, padding: o.shot.pad } as React.CSSProperties) : undefined}
            >
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src as string} alt="" loading="lazy" />
              ) : null}
            </span>
            <span className="wk-body">
              <span className="wk-head">
                <BrandLogo b={BRANDS[o.brand]} scale={1.1} />
                <span className="wk-role">{o.role}</span>
              </span>
              <span className="wk-title">{o.card}</span>
              <span className="wk-impact">{o.cardImpact}</span>
              <span className="wk-foot">
                <span className="wk-meta">
                  {o.sector}
                  <i aria-hidden="true">|</i>
                  {o.when}
                </span>
                <span className="wk-go">
                  Read more
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3.5L10.5 8 6 12.5" />
                  </svg>
                </span>
              </span>
            </span>
          </Link>
        );
      })}
    </WorkCarousel>
  );
}
