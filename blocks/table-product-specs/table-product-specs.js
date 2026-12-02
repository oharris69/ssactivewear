const STEP_NUMBER = /^\d{1,3}[.)]?$/;

/**
 * Numbered step row: label is a step number ("1.") and the value has a heading.
 * @param {Element[]} cells
 */
function isStepRow(cells) {
  return cells.length === 2
    && STEP_NUMBER.test(cells[0].textContent.trim())
    && !!cells[1].querySelector('h1, h2, h3, h4, h5, h6');
}

/**
 * Product specs / labelled list: each row is "label | value". The label cell
 * becomes a row header (th scope="row"); single-cell rows span the full width.
 * Used both for product spec sheets and for numbered step lists ("1." | heading + text).
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.textContent.trim() || row.querySelector('picture, img'));
  if (!rows.length) return;
  const columns = Math.max(...rows.map((row) => row.children.length));
  const steps = rows.every((row) => isStepRow([...row.children]));

  const table = document.createElement('table');
  const tbody = document.createElement('tbody');
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    const cells = [...row.children];
    cells.forEach((cell, j) => {
      const isLabel = j === 0 && cells.length > 1;
      const el = document.createElement(isLabel ? 'th' : 'td');
      if (isLabel) el.scope = 'row';
      if (isLabel && steps) el.className = 'table-product-specs-step-num';
      if (j === cells.length - 1 && cells.length < columns) el.colSpan = columns - cells.length + 1;
      el.append(...cell.childNodes);
      tr.append(el);
    });
    tbody.append(tr);
  });
  table.append(tbody);

  const scroller = document.createElement('div');
  scroller.className = 'table-product-specs-scroll';
  scroller.append(table);
  block.replaceChildren(scroller);
  if (steps) block.classList.add('table-product-specs-steps');
}
