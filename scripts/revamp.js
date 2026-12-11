/*
 * Home revamp runtime (kinetic-display motion register) — imported ONLY by blocks/revamp-*.
 * No other page loads it. It:
 *   - loads styles/revamp.css (tokens + shared revamp styles) before the first block shows,
 *   - boots Lenis smooth scrolling (scripts/vendor/lenis.min.js) unless motion is reduced,
 *   - drives the scroll motion: hero photo parallax, rising proof plate, section-head word
 *     wipes, staggered entrances, split-flap numerals and the footer wordmark wipe.
 * Reduced motion: nothing is hidden or moved; every element keeps its finished static state.
 * The footer wordmark is decoration added only when the page metadata sets Template: revamp.
 */
import { loadCSS, loadScript } from './aem.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const easeOut3 = (t) => 1 - (1 - t) ** 3;

const CONFIG = {
  parallax: { translate: 30, range: 0.8 },
  plate: { translate: 16, range: 0.8 },
  cards: {
    trigger: 0.92, range: 0.22, slide: 48, stagger: 0.08,
  },
  heads: { trigger: 0.95, range: 0.24, stagger: 0.08 },
  wordmark: { range: 0.6, clip: 80 },
};

const SS_MARK = '<svg viewBox="0 0 237 90" aria-hidden="true" focusable="false"><path fill="currentColor" d="M43.32 34.88C27.62 32.01 23.07 29.48 23.07 23.62C23.07 20.04 25.11 14.03 38.75 14.03C52.39 14.03 56.04 19.33 57.52 24.16H77.04C76.16 17.55 70.83 0 39.41 0C17.49 0 3.33 10.08 3.33 25.68C3.33 42.32 17.17 48.14 37.95 51.76C55.1 54.73 60.6 57.95 60.6 65.03C60.6 72.11 54.74 75.55 42.67 75.55C29.89 75.55 22.52 71.57 19.51 63.04H0C3.24 80.16 17.65 89.57 40.7 89.57C65.96 89.57 80.46 79.84 80.46 62.87C80.46 52.15 77.59 41.16 43.32 34.89V34.88Z"/><path fill="currentColor" d="M199.73 34.88C184.03 32.01 179.48 29.48 179.48 23.62C179.48 20.04 181.52 14.03 195.16 14.03C208.8 14.03 212.45 19.33 213.93 24.16H233.45C232.57 17.55 227.24 0 195.82 0C173.9 0 159.74 10.08 159.74 25.68C159.74 42.32 173.58 48.14 194.36 51.76C211.5 54.73 217.01 57.95 217.01 65.03C217.01 72.11 211.15 75.55 199.08 75.55C186.3 75.55 178.93 71.57 175.92 63.04H156.42C159.66 80.16 174.07 89.57 197.12 89.57C222.38 89.57 236.88 79.84 236.88 62.87C236.88 52.15 234.01 41.16 199.74 34.89L199.73 34.88Z"/><path fill="currentColor" d="M93.5601 83.95H146.71V72.41H93.5601V83.95Z"/><path fill="currentColor" d="M116.01 53.13C110.57 53.9 105.44 50.69 104.56 45.99C103.98 42.87 105.44 39.77 108.37 37.88L108.71 37.66L121.63 50.49C120.15 51.9 118.22 52.81 116.01 53.13ZM134.73 48.86V41.69H141.08V31.65H124.48V38.94L112.45 26.21C111.85 25.56 110.91 24.53 110.78 24.35C109.52 22.73 108.99 21.27 109.21 20.02C109.57 17.99 111.32 17.03 112.32 16.64C115.16 15.53 119.54 15.79 121.31 17.94C122.19 19 122.62 19.9 122.68 20.15L122.86 20.85L133.43 20.77L133.37 19.8C132.94 13.1 127.42 7.98002 119.63 7.06002C115.57 6.59002 105.6 6.28002 100.55 13.68C98.3601 16.88 97.7601 21.19 98.9801 24.94C99.4901 26.5 100.27 27.89 101.32 29.08C95.1 33.47 92.0801 40.55 93.4101 47.68C95.1301 56.87 103.78 63.75 113.99 64.06C114.23 64.07 114.46 64.07 114.7 64.07C115.81 64.07 116.93 63.99 118.03 63.84C122.47 63.2 126.48 61.37 129.64 58.52L133.54 62.39H147.12L134.73 48.86Z"/></svg>';

/** The S&S mark as inline SVG markup (decoration; blocks add their own accessible name). */
export function ssMarkSvg() {
  return SS_MARK;
}

let cssPromise;
let started = false;
let dirty = true;
let lenis;

/**
 * Wraps each word of an element's direct text nodes in span.rv-word (and an inner span when
 * `inner` is set). textContent is unchanged, so the authored element keeps its identity.
 * @param {Element} el the authored heading
 * @param {boolean} [inner] add an inner span (hero rise mask)
 */
export function splitWords(el, inner = false) {
  if (!el || el.dataset.rvSplit) return;
  el.dataset.rvSplit = '1';
  [...el.childNodes].forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
      const word = document.createElement('span');
      word.className = 'rv-word';
      if (inner) {
        const span = document.createElement('span');
        span.textContent = part;
        word.append(span);
      } else {
        word.textContent = part;
      }
      frag.append(word);
    });
    node.replaceWith(frag);
  });
}

/** Marks an element for a scroll-progress entrance (slide up + fade). */
export function markReveal(el) {
  if (el) el.dataset.rvAnim = '';
  dirty = true;
}

/** Marks a heading for the word-wipe reveal. */
export function markHead(el) {
  if (!el) return;
  splitWords(el);
  el.dataset.rvHead = '';
  dirty = true;
}

/** Split-flap numerals: cycles random digits, then settles on the authored value. */
const flipObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const el = entry.target;
    if (!entry.isIntersecting || el.dataset.rvFlipped) return;
    el.dataset.rvFlipped = '1';
    flipObserver.unobserve(el);
    const target = el.textContent;
    const total = 8 + Math.floor(Math.random() * 4);
    let i = 0;
    const flap = () => {
      if (i >= total) { el.textContent = target; return; }
      el.textContent = Array.from({ length: target.length }, () => Math.floor(Math.random() * 10)).join('');
      i += 1;
      setTimeout(flap, 60);
    };
    flap();
  });
}, { threshold: 0.5 });

/** Registers a numeral span for the split-flap effect (skipped under reduced motion). */
export function markFlip(el) {
  if (!el || reducedMotion() || !flipObserver) return;
  flipObserver.observe(el);
}

function reveal(items, cfg, vh, write) {
  items.forEach(({ el, top, idx }) => {
    const raw = (vh * cfg.trigger - top) / (vh * cfg.range);
    write(el, easeOut3(clamp(raw - idx * cfg.stagger, 0, 1)));
  });
}

function setAnim(el, p) {
  const y = (1 - p) * CONFIG.cards.slide;
  el.rvY = y;
  el.style.opacity = String(p);
  el.style.transform = p >= 1 ? '' : `translateY(${y}px)`;
}

function setWord(el, p) {
  el.style.clipPath = p >= 1 ? '' : `inset(0 ${(1 - p) * 100}% 0 0)`;
  el.style.transform = p >= 1 ? '' : `translateY(${(1 - p) * 110}%)`;
}

function update() {
  const vh = window.innerHeight;
  const sY = window.scrollY;
  const desktop = window.innerWidth > 767;

  // 1. writes that move layout: hero photo parallax + the rising proof plate
  const heroMedia = document.querySelector('.revamp-hero .hero-media');
  const plate = document.querySelector('main > .section.revamp-proof-container');
  const p1 = easeOut3(clamp(sY / (vh * CONFIG.parallax.range), 0, 1));
  const p2 = easeOut3(clamp(sY / (vh * CONFIG.plate.range), 0, 1));
  if (heroMedia) heroMedia.style.transform = desktop ? `translateY(${-p1 * CONFIG.parallax.translate}vh)` : '';
  if (plate) {
    plate.style.transform = desktop ? `translateY(${-p2 * CONFIG.plate.translate}vh)` : '';
    plate.style.marginBottom = desktop ? `${-p2 * CONFIG.plate.translate}vh` : '';
  }

  // 2. reads (one layout): entrance items grouped per section for the stagger
  const anims = [];
  const groups = new Map();
  document.querySelectorAll('main [data-rv-anim]').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return; // section not shown yet
    const key = el.closest('.section');
    const idx = groups.get(key) || 0;
    groups.set(key, idx + 1);
    anims.push({ el, top: r.top - (el.rvY || 0), idx: idx % 8 });
  });
  const words = [];
  document.querySelectorAll('main [data-rv-head]').forEach((head) => {
    const r = head.getBoundingClientRect();
    if (!r.width && !r.height) return;
    head.querySelectorAll('.rv-word').forEach((el, idx) => words.push({ el, top: r.top, idx }));
  });
  const mark = document.querySelector('body > footer .rv-wordmark');
  const markRect = mark ? mark.getBoundingClientRect() : null;

  // 3. writes
  reveal(anims, CONFIG.cards, vh, setAnim);
  reveal(words, CONFIG.heads, vh, setWord);
  if (mark && markRect.height) {
    // completes by the time the whole mark is on screen (it sits at the very end of the page)
    const range = Math.min(vh * CONFIG.wordmark.range, markRect.height);
    const p = easeOut3(clamp((vh - markRect.top) / range, 0, 1));
    mark.style.clipPath = p >= 1 ? '' : `inset(${(1 - p) * CONFIG.wordmark.clip}% 0 0 0)`;
  }
}

function loop(t) {
  if (lenis) lenis.raf(t);
  if (dirty) {
    dirty = false;
    update();
  }
  requestAnimationFrame(loop);
}

/** Appends the oversized S&S wordmark under the site footer (Template: revamp pages only). */
function addFooterWordmark() {
  const footer = document.querySelector('body > footer');
  if (!footer || !document.body.classList.contains('revamp')) return;
  const place = () => {
    if (footer.querySelector('.rv-wordmark-band')) return true;
    if (!footer.querySelector('.footer[data-block-status="loaded"]')) return false;
    const band = document.createElement('div');
    band.className = 'rv-wordmark-band';
    band.setAttribute('aria-hidden', 'true');
    const mark = document.createElement('div');
    mark.className = 'rv-wordmark';
    mark.innerHTML = SS_MARK;
    band.append(mark);
    footer.append(band);
    dirty = true;
    return true;
  };
  if (place()) return;
  const mo = new MutationObserver(() => { if (place()) mo.disconnect(); });
  mo.observe(footer, { subtree: true, childList: true, attributes: true });
}

function startMotion() {
  if (started) return;
  started = true;
  addFooterWordmark();
  if (reducedMotion()) return; // finished static state: nothing hidden, nothing moves
  const markDirty = () => { dirty = true; };
  window.addEventListener('scroll', markDirty, { passive: true });
  window.addEventListener('resize', markDirty, { passive: true });
  window.addEventListener('load', markDirty, { once: true });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(markDirty).observe(document.body);
  requestAnimationFrame(loop);
  loadScript(`${window.hlx.codeBasePath}/scripts/vendor/lenis.min.js`).then(() => {
    if (!window.Lenis || lenis) return;
    lenis = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      autoRaf: false,
      // the site header (menus, drawer) keeps native scrolling
      prevent: (node) => !!(node.closest && node.closest('header, [data-lenis-prevent]')),
    });
    lenis.on('scroll', markDirty);
  }).catch(() => { /* native scrolling */ });
}

/**
 * Loads the revamp stylesheet and starts the motion runtime (once per page).
 * Every revamp-* block awaits it, so the tokens exist before its section is shown.
 * @returns {Promise<void>}
 */
export function initRevamp() {
  if (!cssPromise) {
    cssPromise = loadCSS(`${window.hlx.codeBasePath}/styles/revamp.css`);
    startMotion();
  }
  dirty = true;
  return cssPromise;
}
