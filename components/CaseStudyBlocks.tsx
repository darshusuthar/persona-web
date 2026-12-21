import type { CSSProperties, ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import MdImage from '@/components/MdImage';
import DemoVideo from '@/components/DemoVideo';
import EmotionJourney, { canPlot } from '@/components/EmotionJourney';
import KeyDecisions, { isDecisionsTable } from '@/components/KeyDecisions';
import PriorityMap, { isPriorityTable } from '@/components/PriorityMap';
import { DirectionBlend, isBlendTable } from './DirectionBlend';
import { AutoTabs } from '@/components/AutoTabs';
import { ScreenGroup } from '@/components/ScreenGroup';
import { AsporaMap, isAsporaTable } from '@/components/AsporaMap';
import { Goals, IntentBars, ProblemBoard, isGoalsTable, isIntentTable, isProblemTable } from '@/components/GoldSignals';
import { ResearchCohort, ResearchLearnt, isCohortTable, isLearntTable } from '@/components/ResearchCohort';
import { PageNeeds, isNeedsTable } from '@/components/PageNeeds';
import { ResearchPeople, ResearchRoles, ResearchSteps, isPeopleTable, isRolesTable, isStepsTable } from '@/components/ResearchMap';
import type {
  Block,
  DecisionBlock,
  GalleryBlock,
  InsightBlock,
  GalleryItem,
  TextBlock,
} from '@/lib/blocks';

// Renders case-study blocks with the long-form case study layout:
// a 712px reading column, 860px boards, 1112px phone trays.
//
// Blocks are grouped into <section>s the same way a hand-written page would be:
// every Text block opens a new section (unless it directly follows Stats or
// Cards, which belong to the text above them). Wide trays, boards and quotes
// sit between sections. Spacing then falls out of normal margin collapsing.

// Some tables are drawn as visuals, told apart by their headings: the emotional journey graph,
// who was interviewed, the research steps, the prioritisation map, and the key design decisions. Every other table stays a table.
type Hast = { type: string; tagName?: string; value?: string; children?: Hast[] };
const textOf = (n: Hast): string => n.value ?? (n.children ?? []).map(textOf).join('');
const find = (n: Hast, tag: string): Hast[] =>
  (n.children ?? []).flatMap((c) => (c.tagName === tag ? [c] : find(c, tag)));
function MdTable({ node, children }: { node?: unknown; children?: ReactNode }) {
  const [head, ...rows] = find(node as Hast, 'tr').map((r) =>
    (r.children ?? []).filter((c) => c.tagName === 'th' || c.tagName === 'td').map((c) => textOf(c).trim())
  );
  if (head?.[0] === 'Stage' && /felt/i.test(head[1] ?? '') && canPlot(rows)) return <EmotionJourney rows={rows} />;
  if (isPeopleTable(head, rows)) return <ResearchPeople head={head} rows={rows} />;
  if (isPriorityTable(head, rows)) return <PriorityMap rows={rows} />;
  if (isDecisionsTable(head)) return <KeyDecisions rows={rows} />;
  if (isStepsTable(head)) return <ResearchSteps rows={rows} />;
  if (isNeedsTable(head)) return <PageNeeds rows={rows} />;
  if (isAsporaTable(head)) return <AsporaMap rows={rows} />;
  if (isProblemTable(head)) return <ProblemBoard rows={rows} />;
  if (isGoalsTable(head)) return <Goals rows={rows} />;
  if (isCohortTable(head)) return <ResearchCohort rows={rows} />;
  if (isLearntTable(head)) return <ResearchLearnt head={head} rows={rows} />;
  if (isIntentTable(head)) return <IntentBars rows={rows} />;
  if (isBlendTable(head)) return <DirectionBlend rows={rows} />;
  if (isRolesTable(head)) return <ResearchRoles head={head} rows={rows} />;
  return <table>{children}</table>;
}

// `pill` goes at the end of the heading, on its line.
const md = (s: string, pill?: ReactNode) => (
  <ReactMarkdown
    remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
    components={{ img: MdImage, table: MdTable, ...(pill ? { h3: ({ children }) => <h3>{children} {pill}</h3> } : {}) }}
  >
    {s || ''}
  </ReactMarkdown>
);

// Inline-only markdown (bold, italic, links) for captions and short fields.
export const inline = (s: string) => (
  <ReactMarkdown
    allowedElements={['strong', 'em', 'a', 'code', 'del', 'br']}
    unwrapDisallowed
  >
    {s || ''}
  </ReactMarkdown>
);

const plain = (s: string) => (s || '').replace(/[*_`~]/g, '').trim();

const cols = (n: number) => `g${Math.min(5, Math.max(1, Number(n) || 1))}`;

// Very long screens are trimmed to a phone's height. These ones share the same top half, so their
// preview starts lower, at the card that differs (distance from the top, in % of the width). They load
// straight away: shifted up inside an empty frame, a lazy image is never seen, so it would never load.
const PREVIEW_FROM: [RegExp, number][] = [[/\/aspora\/nh_\d/, 190]];

function Phone({ item, extra }: { item: GalleryItem; extra?: boolean }) {
  if (!item?.url) return null;
  const from = PREVIEW_FROM.find(([re]) => re.test(item.url))?.[1];
  return (
    <figure className={`csb-phone${extra ? ' csb-extra' : ''}`}>
      <span className={`csb-frame${from ? ' mid' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.url} alt={plain(item.caption)} loading={from ? 'eager' : 'lazy'} style={from ? { marginTop: `-${from}cqw` } : undefined} />
      </span>
      {item.caption ? <figcaption>{inline(item.caption)}</figcaption> : null}
    </figure>
  );
}

function Gallery({ items, columns, className = '', keys }: { items: GalleryItem[]; columns: number; className?: string; keys?: number[] }) {
  if (keys && (items || []).length > keys.length) {
    return (
      <ScreenGroup total={items.length} columns={cols(columns)} className={className}>
        {items.map((it, i) => <Phone item={it} extra={!keys.includes(i)} key={i} />)}
      </ScreenGroup>
    );
  }
  return (
    <div className={`csb-gallery ${cols(columns)} ${className}`.trim()}>
      {(items || []).map((it, i) => (
        <Phone item={it} key={i} />
      ))}
    </div>
  );
}

export function Banner({ block }: { block: GalleryBlock }) {
  return (
    <div className="csb-banner">
      {(block.items || []).map((it, i) =>
        it?.url ? (
          <figure className="csb-phone" key={i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.url} alt={plain(it.caption)} />
          </figure>
        ) : null
      )}
    </div>
  );
}

function Text({ b }: { b: TextBlock }) {
  const pill = b.tag ? <span className={`csb-tag ${b.tone || ''}`.trim()}>{b.tag}</span> : null;
  const titled = /^###\s/.test(b.markdown || '');
  return (
    <div
      className={`csb-text${b.style === 'intro' ? ' csb-intro' : ''}${b.tag ? ' has-tag' : ''}`}
    >
      {titled ? null : pill}
      <div className="csb-md">{md(b.markdown, titled ? pill : null)}</div>
    </div>
  );
}

function Decision({ b, first }: { b: DecisionBlock; first: boolean }) {
  const hasDuo = !!(b.aBody || b.bBody);
  const items = (b.items || []).filter((x) => x?.url);
  const n = Number(b.columns) || 1;
  // the two sides, stacked beside the screen we shipped (above it on phones)
  const duo = hasDuo ? (
    <div className="csb-duo">
      <div>
        {b.aLabel ? <b>{b.aLabel}</b> : null}
        {inline(b.aBody)}
      </div>
      <div>
        {b.bLabel ? <b>{b.bLabel}</b> : null}
        {inline(b.bBody)}
      </div>
    </div>
  ) : null;
  return (
    <div className={`csb-decision${first ? ' first' : ''}`}>
      {b.kicker ? <span className="csb-kicker">{b.kicker}</span> : null}
      {b.title ? <h3>{b.title}</h3> : null}
      {b.markdown ? <div className="csb-md">{md(b.markdown)}</div> : null}
      {hasDuo && items.length === 1 ? (
        <div className="csb-side">
          {duo}
          <Gallery items={items} columns={1} />
        </div>
      ) : (
        <>
          {duo}
          {items.length > 0 ? (
            <Gallery items={items} columns={n} className={n > 1 ? 'csb-tray csb-breakout' : ''} />
          ) : null}
        </>
      )}
      {b.call ? <div className="csb-call">{inline(b.call)}</div> : null}
    </div>
  );
}

function Insight({ b }: { b: InsightBlock }) {
  return (
    <aside className="csb-insight" aria-label="User research insight">
      <div className="csb-insight-head">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8 8 0 0 1-11.6 7.1L3 20.5l1.9-6.3A8 8 0 1 1 21 11.5Z" />
        </svg>
        <span>User research</span>
        {b.label ? <em>{b.label}</em> : null}
      </div>
      {b.heard ? <p className="csb-insight-heard">{inline(b.heard)}</p> : null}
    </aside>
  );
}

function Embed({ src, title }: { src: string; title: string }) {
  return (
    <div className="tb-embed">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}

function toEmbedSrc(raw: string): string | null {
  const url = (raw || '').trim();
  if (!url) return null;
  let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (m) return `https://www.youtube.com/embed/${m[1]}`;
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return `https://player.vimeo.com/video/${m[1]}`;
  m = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (m) return `https://www.loom.com/embed/${m[1]}`;
  if (/figma\.com\/(file|proto|design|board)\//.test(url)) {
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  }
  return null;
}

// Blocks that sit between sections rather than inside the text column.
function isBreakout(b: Block) {
  return (
    b.type === 'tabs' ||
    (b.type === 'gallery' && b.layout !== 'plain') ||
    (b.type === 'image' && (b.style === 'board' || b.style === 'xboard')) ||
    b.type === 'quote'
  );
}

function renderInSection(b: Block, prev: Block | undefined, key: string | number): ReactNode {
  switch (b.type) {
    case 'text':
      return <Text b={b} key={key} />;
    case 'stats':
      return (
        <div key={key}>
          <div className="csb-stats">
            {(b.items || []).map((s, i) => (
              <div className="csb-stat" key={i}>
                <div className={`n${s.bad ? ' bad' : ''}`}>{s.value}</div>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
          {b.source ? <p className="csb-src">{b.source}</p> : null}
        </div>
      );
    case 'cards':
      return (
        <div className="csb-waves" key={key}>
          {(b.items || []).map((c, i) => (
            <div key={i}>
              <b>{c.title}</b>
              {inline(c.body)}
            </div>
          ))}
        </div>
      );
    case 'decision':
      return (
        <Decision b={b} first={prev?.type !== 'decision' && prev?.type !== 'insight'} key={key} />
      );
    case 'insight':
      return <Insight b={b} key={key} />;
    case 'gallery':
      return <Gallery items={b.items} columns={b.columns} key={key} />;
    case 'image':
      if (!b.url) return null;
      return (
        <figure className="csb-figure" key={key}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.url} alt={plain(b.caption)} loading="lazy" />
          {b.caption ? <figcaption>{inline(b.caption)}</figcaption> : null}
        </figure>
      );
    case 'video': {
      const src = toEmbedSrc(b.url);
      return src ? <Embed src={src} title="Video" key={key} /> : null;
    }
    case 'embed': {
      if (b.html && /<iframe|<blockquote|<div/i.test(b.html)) {
        return <div className="tb-embed-raw" key={key} dangerouslySetInnerHTML={{ __html: b.html }} />;
      }
      const src = toEmbedSrc(b.url) || b.url;
      return src ? <Embed src={src} title="Embedded content" key={key} /> : null;
    }
    default:
      return null;
  }
}

function renderBreakout(b: Block, key: string | number, style?: CSSProperties): ReactNode {
  if (b.type === 'tabs') {
    const tabs = b.tabs.map((t) => ({
      label: t.label,
      panel: t.blocks.map((x) =>
        x.type === 'gallery' ? (
          <Gallery items={x.items} columns={x.columns} className="csb-tray" keys={x.key} key={x.id} />
        ) : x.type === 'text' ? <Text b={x} key={x.id} /> : null
      ),
    }));
    return (
      <div className="csb-xwide csb-reveal" key={key} style={style}>
        <AutoTabs tabs={tabs} label={b.label} />
      </div>
    );
  }
  if (b.type === 'gallery') {
    if (b.layout === 'banner') return <Banner block={b} key={key} />;
    return (
      <div className="csb-xwide csb-reveal" key={key} style={style}>
        <Gallery items={b.items} columns={b.columns} className="csb-tray" keys={b.key} />
      </div>
    );
  }
  if (b.type === 'image') {
    return (
      <figure className={`${b.style === 'xboard' ? 'csb-xwide' : 'csb-wide'} csb-reveal`} key={key} style={style}>
        {b.video ? (
          <DemoVideo src={b.video} poster={b.url} label={plain(b.caption)} />
        ) : (
          <div className={`csb-board${b.pan ? ' pan' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.url} alt={plain(b.caption)} loading="lazy" />
          </div>
        )}
        {b.caption ? <figcaption>{inline(b.caption)}</figcaption> : null}
      </figure>
    );
  }
  if (b.type === 'quote') {
    return (
      <div className="csb-quote csb-reveal" key={key} style={style}>
        <p>{b.text}</p>
        {b.note ? <span>{b.note}</span> : null}
      </div>
    );
  }
  return null;
}

type Group =
  | { kind: 'section'; id?: string; blocks: Block[] }
  | { kind: 'breakout'; block: Block };

function group(blocks: Block[]): Group[] {
  const out: Group[] = [];
  let cur: Extract<Group, { kind: 'section' }> | null = null;
  blocks.forEach((b, i) => {
    if (!b) return;
    if (isBreakout(b)) {
      out.push({ kind: 'breakout', block: b });
      cur = null;
      return;
    }
    const prev = blocks[i - 1];
    const continues = prev && (prev.type === 'stats' || prev.type === 'cards');
    if (!cur || (b.type === 'text' && !continues)) {
      cur = { kind: 'section', blocks: [], id: b.type === 'text' ? b.anchor || undefined : undefined };
      out.push(cur);
    }
    cur.blocks.push(b);
  });
  return out;
}

export function sectionNav(blocks: Block[]) {
  return blocks
    .filter((b): b is TextBlock => b?.type === 'text' && !!b.nav && !!b.anchor)
    .map((b) => ({ id: b.anchor as string, label: b.nav as string, hideMobile: !!b.navHideMobile }));
}

// Space between neighbouring groups, decided by what they are:
//  - a new chapter (## heading) gets the big break,
//  - screens, boards and research notes sit close to the text they belong to,
//  - sub-sections inside a chapter get a medium gap.
const GAP = { chapter: 110, quote: 72, attach: 32, stack: 24, sub: 64 };

const isChapter = (g?: Group) =>
  g?.kind === 'section' && g.blocks[0]?.type === 'text' && /^##\s/.test(g.blocks[0].markdown || '');
const isInsightOnly = (g?: Group) =>
  g?.kind === 'section' && g.blocks.every((b) => b.type === 'insight');
const isQuote = (g?: Group) => g?.kind === 'breakout' && g.block.type === 'quote';

function gapBefore(prev: Group | undefined, cur: Group): number {
  if (!prev) return 0;
  if (isChapter(cur)) return GAP.chapter;
  if (isQuote(cur) || isQuote(prev)) return GAP.quote;
  if (cur.kind === 'breakout') return prev.kind === 'breakout' ? GAP.stack : GAP.attach;
  if (isInsightOnly(cur)) return GAP.attach; // a research note belongs to the work above it
  return GAP.sub;
}

export default function CaseStudyBlocks({ blocks }: { blocks: Block[] }) {
  const groups = group(blocks || []);
  return (
    <div className="csb">
      {groups.map((g, gi) => {
        const style = { marginTop: gapBefore(groups[gi - 1], g) };
        if (g.kind === 'breakout') return renderBreakout(g.block, gi, style);
        return (
          <section className="csb-sec csb-reveal" id={g.id} key={gi} style={style}>
            {g.blocks.map((b, i) => renderInSection(b, g.blocks[i - 1], b.id || i))}
          </section>
        );
      })}
    </div>
  );
}
