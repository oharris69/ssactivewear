import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Notice: a callout. One row renders a single callout (text-only notices get
 * role="note"); several rows render a list of items. In each row a cell holding
 * only an image becomes the media, every other cell becomes the body.
 * Options (`dark`, `blue`) are read from the class list and only affect styling.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.textContent.trim() || row.querySelector('picture, img'));
  const multi = rows.length > 1;
  const container = document.createElement(multi ? 'ul' : 'div');
  container.className = multi ? 'notice-list' : 'notice-single';

  rows.forEach((row) => {
    const item = document.createElement(multi ? 'li' : 'div');
    item.className = 'notice-item';
    [...row.children].forEach((cell) => {
      const hasMedia = cell.querySelector('picture, img');
      if (!cell.textContent.trim() && !hasMedia) return;
      const onlyMedia = hasMedia && !cell.textContent.trim();
      cell.className = onlyMedia ? 'notice-media' : 'notice-body';
      item.append(cell);
    });
    if (item.querySelector('.notice-media')) item.classList.add('notice-item-has-media');
    // in list items the leading text of the body is the item title
    const lead = item.querySelector('.notice-body')?.firstElementChild;
    if (multi && lead && !lead.querySelector('a')) lead.classList.add('notice-title');
    container.append(item);
  });

  if (!multi && !container.querySelector('.notice-media')) block.setAttribute('role', 'note');
  block.replaceChildren(container);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
