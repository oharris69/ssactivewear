import { getLocalePrefix } from '../../scripts/scripts.js';

const COLOR_VALUE = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([^)]*\))$/i;
const STEP_NUMBER = /^\d{1,3}[.)]?$/;
const ARROW_ICON = '<svg class="product-color-swatches-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"/></svg>';

/**
 * Builds the visual chip for one swatch: an authored picture, or a colour value
 * (hex/rgb/hsl) authored as text. Returns null when the row has neither.
 */
function buildChip(cells) {
  const picture = cells.map((c) => c.querySelector('picture')).find(Boolean);
  const chip = document.createElement('span');
  chip.className = 'product-color-swatches-chip';
  if (picture) {
    chip.append(picture);
    return chip;
  }
  const valueCell = cells.find((c) => COLOR_VALUE.test(c.textContent.trim()));
  if (valueCell) {
    const value = valueCell.textContent.trim();
    chip.style.backgroundColor = value;
    chip.dataset.color = value;
    valueCell.remove();
    return chip;
  }
  return null;
}

/**
 * Numbered step row: [number] [heading + text]. Keeps the authored heading and
 * paragraphs so headings stay headings.
 */
function buildStep(cells) {
  const [numCell, ...rest] = cells;
  const bodyCells = rest.filter((c) => c.textContent.trim() || c.children.length);
  if (!STEP_NUMBER.test(numCell.textContent.trim()) || !bodyCells.length) return null;
  if (cells.some((c) => c.querySelector('picture'))) return null;

  const li = document.createElement('li');
  li.className = 'product-color-swatches-item product-color-swatches-step';

  const num = document.createElement('span');
  num.className = 'product-color-swatches-step-num';
  num.textContent = numCell.textContent.trim();

  const body = document.createElement('div');
  body.className = 'product-color-swatches-step-body';
  bodyCells.forEach((c) => {
    const hasBlockChildren = [...c.children].some((el) => /^(H[1-6]|P|UL|OL|DIV)$/.test(el.tagName));
    if (hasBlockChildren) {
      body.append(...c.childNodes);
    } else {
      const p = document.createElement('p');
      p.append(...c.childNodes);
      body.append(p);
    }
  });

  li.append(num, body);
  return li;
}

const STAT_VALUE_RE = /^[$]?[\d.,]+\s*[A-Za-z+%]{0,3}$/;

/** A text-only row "value | caption" (e.g. 80+ / brands ...) becomes a stat item. */
function buildStat(row) {
  if (row.querySelector('picture, a[href]')) return null;
  const paras = [...row.querySelectorAll('p')].filter((p) => p.textContent.trim());
  if (paras.length < 2 || !STAT_VALUE_RE.test(paras[0].textContent.trim())) return null;
  const li = document.createElement('li');
  li.className = 'product-color-swatches-item product-color-swatches-stat';
  const value = document.createElement('span');
  value.className = 'product-color-swatches-stat-value';
  value.textContent = paras[0].textContent.trim();
  const caption = document.createElement('span');
  caption.className = 'product-color-swatches-stat-text';
  caption.textContent = paras.slice(1).map((p) => p.textContent.trim()).join(' ');
  li.append(value, caption);
  return li;
}

function buildSwatch(row, cells) {
  const li = document.createElement('li');
  li.className = 'product-color-swatches-item';

  const chip = buildChip(cells);
  const link = row.querySelector('a[href]');
  const labelText = [...row.children]
    .filter((c) => !c.querySelector('picture'))
    .map((c) => c.textContent.trim())
    .filter(Boolean)
    .join(' ');

  const label = document.createElement('span');
  label.className = 'product-color-swatches-label';
  label.textContent = labelText || (link ? link.textContent.trim() : '');

  const target = link ? document.createElement('a') : li;
  if (link) {
    target.href = link.href;
    if (link.title) target.title = link.title;
    target.className = 'product-color-swatches-link';
    li.append(target);
  }
  if (chip) {
    target.append(chip);
    const img = chip.querySelector('img');
    if (img && !img.alt) img.alt = label.textContent;
    if (!chip.querySelector('picture') && label.textContent) chip.setAttribute('aria-hidden', 'true');
  } else {
    li.classList.add('product-color-swatches-item-text');
  }
  if (label.textContent) target.append(label);
  return li.children.length ? li : null;
}

// Long colour lists (115 colours on some products) are costly to lay out and push the rest of the
// page far down: show the first colours and put the rest in a native disclosure. Closed <details>
// content isn't rendered, and find-in-page still opens it when a search matches a hidden colour.
const COLLAPSE_OVER = 30;
const SHOW_FIRST = 24;

function collapseLongColourList(block, list) {
  if (block.matches('.product-color-swatches-stats, .product-color-swatches-steps, .product-color-swatches-links')) return;
  const swatches = [...list.children].filter((li) => li.querySelector('.product-color-swatches-chip'));
  if (swatches.length <= COLLAPSE_OVER) return;

  const spanish = getLocalePrefix() === '/es-us';
  const total = swatches.length;
  const showAll = spanish ? `Mostrar los ${total} colores` : `Show all ${total} colours`;
  const showFewer = spanish ? 'Mostrar menos colores' : 'Show fewer colours';

  const rest = document.createElement('ul');
  rest.className = 'product-color-swatches-list';
  rest.append(...swatches.slice(SHOW_FIRST));

  const details = document.createElement('details');
  details.className = 'product-color-swatches-more';
  const summary = document.createElement('summary');
  summary.textContent = showAll;
  details.append(summary, rest);
  details.addEventListener('toggle', () => {
    summary.textContent = details.open ? showFewer : showAll;
  });
  block.append(details);
}

export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'product-color-swatches-list';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length || (!row.textContent.trim() && !row.querySelector('picture'))) return;
    const item = (cells.length > 1 && buildStep(cells))
      || buildStat(row)
      || buildSwatch(row, cells);
    if (item) list.append(item);
  });

  const items = [...list.children];
  if (items.length && items.every((li) => li.classList.contains('product-color-swatches-stat'))) {
    block.classList.add('product-color-swatches-stats');
  } else if (items.length && items.every((li) => li.classList.contains('product-color-swatches-step'))) {
    block.classList.add('product-color-swatches-steps');
  } else if (items.length && items.every((li) => li.classList.contains('product-color-swatches-item-text')
    && li.querySelector('.product-color-swatches-link'))) {
    block.classList.add('product-color-swatches-links');
    list.querySelectorAll('.product-color-swatches-link').forEach((a) => {
      a.insertAdjacentHTML('beforeend', ARROW_ICON);
    });
  }

  block.replaceChildren(list);
  collapseLongColourList(block, list);
}
