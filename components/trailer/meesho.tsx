import { img } from '@/lib/media';
import { A, vars, type Trailer } from './types';
import { Caps, findingsScene, rt, shotPanelsScene, timeline, usersScene, type Finding } from './draw';

// The Meesho multi-supplier checkout trailer: the case study start to finish, told the
// same way as the ImpactCraft and Aspora ones (one idea at a time, every beat held for as
// long as it takes to read, see `rt` in draw.tsx). Every fact comes from the case study
// (Supabase blocks for slug "checkout" and lib/caseOverview.tsx) or its screenshots,
// including the usability-test notes (UT-Insights-1.png); keep them in step.

const S = (name: string) => img(`case-studies/meesho/${name}`);
const SHOT = {
  old: S('Old-Design-1.png'), // 1710 wide
  pdpIdeas: S('PDP-Explorations-1-1.png'), // 2290 wide
  cartIdeas: S('Cart-Ideas.png'), // 2290 wide
  pdp: S('VD-PDP.png'), // 2244 wide
  cart: S('VD-Cart-1.png'), // 1710 wide
  address: S('VD-Address.png'), // 1715 wide
  payment: S('VD-Payment.png'), // 2129 wide
};

/* ---------- 3 · one basket, three orders ---------- */

const BASKET = [
  ['Kurti', 'Supplier A'],
  ['Saree', 'Supplier B'],
  ['Earrings', 'Supplier C'],
];
const STEPS = ['Product', 'Buy now', 'Checkout'];
const SPLIT_CAPS = [
  'One real basket: three products, from three suppliers.',
  'The flow was built for one supplier, so it became three separate orders.',
  'Three checkouts, three shipping charges, three orders to track.',
];
const SPLIT_T = (() => {
  const tl = timeline(0.4 + rt('One basket. Three orders.') - 0.8);
  const c1 = tl.read(SPLIT_CAPS[0], 0.2);
  const c2 = tl.read(SPLIT_CAPS[1], 1);
  const rows = BASKET.map((_, i) => c2 + 0.3 + i * 1.1);
  const c3 = tl.read(SPLIT_CAPS[2], 1.3);
  return { c1, c2, rows, c3, end: tl.t };
})();

function splitGeo(tall: boolean) {
  if (!tall) {
    return {
      basket: BASKET.map((_, i) => ({ left: 90, top: 214 + i * 100, width: 250 })),
      chip: (i: number, j: number) => ({ left: 410 + j * 200, top: 222 + i * 100, width: 160 }),
      arrow: (i: number, j: number) => ({ left: 579 + j * 200, top: 236 + i * 100 }),
      cap: { x: 90, y: 590, w: 1100 },
    };
  }
  return {
    basket: BASKET.map((_, i) => ({ left: 40 + i * 220, top: 300, width: 200 })),
    chip: (i: number, j: number) => ({ left: 40 + j * 170, top: 480 + i * 130, width: 130 }),
    arrow: (i: number, j: number) => ({ left: 174 + j * 170, top: 497 + i * 130 }),
    cap: { x: 40, y: 1000, w: 640 },
  };
}

/* ---------- 6 · what we learned ---------- */

const LEARNED = [
  ['Speed', 'People want to buy fast, even with a cart for many suppliers.'],
  ['Clarity', 'Shipping charges have to read clearly once an order is split.'],
  ['Serviceability', 'Some products can’t reach every address. Guide people forward.'],
  ['Offers', 'Group offers by supplier, so they’re easy to understand.'],
  ['Margins', 'Entrepreneurs add a margin. Show how it spreads, simply.'],
];
const LEARN_T = (() => {
  const tl = timeline(1);
  const at = LEARNED.map(([w, l]) => tl.read(`${w} ${l}`, 0.7));
  return { at, end: tl.t };
})();

/* ---------- 8 · what usability testing changed (UT-Insights-1.png) ---------- */

const FINDINGS: Finding[] = [
  {
    heard: 'One person didn’t see the difference between Add to Cart and Buy Now, until she added one product.',
    did: 'A one-time coach mark explains each button to people landing after the update.',
  },
  {
    heard: 'Most people understood grouping by supplier, with a delivery fee for each.',
    did: 'Supplier groups stayed as the cart’s backbone, each with its own delivery line.',
  },
  {
    heard: 'Every tester understood the partly serviceable address.',
    did: 'We kept every case explicit: remove what can’t reach you, change address, or go back.',
  },
  {
    heard: 'A margin split people couldn’t edit was clear, but not much loved.',
    did: 'Margin stayed one simple add for the whole order, with its split across products shown.',
  },
];

export const MEESHO: Trailer = {
  cta: 'Watch a story instead',
  theme: 'pink',
  preload: Object.values(SHOT),
  scenes: [
    {
      id: 'open',
      label: 'Cold open',
      dur: 6.5,
      say: 'One basket, three orders. Meesho’s checkout was built for one supplier at a time.',
      render: () => (
        <>
          <A d={0.3} k="fade" className="tr-eyebrow">
            A case study by Darshan Suthar
          </A>
          <A d={1} k="blur" as="h2" className="tr-h tr-xl">
            One basket. <span className="tr-grad">Three orders.</span>
          </A>
          <A d={2.6} className="tr-p">
            Meesho’s checkout was built for one supplier at a time.
          </A>
        </>
      ),
    },
    usersScene({
      eyebrow: 'The users',
      titleText: 'Two kinds of shoppers.',
      title: (
        <>
          Two kinds of <span className="tr-grad">shoppers.</span>
        </>
      ),
      cards: [
        {
          name: 'Consumers',
          label: 'Want',
          text: 'To buy fast, the way Buy now already works.',
          cap: 'Consumers buy products for their own use.',
        },
        {
          name: 'Entrepreneurs',
          label: 'Need',
          text: 'Real images and reviews close at hand, to share before they sell.',
          cap: 'Entrepreneurs resell, adding their own margin on every order.',
        },
      ],
      outro: 'Meesho is trusted by more than 4 million entrepreneurs across India.',
    }),
    {
      id: 'split',
      label: 'The problem',
      dur: SPLIT_T.end + 0.3,
      say: `One basket, three orders. ${SPLIT_CAPS.join(' ')}`,
      render: ({ tall }) => {
        const g = splitGeo(tall);
        return (
          <>
            <div className="tr-head">
              <A d={0.2} k="fade" className="tr-eyebrow">
                Chapter 1 · The problem
              </A>
              <A d={0.4} as="h2" className="tr-h tr-hs">
                One basket. <span className="tr-grad">Three orders.</span>
              </A>
            </div>
            {BASKET.map(([item, sup], i) => (
              <A key={item} d={SPLIT_T.c1 + i * 0.35} k={tall ? 'up' : 'left'} className="tr-ord-item" style={g.basket[i]}>
                <b>{item}</b>
                <span>{sup}</span>
              </A>
            ))}
            {BASKET.map((_, i) => (
              <A key={i} d={SPLIT_T.rows[i]} k="fade" className="tr-layer">
                {[...STEPS, `Order ${i + 1}`].map((s, j) => (
                  <span key={s} className={`tr-ord-chip${j === 3 ? ' end' : ''}`} style={{ ...g.chip(i, j), ...vars({ '--w': `${SPLIT_T.c3}s` }) }}>
                    {s}
                  </span>
                ))}
                {[0, 1, 2].map((j) => (
                  <span key={j} className="tr-ord-arr" style={g.arrow(i, j)} aria-hidden="true">
                    →
                  </span>
                ))}
              </A>
            ))}
            <Caps
              x={g.cap.x}
              y={g.cap.y}
              w={g.cap.w}
              align="center"
              items={[
                { at: SPLIT_T.c1, until: SPLIT_T.c2, text: SPLIT_CAPS[0] },
                { at: SPLIT_T.c2, until: SPLIT_T.c3, text: SPLIT_CAPS[1] },
                { at: SPLIT_T.c3, until: 9999, text: SPLIT_CAPS[2], cls: 'warn' },
              ]}
            />
          </>
        );
      },
    },
    {
      id: 'catch',
      label: 'The catch',
      dur: 12,
      say: 'The catch: Buy now converted 30 percent better than the cart. So the fix had to add a cart without slowing Buy now down.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            The catch
          </A>
          <A d={0.5} as="h2" className="tr-h">
            Buy now converted <span className="tr-grad">30% better.</span>
          </A>
          <div className="tr-bars">
            <A d={1.6} k="fade" className="tr-barrow">
              <span className="tr-barlab">Cart</span>
              <div className="tr-bartrack">
                <span className="tr-barfill old" style={vars({ '--w': '60%', '--d': '1.9s' })} />
              </div>
              <b className="tr-rel" />
            </A>
            <A d={3} k="fade" className="tr-barrow">
              <span className="tr-barlab">Buy now</span>
              <div className="tr-bartrack">
                <span className="tr-barfill new" style={vars({ '--w': '78%', '--d': '3.3s' })} />
              </div>
              <A as="b" d={4.6} k="pop" className="tr-rel tr-grad">
                +30%
              </A>
            </A>
          </div>
          <A d={6} className="tr-p tr-small">
            So the fix had to add a cart, without slowing Buy now down.
          </A>
        </>
      ),
    },
    shotPanelsScene({
      id: 'old',
      label: 'The old flow',
      eyebrow: 'Before',
      panels: [
        {
          title: 'Built for one supplier per order.',
          src: SHOT.old,
          iw: 1710,
          crop: [51, 103, 1607, 735],
          spots: [
            { box: [212, 773, 193, 44], text: 'Add to Cart opened a sheet for this one product.' },
            { box: [881, 222, 359, 120], text: 'The cart held a single product, from a single supplier.' },
            { box: [1291, 256, 359, 214], text: 'Then address and payment. The next supplier meant starting again.' },
          ],
        },
      ],
      outro: { text: 'No cart could hold more than one supplier.', cls: 'warn' },
    }),
    {
      id: 'learned',
      label: 'Research',
      dur: LEARN_T.end + 0.3,
      say: `What we learned, from users and our own order data. ${LEARNED.map(([w, l]) => `${w}: ${l}`).join(' ')}`,
      render: () => (
        <>
          <div className="tr-head">
            <A d={0.2} k="fade" className="tr-eyebrow">
              Chapter 2 · What users and order data told us
            </A>
          </div>
          {LEARNED.map(([word, line], i) => {
            const lastOne = i === LEARNED.length - 1;
            return (
              <div key={word} className="tr-cyc" style={vars({ '--d': `${LEARN_T.at[i]}s`, '--e': lastOne ? '9999s' : `${LEARN_T.at[i + 1] - 0.45}s` })}>
                <b className="tr-cyc-word">{word}</b>
                <span className="tr-cyc-line">{line}</span>
              </div>
            );
          })}
          <div className="tr-dots">
            {LEARNED.map((_, i) => (
              <i key={i} style={vars({ '--d': `${LEARN_T.at[i]}s` })} />
            ))}
          </div>
        </>
      ),
    },
    shotPanelsScene({
      id: 'explore',
      label: 'Exploring every step',
      eyebrow: 'Chapter 3 · Exploring every step',
      panels: [
        {
          title: 'The product page: actions grouped by intent.',
          src: SHOT.pdpIdeas,
          iw: 2290,
          crop: [0, 0, 2290, 970],
          spots: [
            { box: [34, 103, 1180, 309], text: 'Nine action bars, compared side by side.' },
            { box: [847, 115, 362, 69], text: 'Share up front for entrepreneurs, then Add to Cart and Buy Now.' },
            { box: [1401, 126, 854, 836], text: 'Wishlist and Share: fixed on the page, or floating over it.' },
          ],
        },
        {
          title: 'The cart: grouped by supplier.',
          src: SHOT.cartIdeas,
          iw: 2290,
          crop: [46, 57, 1637, 1065],
          spots: [
            { box: [64, 309, 355, 30], text: 'Offers and delivery fees, grouped by supplier.' },
            { box: [469, 183, 360, 893], text: 'A wishlist as its own place, for decisions people put off.' },
            { box: [64, 957, 355, 62], text: 'Prices split into discounts and charges, to read at a glance.' },
          ],
        },
      ],
    }),
    findingsScene(FINDINGS, 'Usability tested with 11 users before launch'),
    shotPanelsScene({
      id: 'solution',
      label: 'The solution',
      eyebrow: 'Chapter 4 · The solution',
      panels: [
        {
          title: 'Add to Cart, or Buy Now.',
          src: SHOT.pdp,
          iw: 2244,
          crop: [45, 123, 1245, 797],
          spots: [
            { box: [67, 848, 341, 49], text: 'Two clear ways in: add to the cart, or buy right now.' },
            { box: [482, 669, 337, 162], text: 'Choose a return type, and see its price, before you commit.' },
          ],
        },
        {
          title: 'One cart, every supplier.',
          src: SHOT.cart,
          iw: 1710,
          crop: [872, 137, 778, 846],
          spots: [
            { box: [886, 410, 349, 34], text: 'Each supplier, with its own delivery fee.' },
            { box: [886, 624, 349, 43], text: 'A wishlist, right inside the cart.' },
            { box: [886, 834, 349, 41], text: 'Remove a product, and it waits in the wishlist.' },
            { box: [1291, 504, 359, 325], text: 'Bring it back with one tap.' },
          ],
        },
        {
          title: 'Every address case, covered.',
          src: SHOT.address,
          iw: 1715,
          crop: [875, 129, 780, 780],
          spots: [
            { box: [883, 334, 355, 137], text: 'An address that can’t be served is marked, not hidden.' },
            { box: [1290, 334, 360, 51], text: 'If only some products can reach you, it says which.' },
            { box: [1307, 820, 326, 41], text: 'Then you carry on with the rest.' },
          ],
        },
        {
          title: 'One clear margin.',
          src: SHOT.payment,
          iw: 2129,
          crop: [873, 852, 373, 543],
          spots: [
            { box: [884, 873, 351, 57], text: 'Reselling? One toggle.' },
            { box: [884, 941, 351, 124], text: 'One margin for the whole order, added to the final price.' },
            { box: [884, 1267, 351, 36], text: 'And the margin earned, spelled out before you pay.' },
          ],
        },
      ],
    }),
    {
      id: 'impact',
      label: 'Impact',
      dur: 8.5,
      say: 'Three months after launch, orders placed per day had grown 11 percent.',
      render: () => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Three months after launch
          </A>
          <b className="tr-count tr-grad tr-big" style={vars({ '--to': 11, '--d': '0.8s' })} />
          <A d={2.4} as="h2" className="tr-h tr-hs">
            growth in orders placed per day.
          </A>
        </>
      ),
    },
    {
      id: 'lesson',
      label: 'The lesson',
      dur: 9.5,
      say: 'What I took away: simplicity wins when it serves the same purpose. And when it comes to payment, be uncompromisingly clear.',
      render: () => (
        <>
          <A d={0.3} k="blur" as="blockquote" className="tr-voice">
            “Simplicity wins when it serves the same purpose. And when it comes to payment, be uncompromisingly clear.”
          </A>
          <A d={2.4} className="tr-by">
            <b>What I took away</b>
          </A>
        </>
      ),
    },
    {
      id: 'end',
      label: 'The end',
      dur: 5,
      say: 'One cart for many suppliers. Product designer, Meesho, 2022.',
      render: ({ replay, close }) => (
        <>
          <A d={0.2} k="fade" className="tr-eyebrow">
            Product Designer · Meesho · 2022
          </A>
          <A d={0.6} k="blur" as="h2" className="tr-h tr-xl">
            One cart for <span className="tr-grad">many suppliers.</span>
          </A>
          <A d={1.8} className="tr-end-cta">
            <button type="button" className="tr-btn pri" onClick={close}>
              Read the full story <span aria-hidden="true">↓</span>
            </button>
            <button type="button" className="tr-btn" onClick={replay}>
              <span aria-hidden="true">↺</span> Watch again
            </button>
          </A>
        </>
      ),
    },
  ],
};
