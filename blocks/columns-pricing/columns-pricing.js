import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Columns Pricing: fixed side-by-side service tiers. Each cell is one tier:
 * optional image, heading (tier name and price), description, optional callout.
 */
export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  if (!rows.length) return;

  const colCount = Math.max(...rows.map((row) => row.children.length));
  block.classList.add(`columns-pricing-${colCount}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-pricing-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('columns-pricing-tier');
      const pic = cell.querySelector('picture');
      if (pic) {
        const wrapper = pic.closest('p') || pic;
        if (wrapper.parentElement === cell && !wrapper.textContent.trim()) {
          wrapper.classList.add('columns-pricing-media');
          cell.prepend(wrapper);
        }
      }
      const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) heading.classList.add('columns-pricing-title');
      cell.querySelectorAll(':scope > blockquote').forEach((q) => q.classList.add('columns-pricing-callout'));
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
