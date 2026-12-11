/**
 * revamp-compare — "The Alternative" vs S&S: five paired rows; the S&S answer sits on a
 * cobalt slab. Section head (h2 + p) is default content before the block, styled in place.
 * Reconstructive: authors add/remove pair rows.
 *
 * Block rows:
 *   - optional label row (no heading): left label ("The Alternative") | right label ("vs.");
 *     the S&S mark is drawn after the right label. The left label is reused (CSS attr())
 *     as the per-row label on phones.
 *   - pair rows: left cell = alternative (h3 + p) | right cell = S&S answer (h3 + p)
 * The x / check glyphs are decoration.
 */
import {
  initRevamp, markHead, markReveal, ssMarkSvg,
} from '../../scripts/revamp.js';

const GLYPH_X = '<svg class="vs-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="m7 7 10 10M17 7 7 17"/></svg>';
const GLYPH_CHECK = '<svg class="vs-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

function side(cell, className, glyph, label) {
  const el = document.createElement('div');
  el.className = className;
  if (label) el.dataset.label = label;
  el.insertAdjacentHTML('afterbegin', glyph);
  const text = document.createElement('div');
  text.className = 'vs-text';
  if (cell) text.append(...cell.childNodes);
  el.append(text);
  return el;
}

export default async function decorate(block) {
  await initRevamp();
  const rows = [...block.children];
  const vs = document.createElement('div');
  vs.className = 'vs';
  let altLabel = '';

  const labelRow = rows.find((r) => !r.querySelector('h1, h2, h3, h4, h5, h6'));
  if (labelRow) {
    const [left, right] = labelRow.children;
    altLabel = left ? left.textContent.trim() : '';
    const cols = document.createElement('div');
    cols.className = 'vs-cols';
    const l = document.createElement('div');
    l.className = 'vs-them';
    if (left) l.append(...left.childNodes);
    const r = document.createElement('div');
    r.className = 'vs-us';
    if (right) r.append(...right.childNodes);
    r.insertAdjacentHTML('beforeend', `<span class="vs-mark" role="img" aria-label="S&amp;S">${ssMarkSvg()}</span>`);
    cols.append(l, r);
    vs.append(cols);
  }

  const list = document.createElement('div');
  list.className = 'vs-list';
  list.setAttribute('role', 'list');
  rows.filter((r) => r !== labelRow).forEach((row) => {
    const [alt, ss] = row.children;
    const item = document.createElement('div');
    item.className = 'vs-row';
    item.setAttribute('role', 'listitem');
    item.append(side(alt, 'vs-alt', GLYPH_X, altLabel), side(ss, 'vs-ss', GLYPH_CHECK));
    markReveal(item);
    list.append(item);
  });
  vs.append(list);

  const wrap = document.createElement('div');
  wrap.className = 'rv-wrap';
  wrap.append(vs);
  block.replaceChildren(wrap);

  block.closest('.section')?.querySelectorAll('.default-content-wrapper').forEach((wrapper) => {
    wrapper.querySelectorAll('h2').forEach((h) => markHead(h));
    wrapper.querySelectorAll('p').forEach((p) => markReveal(p));
  });
}
