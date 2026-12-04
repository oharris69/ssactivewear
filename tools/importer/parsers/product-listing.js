/* eslint-disable */
/* global WebImporter */
/**
 * Parser: product-listing (one row per product tile of a listing grid)
 * Source: #M_M_zProducts div.productgrid > div.gProduct tiles (static in the page HTML); same tile
 * shape as the cards-product sliders. Original note: product tiles in a slick slider (product detail "Comparable Styles" / "Companion
 * Styles", div.productSlider) or a product grid. Catalog instances vary: the slider, the
 * slick list/track, a single tile, or an element inside a tile. Tiles are found by fallback:
 *   1. div.gProduct (slick clones skipped)
 *   2. the element itself / its closest div.gProduct
 *   3. li or div children that hold a product link and an image
 * Fields inside a tile also use fallbacks (.gName/.gPrice/.gBrand/.gTitle, else <ins>/text).
 * Row: [image + optional badge paragraphs (Closeout, New, Sale)]
 *      [title heading = style # linked to the product, price, brand, product name,
 *       list of swatch images, size range]
 */
function src(img) {
  const raw = img.getAttribute('data-src-desktop') || img.getAttribute('data-src') || img.getAttribute('src') || '';
  return raw.replace(/\?w=(auto|\d+)$/, '');
}

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function para(document, value) {
  const p = document.createElement('p');
  p.textContent = value;
  return p;
}

const BADGE_SELECTOR = '[class*="ribbon"], .gTag, .badge';

function findTiles(element) {
  let tiles = [...element.querySelectorAll('.gProduct')];
  if (element.matches('.gProduct')) tiles = [element];
  if (!tiles.length && element.closest('.gProduct')) tiles = [element.closest('.gProduct')];
  tiles = tiles.filter((t) => !t.classList.contains('slick-cloned'));
  if (!tiles.length) {
    tiles = [...element.querySelectorAll('li, div')]
      .filter((n) => n.querySelector('a[href]:not([href^="javascript"])') && n.querySelector('img'))
      .filter((n, i, all) => !all.some((o) => o !== n && n.contains(o)));
  }
  if (!tiles.length) tiles = [element];
  return tiles;
}

function field(tile, sel, insIndex) {
  const el = tile.querySelector(sel);
  if (el) return text(el);
  const ins = tile.querySelectorAll('ins');
  return insIndex !== undefined && ins[insIndex] ? text(ins[insIndex]) : '';
}

export default function parse(element, { document }) {
  const tiles = findTiles(element);
  const seen = new Set();
  const cells = [];

  tiles.forEach((tile) => {
    const link = tile.querySelector('a[href]:not([href^="javascript"])') || (tile.matches('a[href]') ? tile : null);
    const href = link ? link.getAttribute('href') : '';
    const name = text(tile.querySelector('.gName')) || (link ? text(link.querySelector('div:not(.gImageC)')) : '');
    const key = href || name;
    if (key && seen.has(key)) return;
    seen.add(key);

    const imageCell = [];
    const img = tile.querySelector('.gImageC img, img.gImage') || [...tile.querySelectorAll('img')].find((i) => !i.closest('ul'));
    if (img) {
      const pic = document.createElement('img');
      pic.src = src(img);
      pic.alt = img.getAttribute('alt') || '';
      imageCell.push(pic);
    }
    tile.querySelectorAll(BADGE_SELECTOR).forEach((b) => {
      const label = text(b);
      if (label) imageCell.push(para(document, label));
    });

    const body = [];
    if (name) {
      const h = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = name;
        h.append(a);
      } else h.textContent = name;
      body.push(h);
    }
    [['.gPrice', 0], ['.gBrand', 1], ['.gTitle', 2]].forEach(([sel, i]) => {
      const v = field(tile, sel, i);
      if (v) body.push(para(document, v));
    });
    const swatches = [...tile.querySelectorAll('ul.gColor li, ul li')].filter((li, i, all) => all.indexOf(li) === i);
    if (swatches.length) {
      // Edge Delivery allows at most 200 images per page and a listing holds ~60 tiles, so
      // colours are listed as text ("White, Black, Navy +12 colors") instead of swatch images
      const MAX_NAMES = 3;
      const names = swatches
        .map((li) => (li.querySelector('img')?.getAttribute('alt') || text(li)).trim())
        .filter(Boolean);
      if (names.length) {
        const extra = names.length - MAX_NAMES;
        const more = extra > 0 ? ` +${extra} color${extra === 1 ? '' : 's'}` : '';
        body.push(para(document, `${names.slice(0, MAX_NAMES).join(', ')}${more}`));
      }
    }
    const sizes = text(tile.querySelector('.gSizeName'));
    if (sizes) body.push(para(document, sizes));
    if (!body.length) {
      const t = text(tile);
      if (t) body.push(para(document, t));
    }

    if (imageCell.length || body.length) cells.push([imageCell.length ? imageCell : '', body.length ? body : '']);
  });

  if (!cells.length) {
    element.remove();
    return;
  }
  const block = WebImporter.Blocks.createBlock(document, { name: 'product-listing', cells });
  element.replaceWith(block);
}
