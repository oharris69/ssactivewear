import { toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

let blockCount = 0;

/**
 * If a panel holds nothing but a single same-origin link (e.g. /fragments/specs),
 * return its path so the panel can be filled from that fragment.
 */
function fragmentPath(panel) {
  const links = panel.querySelectorAll('a[href]');
  if (links.length !== 1) return null;
  const link = links[0];
  if (panel.textContent.trim() !== link.textContent.trim() || panel.querySelector('picture')) return null;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin && !/\.aem\.(page|live)$/.test(url.hostname)) return null;
  if (!url.pathname.includes('/fragments/')) return null;
  return url.pathname.replace(/(\.plain)?\.html$/, '');
}

async function fillFromFragment(panel) {
  const path = fragmentPath(panel);
  if (!path) return;
  const fragment = await loadFragment(path);
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > .section')];
  panel.replaceChildren(...(sections.length
    ? sections.flatMap((s) => [...s.childNodes])
    : [...fragment.childNodes]));
}

export default async function decorate(block) {
  blockCount += 1;
  const prefix = `tabs-product-${blockCount}`;

  const tablist = document.createElement('div');
  tablist.className = 'tabs-product-list';
  tablist.setAttribute('role', 'tablist');

  const rows = [...block.children].filter((row) => row.textContent.trim() || row.querySelector('picture, img, iframe'));
  const panels = [];
  const buttons = [];

  rows.forEach((row, i) => {
    const cells = [...row.children];
    let labelHtml;
    const panel = document.createElement('div');
    if (cells.length > 1) {
      labelHtml = cells[0].innerHTML;
      cells.slice(1).forEach((cell) => panel.append(...cell.childNodes));
    } else {
      // single-cell row: use the first heading as the tab label
      const cell = cells[0] || row;
      const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
      labelHtml = heading ? heading.textContent : `Tab ${i + 1}`;
      panel.append(...cell.childNodes);
    }

    const id = `${prefix}-${toClassName(new DOMParser().parseFromString(labelHtml, 'text/html').body.textContent) || 'tab'}-${i}`;
    panel.className = 'tabs-product-panel';
    panel.id = `tabpanel-${id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${id}`);
    panel.setAttribute('aria-hidden', i !== 0);
    panel.tabIndex = 0;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs-product-tab';
    button.id = `tab-${id}`;
    button.innerHTML = labelHtml;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-selected', i === 0);
    button.tabIndex = i === 0 ? 0 : -1;

    panels.push(panel);
    buttons.push(button);
    tablist.append(button);
  });

  const activate = (index, focus = false) => {
    buttons.forEach((btn, i) => {
      const selected = i === index;
      btn.setAttribute('aria-selected', selected);
      btn.tabIndex = selected ? 0 : -1;
      panels[i].setAttribute('aria-hidden', !selected);
    });
    if (focus) buttons[index].focus();
  };

  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => activate(i));
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = buttons.length - 1;
      if (next !== null) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });

  if (buttons.length < 2) block.classList.add('tabs-product-single');
  block.replaceChildren(tablist, ...panels);

  await Promise.all(panels.map((panel) => fillFromFragment(panel)));
}
