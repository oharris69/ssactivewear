/* eslint-disable */
/* global WebImporter */
/**
 * Parser: product-order-grid
 * Source: product detail pages, #M_M_zGrid > div.oGrid (one grid per colour group; one-size
 * items have a single size cell, multi-size items up to ~9).
 *   div.gH  -> header row: "Color" + one span per size (optional)
 *   div.gR  -> one row per colour: div.colorSG (swatch img + name), div.sizeSG ("Price" label,
 *              optional), then one cell per size (normally div.i; any other div child after the
 *              colour/label cells is treated as a size cell too). The price is span.sizePrice,
 *              else the cell text; a hidden or empty price = size unavailable.
 * Output (block README): optional header row, then one row per colour:
 *   [swatch image + colour name] [label "Price"] [one cell per size price]
 * The parser accepts the grid container, a single .oGrid, or a single .gR row.
 */
function swatchSrc(img) {
  const raw = img.getAttribute('data-src') || img.getAttribute('src') || '';
  return raw.replace(/\?w=auto$/, '');
}

function clean(t) {
  return (t || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

function sizeCells(row) {
  const kids = [...row.children].filter((c) => c.tagName === 'DIV'
    && !c.classList.contains('colorSG') && !c.classList.contains('sizeSG') && !c.classList.contains('clear'));
  return kids;
}

function visibleText(el) {
  if (/visibility:\s*hidden|display:\s*none/i.test(el.getAttribute('style') || '')) return '';
  const copy = el.cloneNode(true);
  copy.querySelectorAll && copy.querySelectorAll('input, select, button').forEach((n) => n.remove());
  return clean(copy.textContent);
}

// Regular price, plus a sale price (span.sale.sizePrice) when the size is on sale:
// returns '' | "9.38" | [<del>9.38</del>, <strong>4.84</strong>]
function priceOf(cell, document) {
  const prices = [...cell.querySelectorAll('.sizePrice')];
  if (!prices.length) return visibleText(cell);
  const regular = prices.find((p) => !p.classList.contains('sale'));
  const sale = prices.find((p) => p.classList.contains('sale'));
  const reg = regular ? visibleText(regular) : '';
  const sal = sale ? visibleText(sale) : '';
  if (!sal) return reg;
  const out = [];
  if (reg) {
    const del = document.createElement('del');
    del.textContent = reg;
    out.push(del, document.createTextNode(' '));
  }
  const strong = document.createElement('strong');
  strong.textContent = sal;
  out.push(strong);
  return out;
}

function rowCells(row, document) {
  const colorCell = [];
  const colorSG = row.querySelector(':scope > .colorSG') || row.firstElementChild;
  const name = clean(colorSG?.querySelector('.name')?.textContent || '');
  const img = colorSG?.querySelector('img');
  if (img) {
    const pic = document.createElement('img');
    pic.src = swatchSrc(img);
    pic.alt = name;
    colorCell.push(pic);
  }
  if (name) {
    const p = document.createElement('p');
    p.textContent = name;
    colorCell.push(p);
  }
  const priceLabel = clean(row.querySelector(':scope > .sizeSG .priceLabel')?.textContent || '') || 'Price';
  const saleNote = clean(row.querySelector(':scope > .sizeSG .sale')?.textContent || '');
  const label = saleNote ? `${priceLabel} (${saleNote})` : priceLabel;
  const sizes = sizeCells(row).map((c) => priceOf(c, document));
  return [colorCell.length ? colorCell : '', label, ...sizes];
}

export default function parse(element, { document }) {
  let rows;
  let headerEl;
  if (element.classList.contains('gR')) {
    // a single row on its own (catalog row instance): no header, it belongs to the grid
    rows = [element];
    headerEl = null;
  } else {
    const grids = element.classList.contains('oGrid') ? [element] : [...element.querySelectorAll('.oGrid')];
    const scope = grids.length ? grids : [element];
    rows = scope.flatMap((g) => [...g.querySelectorAll(':scope > .gR')]);
    if (!rows.length) rows = [...element.querySelectorAll('.gR')];
    headerEl = scope.map((g) => g.querySelector(':scope > .gH')).find(Boolean) || element.querySelector('.gH');
  }

  const cells = rows.map((r) => rowCells(r, document));
  if (headerEl) {
    const spans = [...headerEl.children].map((s) => clean(s.textContent));
    cells.unshift([spans[0] || 'Color', '', ...spans.slice(1)]);
  }
  if (!cells.length) {
    element.remove();
    return;
  }
  const cols = Math.max(...cells.map((r) => r.length));
  cells.forEach((r) => { while (r.length < cols) r.push(''); });

  const block = WebImporter.Blocks.createBlock(document, { name: 'product-order-grid', cells });
  element.replaceWith(block);
}
