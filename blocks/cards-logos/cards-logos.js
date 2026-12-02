import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Cards Logos
 * Grid of brand logo tiles. Every non-empty cell becomes one tile, so authors
 * may put one logo per row or several logos per row. A tile holds a logo
 * image (or text) and optionally a link; when a link is present the whole
 * tile becomes the link.
 */

function isEmpty(cell) {
  return cell.textContent.trim() === '' && !cell.querySelector('picture, img');
}

function buildTile(cell) {
  const li = document.createElement('li');
  li.className = 'cards-logos-tile';
  const link = cell.querySelector('a[href]');
  const picture = cell.querySelector('picture') || cell.querySelector('img');

  if (link) {
    const a = document.createElement('a');
    a.href = link.href;
    if (link.title) a.title = link.title;
    if (link.target) a.target = link.target;
    a.className = 'cards-logos-link';
    if (picture) {
      a.append(picture);
      const img = picture.tagName === 'IMG' ? picture : picture.querySelector('img');
      const label = link.textContent.trim();
      if (img && !img.alt && label && label !== link.href) img.alt = label;
      if (!a.getAttribute('aria-label') && img && img.alt) a.setAttribute('aria-label', img.alt);
    } else {
      a.textContent = link.textContent.trim();
    }
    li.append(a);
  } else {
    const wrap = document.createElement('div');
    wrap.className = 'cards-logos-link';
    wrap.append(...cell.childNodes);
    li.append(wrap);
  }
  return li;
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-logos-list';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (!isEmpty(cell)) ul.append(buildTile(cell));
    });
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
  });

  block.replaceChildren(ul);
}
