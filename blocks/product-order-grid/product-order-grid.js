import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';

const PRICE = /\d+(?:[.,]\d{2})/;

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '120' }]));
  });
}

/** A header row has no picture and no price values: it names the sizes. */
function isHeaderRow(row) {
  return !row.querySelector('picture') && ![...row.children].slice(1).some((c) => PRICE.test(c.textContent));
}

/** A row label cell such as "Price" that is neither the colour nor a size value. */
function isLabelCell(cell) {
  const text = cell.textContent.trim();
  return !!text && !PRICE.test(text) && !cell.querySelector('picture');
}

export default function decorate(block) {
  const rows = [...block.children].filter((r) => r.textContent.trim() || r.querySelector('picture'));
  if (!rows.length) return;

  let sizes = [];
  if (rows.length > 1 && isHeaderRow(rows[0])) {
    sizes = [...rows.shift().children].map((c) => c.textContent.trim());
  }

  const table = document.createElement('table');
  table.className = 'product-order-grid-table';
  const tbody = document.createElement('tbody');
  let maxCols = 0;

  rows.forEach((row, rowIndex) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const tr = document.createElement('tr');

    const colorCell = cells.shift();
    const th = document.createElement('th');
    th.scope = 'row';
    th.className = 'product-order-grid-color';
    th.append(...colorCell.childNodes);
    tr.append(th);
    const colorName = th.textContent.trim() || `Item ${rowIndex + 1}`;

    // optional label column ("Price")
    if (cells.length && isLabelCell(cells[0]) && cells.length > 1) {
      const label = document.createElement('td');
      label.className = 'product-order-grid-label';
      label.append(...cells.shift().childNodes);
      tr.append(label);
    } else {
      const spacer = document.createElement('td');
      spacer.className = 'product-order-grid-label';
      tr.append(spacer);
    }

    cells.forEach((cell, i) => {
      const td = document.createElement('td');
      td.className = 'product-order-grid-size';
      const text = cell.textContent.trim();
      const size = sizes[i + (sizes.length - cells.length)] || '';
      if (size) td.dataset.size = size;
      if (text) {
        const price = document.createElement('span');
        price.className = 'product-order-grid-price';
        // a sale price is authored as <del>regular</del> <strong>sale</strong>: keep that markup
        if (cell.querySelector('del, s, strong')) {
          price.classList.add('product-order-grid-price-sale');
          cell.querySelectorAll('del, s, strong').forEach((n) => price.append(n.cloneNode(true), ' '));
        } else {
          price.textContent = text;
        }
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '0';
        input.step = '1';
        input.inputMode = 'numeric';
        input.name = toClassName(`${colorName}-${size || i + 1}`);
        input.setAttribute('aria-label', `Quantity ${colorName}${size ? ` ${size}` : ''}`);
        td.append(price, input);
      } else {
        td.classList.add('product-order-grid-unavailable');
      }
      tr.append(td);
    });
    maxCols = Math.max(maxCols, tr.children.length);
    tbody.append(tr);
  });

  if (sizes.some(Boolean)) {
    const thead = document.createElement('thead');
    const tr = document.createElement('tr');
    const sizeCols = maxCols - 2;
    const sizeLabels = sizeCols > 0 ? sizes.slice(-sizeCols) : [];
    [document.createElement('td'), document.createElement('td')].forEach((td) => tr.append(td));
    sizeLabels.forEach((s) => {
      const thSize = document.createElement('th');
      thSize.scope = 'col';
      thSize.textContent = s;
      tr.append(thSize);
    });
    thead.append(tr);
    table.append(thead);
  }

  table.append(tbody);
  optimizePictures(table);

  const scroller = document.createElement('div');
  scroller.className = 'product-order-grid-scroller';
  scroller.append(table);
  block.replaceChildren(scroller);
}
