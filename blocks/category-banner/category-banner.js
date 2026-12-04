import { createOptimizedPicture } from '../../scripts/aem.js';

function optimizePictures(root, eager) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, eager, [{ width: '750' }]));
  });
}

/**
 * Category banner: a title panel beside an optional promo tile.
 * Title panel = first cell without a picture; promo = first cell with a picture.
 * Any extra cells are appended to the title panel so no authored content is lost.
 * @param {Element} block
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')]
    .filter((cell) => cell.textContent.trim() || cell.querySelector('picture, img'));

  const promoCell = cells.find((cell) => cell.querySelector('picture, img'));
  const textCells = cells.filter((cell) => cell !== promoCell);

  const title = document.createElement('div');
  title.className = 'category-banner-title';
  textCells.forEach((cell) => title.append(...cell.childNodes));

  const items = [];
  if (title.childNodes.length) items.push(title);

  if (promoCell) {
    const promo = document.createElement('div');
    promo.className = 'category-banner-promo';
    const picture = promoCell.querySelector('picture') || promoCell.querySelector('img');
    const media = document.createElement('div');
    media.className = 'category-banner-promo-media';
    media.append(picture);
    // drop now-empty wrapper paragraphs left behind by the moved picture
    promoCell.querySelectorAll('p').forEach((p) => {
      if (!p.textContent.trim() && !p.querySelector('img, picture, a')) p.remove();
    });
    const content = document.createElement('div');
    content.className = 'category-banner-promo-content';
    content.append(...promoCell.childNodes);
    promo.append(media);
    if (content.textContent.trim()) promo.append(content);
    items.push(promo);
  }

  block.replaceChildren(...items);
  if (!promoCell) block.classList.add('no-promo');
  // the first banner sits at the top of listing pages and its photo is the Largest Contentful
  // Paint: load it eagerly at high priority; later banners stay lazy
  const isFirst = document.querySelector('.category-banner') === block;
  optimizePictures(block, isFirst);
  if (isFirst) {
    const img = block.querySelector('.category-banner-promo-media img');
    if (img) img.fetchPriority = 'high';
  }
}
