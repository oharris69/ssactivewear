/**
 * revamp-proof — the cobalt "rising plate": section intro (default content h2 + p, styled in
 * place), then a listing ledger of six facts with split-flap numerals, then a letterbox photo.
 * Reconstructive: rows are classified by content, so authors can add/remove facts.
 *
 * Section default content (before the block): h2 + paragraph — the intro.
 * Block rows:
 *   - a row with a heading: ledger head (h3 "The result?" + lead paragraph)
 *   - a row with a picture: the warehouse letterbox strip
 *   - every other row: one fact — first paragraph = figure ("80+", "99.9%"),
 *     remaining paragraphs = caption (use <strong> for the key phrase)
 */
import {
  initRevamp, markFlip, markHead, markReveal,
} from '../../scripts/revamp.js';

function wrapIn(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

// "99.9%" -> <span data-flip>99</span><span class="unit">.9%</span>; textContent is unchanged
function splitFigure(p) {
  if (p.children.length) return null;
  const m = p.textContent.match(/^(\s*)(\d+)(.*)$/s);
  if (!m) return null;
  const [, lead, digits, rest] = m;
  const num = document.createElement('span');
  num.className = 'fact-num';
  num.textContent = digits;
  const nodes = [num];
  if (rest) {
    const unit = document.createElement('span');
    unit.className = 'fact-unit';
    unit.textContent = rest;
    nodes.push(unit);
  }
  p.replaceChildren(...(lead ? [lead] : []), ...nodes);
  return num;
}

export default async function decorate(block) {
  await initRevamp();
  const section = block.closest('.section');
  const head = [];
  const facts = [];
  let photo = null;

  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture') || row.querySelector('img');
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (pic && !heading && !photo) {
      photo = pic;
    } else if (heading && !head.length) {
      head.push(...row.querySelectorAll(':scope > div > *'));
    } else {
      const paras = [...row.querySelectorAll('p')];
      if (paras.length) facts.push(paras);
    }
  });

  const ledger = wrapIn('ledger');
  if (head.length) {
    const ledgerHead = wrapIn('ledger-head');
    head.forEach((el) => {
      if (/^H\d$/.test(el.tagName)) {
        markHead(el);
        ledgerHead.append(wrapIn('ledger-title', el));
      } else {
        const lead = wrapIn('ledger-lead', el);
        markReveal(lead);
        ledgerHead.append(lead);
      }
    });
    ledger.append(ledgerHead);
  }

  const grid = wrapIn('ledger-grid');
  facts.forEach(([figure, ...caption]) => {
    const fact = wrapIn('fact', wrapIn('fact-figure', figure));
    if (caption.length) fact.append(wrapIn('fact-caption', ...caption));
    markFlip(splitFigure(figure));
    markReveal(fact);
    grid.append(fact);
  });
  ledger.append(grid);

  const nodes = [wrapIn('rv-wrap', ledger)];
  if (photo) nodes.push(wrapIn('proof-photo', photo));
  block.replaceChildren(...nodes);

  // section intro (default content) gets the head wipe + entrance
  section?.querySelectorAll('.default-content-wrapper').forEach((wrapper) => {
    wrapper.querySelectorAll('h2').forEach((h) => markHead(h));
    wrapper.querySelectorAll('p').forEach((p) => markReveal(p));
  });
}
