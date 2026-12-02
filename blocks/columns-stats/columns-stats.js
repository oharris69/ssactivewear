/**
 * Columns Stats: a text column beside a panel of headline figures.
 * The panel cell holds figure/caption pairs (e.g. "99.9%" then its caption);
 * a short element that starts with a number begins a new stat.
 */
const FIGURE_RE = /^[^\w\s]{0,2}\s?\d[\d.,]*\s?[%+]?\s?[A-Za-z]{0,4}\+?$/;

function isFigure(el) {
  const text = el.textContent.trim();
  return text.length > 0 && text.length <= 16 && FIGURE_RE.test(text);
}

function figureScore(cell) {
  return [...cell.children].filter(isFigure).length;
}

function buildStats(cell) {
  const items = [];
  let current = null;
  [...cell.children].forEach((el) => {
    if (isFigure(el)) {
      current = document.createElement('div');
      current.className = 'columns-stats-item';
      el.classList.add('columns-stats-value');
      current.append(el);
      items.push(current);
    } else if (current) {
      el.classList.add('columns-stats-label');
      current.append(el);
    } else {
      // leading content before the first figure (e.g. a panel heading)
      el.classList.add('columns-stats-intro');
      items.push(el);
    }
  });
  cell.replaceChildren(...items);
}

export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  if (!rows.length) return;

  rows.forEach((row) => {
    row.classList.add('columns-stats-row');
    const cells = [...row.children];
    // pick the cell with the most figures as the stats panel; fall back to the last cell
    let panel = null;
    let best = 0;
    cells.forEach((cell) => {
      const score = figureScore(cell);
      if (score > best) {
        best = score;
        panel = cell;
      }
    });
    if (!panel && cells.length > 1) panel = cells[cells.length - 1];

    cells.forEach((cell) => {
      if (cell === panel) {
        cell.classList.add('columns-stats-panel');
        buildStats(cell);
      } else {
        cell.classList.add('columns-stats-text');
      }
    });
  });
}
