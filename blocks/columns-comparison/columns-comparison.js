/**
 * Columns Comparison: side-by-side "them vs. us" comparison.
 * Each authored row is one comparison line; each cell is one side.
 * A first row holding only headings becomes the column header row.
 */
function isHeadingOnly(row) {
  const cells = [...row.children];
  if (!cells.length) return false;
  return cells.every((cell) => {
    const els = [...cell.children];
    if (!els.length) return false;
    return els.every((el) => /^H[1-6]$/.test(el.tagName)
      || (el.tagName === 'P' && el.querySelector('picture, img, .icon') && !el.textContent.trim()));
  });
}

export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  if (!rows.length) return;

  const colCount = Math.max(...rows.map((row) => row.children.length));
  block.classList.add(`columns-comparison-${colCount}-cols`);
  block.style.setProperty('--columns-comparison-cols', colCount);

  rows.forEach((row, rowIndex) => {
    row.classList.add('columns-comparison-row');
    if (rowIndex === 0 && rows.length > 1 && isHeadingOnly(row)) {
      row.classList.add('columns-comparison-header');
    }
    [...row.children].forEach((cell, colIndex) => {
      cell.classList.add('columns-comparison-cell', `columns-comparison-col-${colIndex + 1}`);
      // A leading icon/image becomes the marker beside the cell text.
      const first = cell.firstElementChild;
      if (first && !first.textContent.trim() && first.querySelector('picture, img, svg, .icon')) {
        first.classList.add('columns-comparison-marker');
        cell.classList.add('columns-comparison-has-marker');
      } else {
        const icon = cell.querySelector(':scope > p:first-child > .icon:first-child');
        if (icon) {
          icon.classList.add('columns-comparison-marker');
          cell.classList.add('columns-comparison-has-marker');
        }
      }
    });
  });
}
