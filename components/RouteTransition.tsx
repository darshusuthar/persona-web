'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

// Intercepts clicks on internal links and fades the current page out before
// navigating, then fades the new page in once the URL has changed. Renders nothing.
//
// The fade-in can't rely on app/template.tsx alone: Next.js only re-mounts the
// root template when the top-level segment changes, so /thoughts → /thoughts/x
// kept the page invisible. Watching the pathname covers every depth.
//
// On a slow connection the next page can take seconds to arrive. The page must never
// sit blank meanwhile, or come back as if the click did nothing:
// - internal links are prefetched as soon as a pointer or finger lands on them, so
//   the next page is usually ready by the time the click finishes;
// - if it still isn't there after SLOW_MS, the current page comes back, dimmed, with
//   a loading bar along the top (html.route-wait);
// - if it isn't there after HARD_MS, the browser loads it the ordinary way.
const LEAVING = 'route-leaving';
const WAIT = 'route-wait';
const FADE_MS = 180;
const SLOW_MS = 700;
const HARD_MS = 8000;
let timers: number[] = [];

const clearTimers = () => {
  timers.forEach((t) => window.clearTimeout(t));
  timers = [];
};

// The internal URL a link points to, or null for anything we shouldn't take over.
function internalUrl(anchor: HTMLAnchorElement): URL | null {
  const href = anchor.getAttribute('href');
  const target = anchor.getAttribute('target');
  if (!href || anchor.hasAttribute('download')) return null;
  if (target && target !== '_self') return null;
  if (/^(https?:)?\/\//i.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#'))
    return null;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  // Same page (incl. hash-only change): let it behave normally.
  if (url.pathname === window.location.pathname && url.search === window.location.search) return null;
  return url;
}

export default function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();

  // New URL is in place: clear the fade-out and replay the fade-in.
  useEffect(() => {
    const html = document.documentElement;
    clearTimers();
    if (!html.classList.contains(LEAVING) && !html.classList.contains(WAIT)) return;
    html.classList.remove(LEAVING, WAIT);
    const wrap = document.querySelector<HTMLElement>('.route-fade');
    if (wrap) {
      wrap.style.animation = 'none';
      void wrap.offsetWidth; // restart the CSS animation
      wrap.style.animation = '';
    }
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const html = document.documentElement;

    // Warm the next page as soon as someone shows intent (hover, touch, keyboard focus).
    const prefetched = new Set<string>();
    const onIntent = (e: Event) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a');
      if (!anchor) return;
      const url = internalUrl(anchor);
      if (!url) return;
      const key = url.pathname + url.search;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      router.prefetch(key);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.('a');
      if (!anchor) return;
      const url = internalUrl(anchor);
      if (!url) return;

      // Take over navigation so we can fade out first.
      e.preventDefault();
      e.stopImmediatePropagation();

      const dest = url.pathname + url.search + url.hash;
      const go = () => router.push(dest);
      // the URL has changed (a change of query alone doesn't re-run the pathname effect)
      const arrived = () => window.location.pathname + window.location.search === url.pathname + url.search;
      const settle = () => {
        clearTimers();
        html.classList.remove(LEAVING, WAIT);
      };
      clearTimers();
      if (reduce) {
        go();
      } else {
        html.classList.remove(WAIT);
        html.classList.add(LEAVING);
        timers.push(window.setTimeout(go, FADE_MS));
        // Still waiting: bring the page back, dimmed, with a loading bar.
        timers.push(
          window.setTimeout(() => {
            if (arrived()) return settle();
            html.classList.add(WAIT);
            html.classList.remove(LEAVING);
          }, SLOW_MS)
        );
      }
      // Never strand anyone: if the client-side navigation stalls, load the page outright.
      timers.push(window.setTimeout(() => (arrived() ? settle() : window.location.assign(url.href)), HARD_MS));
    };

    // Coming back from the browser's back/forward cache: never restore a faded page.
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      clearTimers();
      html.classList.remove(LEAVING, WAIT);
    };

    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('touchstart', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('touchstart', onIntent);
      document.removeEventListener('focusin', onIntent);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onShow);
    };
  }, [router]);

  return null;
}
