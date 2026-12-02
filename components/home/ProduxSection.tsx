import ProduxBanner from './ProduxBanner';
import WorkCarousel from './WorkCarousel';

// Produx: the title row (with arrows), then one sideways carousel, as in Shipped work:
// the studio banner first, then the testimonial cards, narrower and as tall as the
// banner. The banner leaves room for the first testimonial beside it in the column. Below it, how we worked, as two columns split by a hairline.

const POINTS = [
  {
    t: 'An embedded team, not an agency',
    d: 'Weekly reviews with founders and shared sprints with their engineers, so design never waited in a separate queue and stayed a step ahead of the build.',
  },
  {
    t: '8 designers, 17 clients, 6 sectors',
    d: 'I hired the team and grew each designer through reviews and growth plans. Together we took on 17 clients in about five years, and many kept coming back.',
  },
];

export default function ProduxSection({ testimonials }: { testimonials?: React.ReactNode }) {
  return (
    <section className="px" id="produx" data-nav="light">
      <div className="wrap">
        <WorkCarousel
          title={<h2 className="px-h2 px-title">Ran a design studio for 5 years.</h2>}
          sub={
            <p className="px-sub">
              Founded Produx for mid-stage startups, grew a team of 8 designers and owned every client relationship,
              keeping design a step ahead of engineering and clients coming back.
            </p>
          }
          label="Produx and what its clients said"
          item="slide"
          trackClass="px-track"
          align="start"
        >
          <figure className="px-photo">
            <ProduxBanner />
          </figure>
          {testimonials}
        </WorkCarousel>

        <div className="px-points">
          {POINTS.map((p, i) => (
            <div className="px-pt" key={i}>
              <b className="px-t">{p.t}</b>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
