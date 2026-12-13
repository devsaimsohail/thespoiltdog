import Lenis from 'lenis';
import { gsap } from 'gsap';

let lenis: Lenis | null = null;
let tick: ((time: number) => void) | null = null;

export const getLenis = () => lenis;

function navOffset() {
  return -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72) + 8;
}

function onAnchorClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
  if (!a) return;
  const id = a.getAttribute('href')!.slice(1);
  const target = id ? document.getElementById(id) : document.body;
  if (!target) return;
  e.preventDefault();
  history.pushState(null, '', id ? `#${id}` : location.pathname);
  if (lenis) {
    lenis.start();
    lenis.scrollTo(target, { offset: id ? navOffset() : 0, duration: 1.3, force: true });
  } else {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
  if (id) {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
}

export function startLenis() {
  window.addEventListener('click', onAnchorClick, { capture: true });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  if (lenis) return lenis;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  document.dispatchEvent(new CustomEvent('lenis:created', { detail: lenis }));
  return lenis;
}

export function stopLenis() {
  window.removeEventListener('click', onAnchorClick, { capture: true });
  if (tick) gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
  tick = null;
}
