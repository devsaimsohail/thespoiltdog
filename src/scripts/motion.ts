// One place to register GSAP plugins and run page lifecycles.
// Core GSAP + SplitText are needed above the fold (loader, hero), so they're static.
// ScrollTrigger and Draggable are dynamic imports, fetched by the sections that need them.
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { getLenis } from './lenis';

gsap.registerPlugin(SplitText);

export { gsap, SplitText };

export type Cleanup = () => void;

const cleanups: Cleanup[] = [];
let bound = false;

function bind() {
  if (bound) return;
  bound = true;
  document.addEventListener('astro:before-swap', () => {
    cleanups.splice(0).forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.error(err);
      }
    });
  });
}

/** Run `init` on every page load (initial + view transitions); its cleanup runs before the next swap. */
export function onPage(init: () => Cleanup | void | Promise<Cleanup | void>) {
  bind();
  document.addEventListener('astro:page-load', async () => {
    const done = await init();
    if (typeof done === 'function') cleanups.push(done);
  });
}

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;
export const isWide = () => window.matchMedia('(min-width: 1024px)').matches;
export const isFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** expo.out ≈ cubic-bezier(.16,1,.3,1) */
export const EASE = 'expo.out';
/** the weighted "dropped onto the table" settle */
export const SETTLE = 'back.out(1.15)';

// ---------- lazy plugins ----------

type ST = typeof import('gsap/ScrollTrigger').ScrollTrigger;
let stP: Promise<ST> | null = null;

export function loadScrollTrigger(): Promise<ST> {
  if (!stP) {
    stP = import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const lenis = getLenis();
      if (lenis) lenis.on('scroll', ScrollTrigger.update);
      document.addEventListener('lenis:created', (e) => {
        (e as CustomEvent).detail.on('scroll', ScrollTrigger.update);
      });
      // fonts change line lengths: measure again once they're in
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return ScrollTrigger;
    });
  }
  return stP;
}

type DG = typeof import('gsap/Draggable').Draggable;
let dgP: Promise<DG> | null = null;

export function loadDraggable(): Promise<DG> {
  if (!dgP) {
    dgP = import('gsap/Draggable').then(({ Draggable }) => {
      gsap.registerPlugin(Draggable);
      return Draggable;
    });
  }
  return dgP;
}

/** Run `fn` once, when `el` first comes near the viewport. */
export function whenNear(el: Element, fn: () => void, rootMargin = '300px'): Cleanup {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { rootMargin },
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Reduced-motion replacement for scroll animation: a plain opacity fade. */
export function reducedFade(els: Element[]): Cleanup {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1';
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  els.forEach((el) => {
    el.classList.add('rm-fade');
    (el as HTMLElement).style.opacity = '0';
    io.observe(el);
  });
  return () => io.disconnect();
}
