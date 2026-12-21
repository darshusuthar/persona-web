import type { CSSProperties, ReactNode } from 'react';
import { img } from '@/lib/media';

// How Aspora's products connect, drawn from  | Aspora product | What it does |
// Rows, in order: the three products (banking, remittance, gold), then the three ways into gold
// (home carousel, remittance journey, Gold tab). The screens are the real ones, with two parts drawn on top of the
// home: its carousel, which swipes from banking to a gold widget that differs by user, and its bottom navigation.
// Wide: a 1200 x 660 board sized in em, so it scales with its width. Narrow: the same parts, stacked.
export const isAsporaTable = (head: string[] = []) => head[0] === 'Aspora product';

const KEYS = ['bank', 'send', 'gold'];
const ICONS: ReactNode[] = [
  <path key="b" d="M4 9.5L12 5l8 4.5M5 19h14M7 10v7M12 10v7M17 10v7" />,
  <path key="s" d="M20 4L3.5 10.5l6.5 3 3 6.5zM20 4l-10 9.5" />,
  <path key="g" d="M8.5 8h7l2 5h-11zM4 13.5h7l1.5 5h-10zM13 13.5h7l1.5 5h-9" />,
];
const Icon = ({ i }: { i: number }) => (
  <span className="amap-ic">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg>
  </span>
);
// a ring over part of a screen, in % of the screen
const ring = (x: number, y: number, w: number, h: number): CSSProperties => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });

const VAULT = img('case-studies/aspora/vault__gold-home-no-sip-yet.webp');
const HOME = img('case-studies/aspora/nc_1.webp');

// What the carousel shows, in turn. Someone new to gold and someone who owns it get different widgets.
const Bank = () => <div className="amap-slide bank" style={{ backgroundImage: `url("${HOME}")` }} />;
// Laid out like the banking card next to it: label, balance, then a row with the next step.
const Gold = ({ grams, title, sub, cta }: { grams: string; title: string; sub: string; cta: string }) => (
  <div className="amap-slide">
    <div className="amap-gold">
      <div className="amap-gold-top">
        <span className="amap-gold-k"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20zM12 6.5c.6 3.3 2.2 4.9 5.500 5.500c-3.3.6-4.9 2.2-5.500 5.500c-.6-3.3-2.2-4.9-5.500-5.500c3.3-.6 4.9-2.2 5.500-5.500z" /></svg>Digital gold</span>
        <small>Gold balance</small>
        <b>{grams}</b>
        <div className="amap-vault" style={{ backgroundImage: `url("${VAULT}")` }} />
      </div>
      <div className="amap-gold-next">
        <span className="amap-gold-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">{ICONS[2]}</svg></span>
        <span><strong>{title}</strong><small>{sub}</small></span>
        <em>{cta} ›</em>
      </div>
    </div>
  </div>
);
const TABS: [string, string][] = [
  ['Home', 'M4 11l8-7 8 7v8.5h-5.5V14h-5v5.5H4z'],
  ['Bank', 'M4 9.5L12 5l8 4.5zM5 19h14M7.5 10v8M12 10v8M16.5 10v8'],
  ['Send', 'M20 4L3.5 10.5l6.5 3 3 6.5zM20 4l-10 9.5'],
  ['Gold', 'M14.5 4a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11zM8.5 9a5.5 5.5 0 1 0 6 8.5'],
  ['History', 'M12 4a8 8 0 1 0 8 8M12 8v4.5l3 1.5M20 4v4h-4'],
];

export function AsporaMap({ rows }: { rows: string[][] }) {
  const products = rows.slice(0, 3);
  const ways = rows.slice(3, 6);
  return (
    <div className="amap csb-breakout">
      <div className="amap-stage">
        <svg className="amap-lines" viewBox="0 0 1200 660" aria-hidden="true">
          <defs>
            <marker id="amap-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M2 1.5L8.5 5 2 8.5" />
            </marker>
          </defs>
          <path className="bank" d="M276 223H344" />
          <path className="send" d="M276 391H344" />
          <path className="gold" d="M276 552H344" />
          <path className="gold" d="M590 223H658" />
          <path className="gold" d="M590 391H658" />
          <path className="gold" d="M590 552H658" />
          <path className="gold" d="M884 223C922 223 896 391 938 391" />
          <path className="gold" d="M884 391H938" />
          <path className="gold" d="M884 552C922 552 896 391 938 391" />
        </svg>

        <div className="amap-col products">
          <span className="amap-k">Three products</span>
          {products.map(([name, what], i) => (
            <div key={name} className={`amap-card ${KEYS[i]}`}>
              <Icon i={i} />
              <div><strong>{name}</strong><span>{what}</span></div>
            </div>
          ))}
        </div>

        <div className="amap-col home">
          <span className="amap-k">One Aspora home</span>
          <div className="amap-screen">
            <img src={HOME} alt="Aspora home: a carousel with the NRE/NRO account and a gold widget, money transfer, and a bottom navigation with a Gold tab" loading="lazy" />
            <div className="amap-car" aria-hidden="true">
              <div className="amap-track">
                <Bank />
                <Gold grams="0 g" title="Buy your first gold" sub="Kept safe in the vault" cta="Buy now" />
                <Bank />
                <Gold grams="5.1233 g" title="Start a Gold SIP" sub="Buy a little every week" cta="Start now" />
                <Bank />
              </div>
            </div>
            <div className="amap-dots" aria-hidden="true"><span /><span /><span /></div>
            <div className="amap-tabs" aria-hidden="true">
              <div>
                {TABS.map(([name, d]) => (
                  <span key={name} className={name === 'Home' ? 'on' : undefined}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                    {name}
                  </span>
                ))}
              </div>
            </div>
            <i className="amap-swap" style={ring(3, 15.8, 94, 22.4)} />
            <i className="send" style={ring(3, 45, 94, 29.6)} />
            <i className="gold" style={ring(58.5, 87.2, 18.5, 8.4)} />
          </div>
        </div>

        <div className="amap-col cross">
          <span className="amap-k">Three ways into gold</span>
          {ways.map(([name, what]) => (
            <div key={name} className="amap-card gold"><div><strong>{name}</strong><span>{what}</span></div></div>
          ))}
        </div>

        <div className="amap-col vault">
          <span className="amap-k">Digital gold</span>
          <div className="amap-screen">
            <img src={VAULT} alt="Gold home, with Buy Gold and Start SIP" loading="lazy" />
            <i className="gold" style={ring(49.5, 66.3, 47, 8.5)} />
          </div>
        </div>
      </div>
      <p className="amap-foot">Remittance brings people back every month. The home and the transfer journey lead them to gold.</p>
    </div>
  );
}
