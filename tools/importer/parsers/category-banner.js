/* eslint-disable */
/* global WebImporter */
/**
 * Parser: category-banner
 * Source: product-listing category header (#M_M_zBanner div.rm_hdr-bnr): a title column
 * (accent bar + h2 "Polos") beside a promo tile (cover image, label "The 2026 Polo Guide",
 * CTA link "View Now").
 * Output: one row; cell 1 = category title heading; cell 2 = promo image + heading + link.
 */
function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

export default function parse(element, { document }) {
  const cols = [...element.querySelectorAll('[class*="rm_g-col-"]')]
    .filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
  const titleCol = cols.find((c) => !c.querySelector('img')) || element;
  const promoCol = cols.find((c) => c.querySelector('img'));

  const titleCell = [];
  const heading = titleCol.querySelector('h1, h2, h3, [class*="rm_h"]');
  if (heading && text(heading)) {
    const h = document.createElement('h2');
    h.textContent = text(heading);
    titleCell.push(h);
  }

  const promoCell = [];
  if (promoCol) {
    const img = promoCol.querySelector('img');
    if (img) {
      const pic = document.createElement('img');
      pic.src = (img.getAttribute('data-src') || img.getAttribute('src') || '').replace(/\?w=(auto|\d+)$/, '');
      pic.alt = img.getAttribute('alt') || '';
      promoCell.push(pic);
    }
    const label = [...promoCol.querySelectorAll('div')].find((d) => !d.children.length && text(d));
    if (label) {
      const h = document.createElement('h3');
      h.textContent = text(label);
      promoCell.push(h);
    }
    promoCol.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (!href || /^javascript:/i.test(href)) return;
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = text(a);
      strong.append(link);
      p.append(strong);
      promoCell.push(p);
    });
  }

  if (!titleCell.length && !promoCell.length) {
    element.remove();
    return;
  }
  const block = WebImporter.Blocks.createBlock(document, { name: 'category-banner', cells: [[titleCell, promoCell]] });
  element.replaceWith(block);
}
