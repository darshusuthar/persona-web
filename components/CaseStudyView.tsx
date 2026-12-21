import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ReactMarkdown from 'react-markdown';
import MdImage from '@/components/MdImage';
import CaseStudyBlocks, { Banner, sectionNav } from '@/components/CaseStudyBlocks';
import CaseStudyEnhancer from '@/components/CaseStudyEnhancer';
import CaseTestimonial from '@/components/CaseTestimonial';
import CaseTrailer from '@/components/trailer/CaseTrailer';
import type { Block, GalleryBlock } from '@/lib/blocks';
import { OVERVIEW, COPY_FIXES, BLOCK_SWAPS, BLOCKS_AFTER, BLOCKS_HIDDEN, BLOCK_TABS, DECISION_SUBTEXT, GROUP_KEYS } from '@/lib/caseOverview';
import { BRANDS } from '@/lib/brands';
import '@/app/work/case-study.css';
import '@/app/feedback.css';

// Feedback version: simplify dense lines in the CMS text without touching the database.
function fix<T>(v: T): T {
  if (typeof v === 'string') return COPY_FIXES.reduce((t, [a, b]) => t.split(a).join(b), v as string) as T;
  if (Array.isArray(v)) return v.map(fix) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fix(x)])) as T;
  return v;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CaseStudyView({ c: raw }: { c: Record<string, any> }) {
  const c = fix(raw);
  const o = OVERVIEW[c.slug as string];
  const cms = (Array.isArray(c.blocks) ? (c.blocks as Block[]) : []).map((b): Block => {
    const id = b?.id ?? '';
    if (b?.type === 'decision' && DECISION_SUBTEXT[id]) return { ...b, call: '', markdown: DECISION_SUBTEXT[id] };
    if (b?.type === 'gallery' && GROUP_KEYS[id]) return { ...b, key: GROUP_KEYS[id] };
    return b;
  });
  const allBlocks: Block[] = cms.flatMap((b) => {
    const id = b?.id ?? '', after = BLOCKS_AFTER[id];
    if (BLOCKS_HIDDEN.has(id)) return [];
    const set = BLOCK_TABS.find((t) => t.tabs.some((x) => x.ids.includes(id)));
    if (set) {
      if (set.tabs[0].ids[0] !== id) return [];
      const tabs = set.tabs.map((t) => ({
        label: t.label,
        // the tabs say it already, so the "Descoped" pills go
        blocks: cms.filter((x) => t.ids.includes(x?.id)).map((x) => (x.type === 'text' ? { ...x, tag: '' } : x)),
      }));
      return [{ id: set.id, type: 'tabs' as const, label: set.label, tabs }];
    }
    return [BLOCK_SWAPS[id] ?? b, ...(after ?? [])];
  });
  // A "banner" gallery is shown in the header, in place of the cover image.
  const banner = allBlocks.find(
    (b): b is GalleryBlock => b?.type === 'gallery' && b.layout === 'banner'
  );
  const blocks = allBlocks.filter((b) => b !== banner);
  const useBlocks = blocks.length > 0;
  const nav = useBlocks ? sectionNav(blocks) : [];

  return (
    <>
      <Nav back />
      {/* a very soft wash of the product's colour fades down from the top of the header, and scrolls away with it */}
      <header
        className={`cs-hero${o ? ' cs-tint' : ''}`}
        style={o ? ({ ['--accent' as string]: BRANDS[o.brand]?.color } as React.CSSProperties) : undefined}
      >
        <div className="wrap">
          {c.eyebrow ? <p className="cs-eyebrow">{c.eyebrow}</p> : null}
          <h1>{c.title}</h1>
          {c.lead ? <p className="lead">{c.lead}</p> : null}
          {/* "Watch the story" trailer, only for case studies that have one */}
          <CaseTrailer slug={c.slug} />
          <div className="cs-meta">
            {c.year ? <div className="m"><b>Date</b><span>{c.year}</span></div> : null}
            {o?.role || c.role ? <div className="m"><b>Role</b><span>{o?.role || c.role}</span></div> : null}
            {c.tools ? <div className="m"><b>{c.tools_label || 'Tools'}</b><span>{c.tools}</span></div> : null}
            {o?.site ? (
              <div className="m">
                <b>Company</b>
                <span>
                  <a className="cs-site" href={o.site.href} target="_blank" rel="noopener noreferrer">
                    {o.site.label} <span aria-hidden="true">↗</span>
                  </a>
                </span>
              </div>
            ) : null}
          </div>
          {o ? (
            // the whole story at a glance, the same three cards on every case study
            <div className="cs-brief">
              <div><b>Problem</b><strong>{o.problem.title}</strong><p>{o.problem.text}</p></div>
              <div><b>Solution</b><strong>{o.solution.title}</strong><p>{o.solution.text}</p></div>
              <div className="res"><b>Result</b><strong>{o.result.title}</strong><p>{o.result.text}</p></div>
            </div>
          ) : null}
        </div>
        {banner ? (
          <Banner block={banner} />
        ) : c.cover_url && !o?.noCover ? (
          <div className="cs-banner">
            <img src={c.cover_url} alt={c.title} />
          </div>
        ) : null}
      </header>
      <article className={`cs-body${useBlocks ? ' csb-on' : ''}`}>
        {useBlocks ? (
          <CaseStudyBlocks blocks={blocks} />
        ) : (
          <ReactMarkdown components={{ img: MdImage }}>{c.body || ''}</ReactMarkdown>
        )}
        {/* closing client video, only for case studies that have one */}
        <CaseTestimonial slug={c.slug} />
        <div className="cs-links"><a href="/">← Back to home</a></div>
      </article>
      {useBlocks ? <CaseStudyEnhancer nav={nav} /> : null}
      <Footer />
    </>
  );
}
