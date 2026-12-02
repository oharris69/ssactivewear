import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';

/*
 * Cards Product
 * One row per product tile. Cells (any may be omitted):
 * - image cell: product picture, plus optional badge paragraphs (e.g. "Sale", "New")
 * - body cell: style # link, price, brand, product name, a list of colour
 *   swatches, and a size range
 * Extra cells are merged into the body.
 */

const COLOR_RE = /^(#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\))$/i;

function isEmpty(cell) {
  return cell.textContent.trim() === '' && !cell.querySelector('picture, img');
}

/* "#000" is a solid swatch; "#000 / #fff" (or "#000 #fff") is a two-tone swatch */
function parseColors(text) {
  const parts = text.split(/\s*\/\s*|\s+(?![^(]*\))/).filter(Boolean);
  if (!parts.length || parts.length > 2 || !parts.every((p) => COLOR_RE.test(p))) return null;
  return parts;
}

function decorateSwatches(list) {
  list.classList.add('cards-product-swatches');
  [...list.children].forEach((li) => {
    li.classList.add('cards-product-swatch');
    const text = li.textContent.trim();
    if (li.querySelector('picture, img')) {
      li.classList.add('cards-product-swatch-image');
      return;
    }
    const colors = parseColors(text);
    if (colors) {
      li.style.setProperty('--swatch-color', colors[0]);
      li.style.setProperty('--swatch-color-2', colors[1] || colors[0]);
      li.setAttribute('aria-label', text);
      li.title = text;
      li.textContent = '';
      li.classList.add('cards-product-swatch-color');
      if (colors.length === 2) li.classList.add('cards-product-swatch-two-tone');
    } else {
      // e.g. "+3" overflow counter
      li.classList.add('cards-product-swatch-more');
    }
  });
}

function buildImage(cell, href) {
  const media = document.createElement('div');
  media.className = 'cards-product-card-image';
  const picture = cell.querySelector('picture');
  const badges = document.createElement('ul');
  badges.className = 'cards-product-badges';

  [...cell.children].forEach((el) => {
    if (el.querySelector('picture') || el.tagName === 'PICTURE') return;
    const items = el.matches('ul, ol') ? [...el.children] : [el];
    items.forEach((item) => {
      const label = item.textContent.trim();
      if (!label) return;
      const badge = document.createElement('li');
      badge.className = `cards-product-badge cards-product-badge-${toClassName(label)}`;
      badge.textContent = label;
      badges.append(badge);
    });
  });

  if (picture) {
    if (href) {
      const a = document.createElement('a');
      a.href = href;
      a.tabIndex = -1;
      a.setAttribute('aria-hidden', 'true');
      a.append(picture);
      media.append(a);
    } else {
      media.append(picture);
    }
  }
  if (badges.children.length) media.append(badges);
  return media;
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-product-list';

  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((cell) => !isEmpty(cell));
    if (!cells.length) return;

    const li = document.createElement('li');
    li.className = 'cards-product-card';
    const imageCell = cells.find((cell) => cell.querySelector('picture'));
    const body = document.createElement('div');
    body.className = 'cards-product-card-body';
    cells.filter((cell) => cell !== imageCell).forEach((cell) => body.append(...cell.childNodes));

    // first heading or first link-only paragraph is the product title (style #)
    const title = body.querySelector('h1, h2, h3, h4, h5, h6')
      || [...body.querySelectorAll('p')].find((p) => p.querySelector('a') && p.textContent.trim() === p.querySelector('a').textContent.trim());
    if (title) {
      title.classList.add('cards-product-title');
      title.closest('.button-container')?.classList.remove('button-container');
      title.querySelectorAll('a.button').forEach((a) => a.classList.remove('button', 'primary', 'secondary'));
    }
    const href = title?.querySelector('a')?.href;

    body.querySelectorAll(':scope > ul, :scope > ol').forEach(decorateSwatches);

    if (imageCell) li.append(buildImage(imageCell, href));
    if (body.childNodes.length) li.append(body);
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
  });

  block.replaceChildren(ul);
}
