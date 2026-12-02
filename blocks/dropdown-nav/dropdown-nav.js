let instance = 0;

/**
 * Dropdown nav: a labelled toggle that expands a list of links (e.g. "My Account").
 * Label = first heading/paragraph text that is not a list; menu = every list and any
 * remaining links. If no label is authored, "Menu" is used. With no links, the label
 * renders as plain text.
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const nodes = cells.flatMap((cell) => [...cell.children]);
  // cells authored as bare text (no wrapping element)
  cells.forEach((cell) => {
    if (!cell.children.length && cell.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = cell.textContent.trim();
      nodes.push(p);
    }
  });

  const labelNode = nodes.find((n) => !/^(UL|OL)$/.test(n.tagName)
    && n.textContent.trim() && !n.querySelector('a[href]'));
  const label = labelNode ? labelNode.textContent.trim() : 'Menu';

  const menu = document.createElement('ul');
  menu.className = 'dropdown-nav-menu';
  nodes.forEach((n) => {
    if (n === labelNode) return;
    if (/^(UL|OL)$/.test(n.tagName)) {
      menu.append(...n.children);
    } else {
      n.querySelectorAll('a[href]').forEach((a) => {
        const li = document.createElement('li');
        a.classList.remove('button', 'primary', 'secondary');
        li.append(a);
        menu.append(li);
      });
    }
  });
  menu.querySelectorAll('a').forEach((a) => a.classList.remove('button', 'primary', 'secondary'));
  menu.querySelectorAll('.button-wrapper').forEach((p) => p.classList.remove('button-wrapper'));

  if (!menu.children.length) {
    const text = document.createElement('p');
    text.className = 'dropdown-nav-label';
    text.textContent = label;
    block.replaceChildren(text);
    return;
  }

  const menuId = `dropdown-nav-menu-${instance}`;
  menu.id = menuId;
  menu.hidden = true;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'dropdown-nav-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', menuId);
  toggle.textContent = label;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    block.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  block.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // mark the link for the current page
  menu.querySelectorAll('a[href]').forEach((a) => {
    try {
      if (new URL(a.href, window.location.href).pathname === window.location.pathname) {
        a.setAttribute('aria-current', 'page');
      }
    } catch { /* ignore malformed href */ }
  });

  block.replaceChildren(toggle, menu);
}
