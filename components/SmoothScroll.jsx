'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Distance from the top of the viewport a section heading should settle at:
 *  the real nav height plus breathing room, measured rather than hardcoded. */
function topGap() {
  const nav = document.querySelector('.nav');
  return (nav ? nav.getBoundingClientRect().height : 74) + 28;
}

/** Land the section's *heading* under the nav. Scrolling to the section box
 *  itself leaves the title stranded below its own large top padding.
 *  `.anchor` markers resolve to themselves (they sit directly above a heading). */
function anchorTarget(el) {
  if (el.classList.contains('anchor')) return el;
  return el.querySelector('.head, .page-head') || el;
}

function resolve(hash) {
  if (!hash || hash.length < 2) return null;
  try { return document.querySelector(hash); } catch { return null; }
}

function jumpToHash(hash, immediate) {
  const el = resolve(hash);
  if (!el) return false;
  // Always resolve to an absolute document Y. Passing the element to Lenis makes
  // it use offsetTop, which is relative to the nearest positioned ancestor
  // (.band is position:relative) and lands tens of pixels off.
  const target = anchorTarget(el);
  const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - topGap());
  const lenis = window.__lenis;
  if (lenis) lenis.scrollTo(y, { immediate });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
  return true;
}

/** Jump, then re-assert: fonts, lazy images and pinned sections keep shifting
 *  layout above the target well past first paint. */
function settleToHash(hash, timers, isCancelled) {
  if (isCancelled() || !resolve(hash)) return;
  jumpToHash(hash, false);
  [500, 1000, 1700, 2600].forEach((d) => timers.push(setTimeout(() => {
    if (isCancelled()) return;
    const el = resolve(hash);
    if (!el) return;
    const got = anchorTarget(el).getBoundingClientRect().top;
    if (Math.abs(got - topGap()) > 6) jumpToHash(hash, true);
  }, d)));
}

/** Mounts once: wires Lenis smooth scroll into GSAP's ticker so ScrollTrigger and
 *  Lenis agree on scroll position, and handles anchor links and hash landings. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis;
    let rafHandler;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      rafHandler = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(rafHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, location.href);
      // only intercept same-page hashes; let Next handle cross-route navigation
      if (url.pathname !== location.pathname || !url.hash) return;
      if (!resolve(url.hash)) return;
      e.preventDefault();
      history.replaceState(null, '', url.hash);
      jumpToHash(url.hash, false);
    };
    document.addEventListener('click', onClick);

    // hash-only changes (back/forward, pasted URL) do not re-run the route effect
    const onHashChange = () => {
      const timers = [];
      settleToHash(location.hash, timers, () => false);
    };
    addEventListener('hashchange', onHashChange);

    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('hashchange', onHashChange);
      if (lenis) {
        gsap.ticker.remove(rafHandler);
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  // Arriving on a route with a hash, e.g. /services#build from the home page.
  useEffect(() => {
    const hash = location.hash;
    if (!hash || hash.length < 2) return;
    let cancelled = false;
    const timers = [];
    const isCancelled = () => cancelled;
    const run = () => settleToHash(hash, timers, isCancelled);

    timers.push(setTimeout(run, 180));
    if (document.readyState !== 'complete') addEventListener('load', run, { once: true });

    return () => { cancelled = true; timers.forEach(clearTimeout); removeEventListener('load', run); };
  }, [pathname]);

  return null;
}
