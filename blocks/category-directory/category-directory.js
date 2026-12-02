import { toClassName } from '../../scripts/aem.js';

/**
 * Category directory: one row per category panel.
 * Row cell 1 = category title (heading, optional icon); remaining cells = link columns.
 * A single-cell row is split at its first heading. Rows without a heading are kept
 * as intro content above the jump strip. A jump strip and "Back to top" links are built.
 * @param {Element} block
 */
export default function decorate(block) {
  const intro = document.createElement('div');
  intro.className = 'category-directory-intro';
  const panels = [];
  const usedIds = new Set();

  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((cell) => cell.textContent.trim() || cell.querySelector('picture, img'));
    if (!cells.length) return;

    let titleCell;
    let columnCells;
    if (cells.length > 1) {
      [titleCell, ...columnCells] = cells;
    } else {
      const only = cells[0];
      const heading = only.querySelector('h1, h2, h3, h4, h5, h6');
      if (!heading) {
        intro.append(...only.childNodes);
        return;
      }
      titleCell = document.createElement('div');
      // move everything up to and including the heading into the title
      let node = only.firstChild;
      while (node) {
        const next = node.nextSibling;
        titleCell.append(node);
        if (node === heading || (node.nodeType === 1 && node.contains(heading))) break;
        node = next;
      }
      columnCells = [only];
    }

    const panel = document.createElement('section');
    panel.className = 'category-directory-panel';

    const header = document.createElement('div');
    header.className = 'category-directory-panel-header';
    header.append(...titleCell.childNodes);
    const label = (header.querySelector('h1, h2, h3, h4, h5, h6') || header).textContent.trim();
    let id = toClassName(label) || `category-${panels.length + 1}`;
    while (usedIds.has(id)) id = `${id}-${panels.length + 1}`;
    usedIds.add(id);
    panel.id = id;
    panel.dataset.label = label;
    panel.append(header);

    const body = document.createElement('div');
    body.className = 'category-directory-panel-body';
    columnCells.forEach((cell) => {
      if (!cell.textContent.trim() && !cell.querySelector('picture, img')) return;
      const col = document.createElement('div');
      col.className = 'category-directory-column';
      col.append(...cell.childNodes);
      // authored link runs can arrive as one list per item: join adjacent lists
      [...col.querySelectorAll(':scope > ul + ul')].forEach((ul) => {
        const prev = ul.previousElementSibling;
        if (prev && prev.tagName === 'UL') {
          prev.append(...ul.children);
          ul.remove();
        }
      });
      body.append(col);
    });
    if (body.children.length) panel.append(body);

    panels.push(panel);
  });

  const items = [];
  if (intro.childNodes.length) items.push(intro);

  if (panels.length > 1) {
    const nav = document.createElement('nav');
    nav.className = 'category-directory-jump';
    nav.setAttribute('aria-label', 'Categories');
    const list = document.createElement('ul');
    panels.forEach((panel) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${panel.id}`;
      a.textContent = panel.dataset.label;
      li.append(a);
      list.append(li);
    });
    nav.append(list);
    items.push(nav);
  }

  const topId = block.id || 'category-directory-top';
  if (!block.id) block.id = topId;
  panels.forEach((panel) => {
    if (panels.length > 1) {
      const back = document.createElement('p');
      back.className = 'category-directory-back';
      const a = document.createElement('a');
      a.href = `#${topId}`;
      a.textContent = 'Back to top';
      back.append(a);
      panel.append(back);
    }
    delete panel.dataset.label;
  });

  const list = document.createElement('div');
  list.className = 'category-directory-panels';
  list.append(...panels);
  items.push(list);

  block.replaceChildren(...items);
}
