/**
 * Comparison table: first row is the column header (th scope="col"), the first
 * cell of every other row is a row header (th scope="row"). Ragged rows are
 * padded with a colspan on their last cell.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  if (!rows.length) return;
  const columns = Math.max(...rows.map((row) => row.children.length));

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');

  rows.forEach((row, i) => {
    const tr = document.createElement('tr');
    const cells = [...row.children];
    cells.forEach((cell, j) => {
      const isHeader = i === 0 || (j === 0 && cells.length > 1);
      const el = document.createElement(isHeader ? 'th' : 'td');
      if (isHeader) el.scope = i === 0 ? 'col' : 'row';
      if (j === cells.length - 1 && cells.length < columns) el.colSpan = columns - cells.length + 1;
      el.append(...cell.childNodes);
      tr.append(el);
    });
    (i === 0 && rows.length > 1 ? thead : tbody).append(tr);
  });

  if (thead.children.length) table.append(thead);
  table.append(tbody);

  // badges are authored as code/em; a "recommended" badge gets the highlight colour
  table.querySelectorAll('th code, th em, td code, td em').forEach((badge) => {
    badge.classList.add('table-comparison-badge');
    if (/recommend/i.test(badge.textContent)) badge.classList.add('table-comparison-badge-highlight');
  });

  const scroller = document.createElement('div');
  scroller.className = 'table-comparison-scroll';
  scroller.tabIndex = 0;
  scroller.setAttribute('role', 'region');
  const label = thead.querySelector('th')?.textContent.trim();
  scroller.setAttribute('aria-label', label ? `${label} comparison` : 'Comparison table');
  scroller.append(table);
  block.replaceChildren(scroller);
}
