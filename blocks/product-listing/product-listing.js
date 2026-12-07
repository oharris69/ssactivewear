import { createOptimizedPicture } from '../../scripts/aem.js';

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
  });
}

/** A row holding nothing but one or more links (e.g. "Load More"). */
function isActionRow(row) {
  const links = row.querySelectorAll('a[href]');
  if (!links.length || row.querySelector('picture, ul, ol, h1, h2, h3, h4, h5, h6')) return false;
  const linkText = [...links].map((a) => a.textContent.trim()).join('');
  return linkText.replace(/\s/g, '') === row.textContent.replace(/\s/g, '');
}

function buildCard(row) {
  const li = document.createElement('li');
  li.className = 'product-listing-card';

  const media = document.createElement('div');
  media.className = 'product-listing-card-image';
  const body = document.createElement('div');
  body.className = 'product-listing-card-body';

  const picture = row.querySelector('picture');
  [...row.children].forEach((cell) => {
    if (cell.contains(picture)) {
      const pictureLink = picture.closest('a');
      media.append(pictureLink && cell.contains(pictureLink) ? pictureLink : picture);
      // short leftovers in the image cell are badges ("New", "Closeout")
      const rest = cell.textContent.trim();
      if (rest) {
        const badge = document.createElement('span');
        badge.className = 'product-listing-card-badge';
        badge.textContent = rest;
        media.prepend(badge);
      }
      return;
    }
    if (cell.textContent.trim() || cell.querySelector('img')) body.append(...cell.childNodes);
  });

  // make the image clickable when the details carry the product link
  const productLink = body.querySelector('a[href]');
  if (productLink && !media.querySelector('a')) {
    const a = document.createElement('a');
    a.href = productLink.href;
    a.tabIndex = -1;
    a.setAttribute('aria-hidden', 'true');
    a.append(...media.querySelectorAll(':scope > picture'));
    media.append(a);
  }

  body.querySelectorAll('ul, ol').forEach((list) => list.classList.add('product-listing-card-swatches'));

  // the two paragraphs right after the style heading are the price and the brand
  const heading = body.querySelector('h2, h3');
  const price = heading?.nextElementSibling;
  if (price?.tagName === 'P') {
    price.classList.add('product-listing-card-price');
    const brand = price.nextElementSibling;
    if (brand?.tagName === 'P') brand.classList.add('product-listing-card-brand');
  }

  li.append(media);
  if (body.childNodes.length) li.append(body);
  return li;
}

export default function decorate(block) {
  const intro = document.createElement('div');
  intro.className = 'product-listing-intro';
  const grid = document.createElement('ul');
  grid.className = 'product-listing-grid';
  const actions = document.createElement('div');
  actions.className = 'product-listing-actions';

  [...block.children].forEach((row) => {
    if (!row.textContent.trim() && !row.querySelector('picture')) return;
    if (row.querySelector('picture')) {
      grid.append(buildCard(row));
    } else if (isActionRow(row)) {
      row.querySelectorAll('a[href]').forEach((a) => {
        a.classList.add('button');
        actions.append(a);
      });
    } else {
      // filters, headings or intro copy authored without an image
      [...row.children].forEach((cell) => {
        if (!cell.textContent.trim()) return;
        const part = document.createElement('div');
        part.className = 'product-listing-intro-item';
        part.append(...cell.childNodes);
        intro.append(part);
      });
    }
  });

  optimizePictures(grid);
  block.replaceChildren(...[intro, grid, actions].filter((el) => el.children.length));
}
