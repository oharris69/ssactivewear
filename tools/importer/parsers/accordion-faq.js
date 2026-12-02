/* eslint-disable */
/* global WebImporter */
/**
 * Parser: accordion-faq
 * Source: optional intro (h2 + text) followed by items whose question is a
 * `.accordion-header` (or <summary>/<button>/[data-bs-toggle]) and whose answer is
 * everything after the header inside the item.
 * Output: optional intro row (one cell, padded), then one row per item: [question] [answer].
 * Inline badges (span.rm_bg-*, e.g. "RECOMMENDED") become <code>.
 */
// [page path, catalog selector, option class] from the site catalog
const VARIANTS = [
  ["/about/sustainability/compliance","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9",null],
  ["/about/sustainability/corporate-responsibility","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9",null],
  ["/about/sustainability/responsible-products","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9",null],
  ["/catalogs","#res_mod > div > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9",null],
  ["/embellishmentsolutions","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9",null],
  ["/helpcenter","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9",null],
  ["/helpcenter/contact-us","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9",null],
  ["/helpcenter/inventoryreservations","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9",null],
  ["/welcometossactivewear","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9",null],
  ["/marketing/edi","#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9","red-light"],
];

/* ---------- shared content helpers (self-contained per parser) ---------- */
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'INPUT', 'TEMPLATE', 'LINK', 'META']);
const INLINE_TAGS = new Set(['A', 'SPAN', 'STRONG', 'B', 'EM', 'I', 'U', 'BR', 'SUP', 'SUB', 'SMALL', 'CODE', 'MARK', 'ABBR', 'LABEL', 'S', 'DEL', 'INS', 'TIME', 'FONT']);
const KEEP_BLOCK_TAGS = new Set(['P', 'UL', 'OL', 'TABLE', 'BLOCKQUOTE', 'PRE', 'HR']);

function imgSrc(img) {
  return img.getAttribute('data-src') || img.getAttribute('src') || '';
}

function makeImg(document, src, alt) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt || '';
  return img;
}

/** Trim leading/trailing whitespace inside an element. */
function trimEdges(el) {
  el.normalize();
  const texts = [];
  const walk = (n) => n.childNodes.forEach((c) => { if (c.nodeType === 3) texts.push(c); else if (c.nodeType === 1) walk(c); });
  walk(el);
  if (!texts.length) return;
  texts.forEach((t) => { t.textContent = t.textContent.replace(/\s+/g, ' '); });
  texts[0].textContent = texts[0].textContent.replace(/^\s+/, '');
  for (let i = texts.length - 1; i >= 0; i -= 1) {
    texts[i].textContent = texts[i].textContent.replace(/\s+$/, '');
    if (texts[i].textContent) break;
  }
}

/** Clone a node, dropping svg/script/input and fixing lazy image sources. */
function cleanClone(node) {
  const clone = node.cloneNode(true);
  clone.querySelectorAll && clone.querySelectorAll('svg, script, style, noscript, input, template').forEach((n) => n.remove());
  const imgs = clone.tagName === 'IMG' ? [clone] : [...(clone.querySelectorAll ? clone.querySelectorAll('img') : [])];
  imgs.forEach((img) => {
    const src = imgSrc(img);
    if (src) img.setAttribute('src', src);
    img.removeAttribute('srcset');
    img.removeAttribute('data-src');
  });
  const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll('*')] : [];
  all.forEach((n) => {
    ['class', 'style', 'id', 'tabindex', 'aria-labelledby', 'data-option-value'].forEach((a) => n.removeAttribute && n.removeAttribute(a));
  });
  all.filter((n) => n.tagName === 'A').forEach(trimEdges);
  return clone;
}

function headingLevel(el) {
  const m = /^H([1-6])$/.exec(el.tagName);
  if (m) return +m[1];
  const c = [...(el.classList || [])].find((k) => /^rm_h[1-6]$/.test(k));
  return c ? +c.slice(-1) : 0;
}

function bgImage(el, document) {
  const style = el.getAttribute && el.getAttribute('style');
  const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
  return m ? makeImg(document, m[1], '') : null;
}

function isInlineOnly(node) {
  return [...node.childNodes].every((c) => {
    if (c.nodeType === 3 || c.nodeType === 8) return true;
    if (c.nodeType !== 1) return true;
    if (SKIP_TAGS.has(c.tagName.toUpperCase())) return true;
    if (c.tagName === 'IMG' || c.tagName === 'PICTURE') return false;
    if (!INLINE_TAGS.has(c.tagName)) return false;
    if (headingLevel(c)) return false;
    return isInlineOnly(c);
  });
}

/**
 * Convert arbitrary utility-class markup into clean authorable elements
 * (headings, paragraphs, lists, images, links). Text, links and images are kept.
 */
function toContent(root, document, out = []) {
  let inline = [];
  const flush = () => {
    if (!inline.length) return;
    const p = document.createElement('p');
    inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone(n) : n.cloneNode(true)));
    if (p.textContent.trim() || p.querySelector('img')) {
      trimEdges(p);
      out.push(p);
    }
    inline = [];
  };
  [...root.childNodes].forEach((node) => {
    if (node.nodeType === 3) {
      if (node.textContent.trim()) inline.push(node);
      else if (inline.length) inline.push(node);
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toUpperCase();
    if (SKIP_TAGS.has(tag)) return;
    const level = headingLevel(node);
    if (level) {
      flush();
      if (!node.textContent.trim()) return;
      if (/^H[1-6]$/.test(tag) || isInlineOnly(node)) {
        const h = document.createElement(`h${level}`);
        [...cleanClone(node).childNodes].forEach((c) => h.append(c));
        out.push(h);
      } else {
        toContent(node, document, out);
      }
      return;
    }
    if (tag === 'IMG') {
      flush();
      const src = imgSrc(node);
      if (src) out.push(makeImg(document, src, node.getAttribute('alt')));
      return;
    }
    if (tag === 'PICTURE') {
      flush();
      const img = node.querySelector('img');
      if (img && imgSrc(img)) out.push(makeImg(document, imgSrc(img), img.getAttribute('alt')));
      return;
    }
    if (tag === 'IFRAME') {
      flush();
      const src = node.getAttribute('src') || node.getAttribute('data-src');
      if (src) {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.href = src;
        a.textContent = src;
        p.append(a);
        out.push(p);
      }
      return;
    }
    if (tag === 'BUTTON') {
      flush();
      const t = node.textContent.replace(/\s+/g, ' ').trim();
      if (t) {
        const p = document.createElement('p');
        p.textContent = t;
        out.push(p);
      }
      return;
    }
    if (tag === 'SELECT') {
      flush();
      const opts = [...node.querySelectorAll('option')].map((o) => o.textContent.trim()).filter(Boolean);
      if (opts.length) {
        const ul = document.createElement('ul');
        opts.forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
        out.push(ul);
      }
      return;
    }
    if (KEEP_BLOCK_TAGS.has(tag)) {
      flush();
      if (tag === 'HR') return;
      if (tag === 'P' && !isInlineOnly(node)) { toContent(node, document, out); return; }
      if (node.textContent.trim() || node.querySelector('img')) out.push(cleanClone(node));
      return;
    }
    if (INLINE_TAGS.has(tag) && isInlineOnly(node)) {
      if (tag === 'A' && inline.some((n) => n.nodeType === 1 && n.tagName === 'A') && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
        // consecutive standalone links -> separate paragraphs
        flush();
      }
      if (node.textContent.trim() || (tag === 'BR' && inline.length)) inline.push(node);
      return;
    }
    if (tag === 'A') {
      // link wrapping block content (e.g. card or image link)
      flush();
      const href = node.getAttribute('href');
      const inner = toContent(node, document, []);
      const imgs = inner.filter((n) => n.tagName === 'IMG');
      inner.forEach((n) => {
        if (n.tagName === 'IMG' || !href || n.querySelector('a')) { out.push(n); return; }
        const a = document.createElement('a');
        a.href = href;
        [...n.childNodes].forEach((c) => a.append(c));
        n.append(a);
        out.push(n);
      });
      if (!inner.length && href) {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.href = href;
        a.textContent = node.getAttribute('title') || node.getAttribute('aria-label') || href;
        p.append(a);
        out.push(p);
      }
      return;
    }
    // generic container
    const bg = bgImage(node, document);
    if (isInlineOnly(node)) {
      flush();
      if (bg) out.push(bg);
      if (node.textContent.trim()) toContent(node, document, out);
      return;
    }
    flush();
    if (bg) out.push(bg);
    toContent(node, document, out);
  });
  flush();
  return out;
}

/** Descend through single-child wrappers. */
function unwrap(el) {
  let cur = el;
  while (cur.children.length === 1 && !cur.children[0].matches('img, picture, iframe, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table')
    && cur.textContent.trim() === cur.children[0].textContent.trim()) {
    cur = cur.children[0];
  }
  return cur;
}

function pagePath(document, params) {
  const cands = [
    params && params.originalURL,
    document.querySelector && document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').getAttribute('href'),
    document.querySelector && document.querySelector('meta[property="og:url"]') && document.querySelector('meta[property="og:url"]').getAttribute('content'),
    document.location && document.location.href,
  ];
  const hit = cands.find((c) => c && /^https?:\/\//.test(c) && !/localhost|127\.0\.0\.1/.test(c));
  if (!hit) return '';
  try {
    return new URL(hit).pathname.replace(/\/+$/, '').toLowerCase();
  } catch (e) {
    return '';
  }
}

/**
 * Resolve the catalog variant (option class) of this instance from the catalog's
 * per-page selectors. Returns null when the instance is the plain variant or unknown.
 */
function resolveVariant(element, document, params, map, fallback = null) {
  const path = pagePath(document, params);
  let best = fallback;
  let bestScore = 0;
  map.forEach(([p, sel, v]) => {
    if (path && p !== path) return;
    let nodes = [];
    try { nodes = [...document.querySelectorAll(sel)]; } catch (e) { return; }
    nodes.forEach((n) => {
      let score = 0;
      if (n === element) score = 3;
      else if (element.contains(n)) score = 2;
      else if (path && n.contains(element)) score = 1;
      if (score > bestScore) { best = v; bestScore = score; }
    });
  });
  return best;
}

function blockName(base, variant) {
  return variant ? `${base} (${variant})` : base;
}
/** "1." / "2" / "3)" step marker text */
const STEP_NUM_RE = /^\s*\d{1,3}\s*[.)]?\s*$/;

/**
 * Split a numbered step item (number + heading + text) into { number, body }.
 * Returns null when the element is not a step item.
 */
function readStep(element, document) {
  const root = unwrap(element);
  const kids = [...root.children].filter((c) => c.textContent.trim() || c.querySelector('img'));
  if (kids.length < 2) return null;
  const first = kids[0];
  if (!STEP_NUM_RE.test(first.textContent) || first.querySelector('img')) return null;
  const body = [];
  kids.slice(1).forEach((k) => toContent(wrapOne(k, document), document, body));
  return { number: first.textContent.trim(), body };
}

function wrapOne(node, document) {
  const w = document.createElement('div');
  w.append(node.cloneNode(true));
  return w;
}
/* ---------- end helpers ---------- */

function badgesToCode(node, document) {
  node.querySelectorAll('span[class*="rm_bg-"], span[class*="badge"]').forEach((span) => {
    if (!span.textContent.trim()) return;
    const code = document.createElement('code');
    code.textContent = span.textContent.trim();
    span.replaceWith(code);
  });
}

export default function parse(element, { document, params }) {
  let headers = [...element.querySelectorAll('.accordion-header, [class*="accordion-header"]')];
  if (!headers.length) headers = [...element.querySelectorAll('summary, [data-bs-toggle="collapse"], [aria-controls][aria-expanded]')];
  // keep outermost headers only
  headers = headers.filter((h) => !headers.some((o) => o !== h && o.contains(h)));

  const cells = [];
  const itemRoots = [];

  headers.forEach((header) => {
    const q = header.cloneNode(true);
    badgesToCode(q, document);
    const question = toContent(wrapOne(q, document), document, []);
    // flatten the label to inline content in a single paragraph
    const label = document.createElement('p');
    question.forEach((n, i) => {
      if (i) label.append(' ');
      [...n.childNodes].forEach((c) => label.append(c));
    });
    if (!label.textContent.trim()) label.textContent = header.textContent.replace(/\s+/g, ' ').trim();

    // answer: following siblings of the header (or the controlled panel)
    const answer = [];
    const ctrl = header.getAttribute('aria-controls');
    const panel = ctrl && element.querySelector(`[id="${ctrl}"]`);
    if (panel) {
      toContent(wrapOne(panel, document), document, answer);
    } else {
      let sib = header.nextSibling;
      const wrap = document.createElement('div');
      while (sib) {
        wrap.append(sib.cloneNode(true));
        sib = sib.nextSibling;
      }
      badgesToCode(wrap, document);
      toContent(wrap, document, answer);
    }
    itemRoots.push(header.parentElement);
    cells.push([label, answer.length ? answer : '']);
  });

  // intro: content outside every item (heading + text before the items)
  const clone = element.cloneNode(true);
  const mark = 'data-acc-item';
  itemRoots.forEach((r) => r && r.setAttribute(mark, ''));
  const clone2 = element.cloneNode(true);
  itemRoots.forEach((r) => r && r.removeAttribute(mark));
  clone2.querySelectorAll(`[${mark}]`).forEach((n) => n.remove());
  const intro = clone2.textContent.trim() || clone2.querySelector('img') ? toContent(clone2, document, []) : [];
  if (intro.length) cells.unshift([intro, '']);
  if (!cells.length) cells.push([toContent(clone, document, []), '']);

  const variant = resolveVariant(element, document, params, VARIANTS);
  const block = WebImporter.Blocks.createBlock(document, { name: blockName('accordion-faq', variant), cells });
  element.replaceWith(block);
}
