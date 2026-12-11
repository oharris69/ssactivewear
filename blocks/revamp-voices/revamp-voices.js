/**
 * revamp-voices — four customer quotes in a static 2x2 grid (no carousel), company logo as
 * the signature. Section head (h2) is default content before the block, styled in place.
 * Reconstructive: one row per testimonial.
 *
 * Block row cells: quote paragraph | company logo image | name + company paragraph,
 * "Customer since YYYY" paragraph. Cells are classified by content: the image is the logo,
 * the first text paragraph is the quote, the next is the name, any further one the "since" line.
 */
import { initRevamp, markHead, markReveal } from '../../scripts/revamp.js';

function wrapIn(tag, className, ...nodes) {
  const w = document.createElement(tag);
  if (className) w.className = className;
  w.append(...nodes);
  return w;
}

export default async function decorate(block) {
  await initRevamp();
  const grid = wrapIn('div', 'voice-grid');
  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture') || row.querySelector('img');
    const [quote, name, ...since] = [...row.querySelectorAll('p')]
      .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
    if (!quote) return;
    const figure = wrapIn('figure', 'voice', wrapIn('blockquote', '', quote));
    const caption = wrapIn('figcaption', '');
    if (pic) caption.append(wrapIn('div', 'voice-logo', pic));
    const meta = wrapIn('div', 'voice-meta');
    if (name) meta.append(wrapIn('div', 'voice-name', name));
    if (since.length) meta.append(wrapIn('div', 'voice-since', ...since));
    caption.append(meta);
    figure.append(caption);
    markReveal(figure);
    grid.append(figure);
  });
  block.replaceChildren(wrapIn('div', 'rv-wrap', grid));

  block.closest('.section')?.querySelectorAll('.default-content-wrapper h2')
    .forEach((h) => markHead(h));
}
