/**
 * revamp-hero — full-bleed photo under a navy scrim, poster-scale h1, lede, CTA + text link.
 * Template-slotted: authored nodes are MOVED into fixed slots (Experience Workspace safe).
 *
 * Authoring (any row/cell order; classified by content):
 *   - a picture: the background photo (eager, fetchpriority high — it is the LCP image)
 *   - the h1: page headline (words rise on load; static under reduced motion)
 *   - a paragraph: the lede
 *   - CTA paragraphs: <strong><a> primary button, a bare <a> renders as a text link
 */
import { initRevamp, splitWords } from '../../scripts/revamp.js';

export default async function decorate(block) {
  await initRevamp();
  const picture = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img'));
  const ctas = paras.filter((p) => p.querySelector('a'));
  const ledes = paras.filter((p) => !p.querySelector('a') && p.textContent.trim());

  const media = document.createElement('div');
  media.className = 'hero-media';
  if (picture) {
    const img = picture.tagName === 'IMG' ? picture : picture.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    media.append(picture);
  }

  const copy = document.createElement('div');
  copy.className = 'rv-wrap hero-copy';
  if (heading) {
    splitWords(heading, true);
    const title = document.createElement('div');
    title.className = 'hero-title';
    title.append(heading);
    copy.append(title);
  }
  ledes.forEach((p) => {
    const lede = document.createElement('div');
    lede.className = 'hero-lede hero-enter';
    lede.append(p);
    copy.append(lede);
  });
  if (ctas.length) {
    const actions = document.createElement('div');
    actions.className = 'rv-actions hero-enter hero-enter-2';
    actions.append(...ctas);
    copy.append(actions);
  }
  block.replaceChildren(media, copy);
}
