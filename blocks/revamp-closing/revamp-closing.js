/**
 * revamp-closing — the one account ask: navy copy column (h2 + line, then the GET STARTED
 * poster line over a paper rule with CTA + text link) beside a full-height photo panel
 * (stacked above the copy on narrow screens). Template-slotted by content.
 *
 * Block rows (classified by content):
 *   - row with an h2: headline + paragraph
 *   - row with an h3: "GET STARTED" poster line, paragraph, CTAs
 *     (<strong><a> primary button, a bare <a> renders as a text link)
 *   - row with a picture: the photo panel
 */
import { initRevamp, markHead, markReveal } from '../../scripts/revamp.js';

function wrapIn(className, ...nodes) {
  const w = document.createElement('div');
  w.className = className;
  w.append(...nodes);
  return w;
}

export default async function decorate(block) {
  await initRevamp();
  const copy = wrapIn('closing-copy');
  let media = null;

  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture') || row.querySelector('img');
    const h2 = row.querySelector('h1, h2');
    const h3 = row.querySelector('h3, h4');
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    if (pic && !h2 && !h3) {
      if (!media) media = wrapIn('closing-media', pic);
    } else if (h3 && !h2) {
      const box = wrapIn('get-started');
      const ctas = nodes.filter((n) => n.tagName === 'P' && n.querySelector('a'));
      nodes.filter((n) => !ctas.includes(n)).forEach((n) => {
        box.append(n === h3 ? wrapIn('get-started-title', n) : wrapIn('get-started-text', n));
      });
      if (ctas.length) box.append(wrapIn('rv-actions', ...ctas));
      markReveal(box);
      copy.append(box);
    } else {
      nodes.forEach((n) => {
        if (n === h2) {
          markHead(n);
          copy.append(wrapIn('closing-title', n));
        } else {
          const text = wrapIn('closing-text', n);
          markReveal(text);
          copy.append(text);
        }
      });
    }
  });
  block.replaceChildren(...[copy, media].filter(Boolean));
}
