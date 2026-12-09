/*
 * Header block: builds the site header from the nav fragment (content/nav.plain.html).
 * Sections in the fragment, in order: brand, search, navigation, tools, mobile-only extras.
 * All copy, links and images come from the fragment; this file only builds controls,
 * layout wrappers and behaviour.
 */

import { buildDynamicMediaImages, getLocalePrefix, normalizeSiteLinks } from '../../scripts/scripts.js';

// breakpoint-exception: the source site switches to its desktop header at 768px
const isDesktop = window.matchMedia('(width >= 768px)');
const OPEN_DELAY = 150;

/**
 * Fetches the nav fragment: /content/nav.plain.html when the page itself is a local workspace
 * preview (under /content/), /nav.plain.html on DA / Edge Delivery. Picking the path up front
 * avoids a failing request (and console error) on every live page.
 * @returns {Promise<{html: string, base: string}|null>}
 */
async function fetchNav() {
  // Spanish pages (/es-us/…) use the Spanish nav at /es-us/nav
  const locale = getLocalePrefix();
  const local = window.location.pathname.startsWith('/content/');
  let resp = await fetch(`${local ? '/content' : ''}${locale}/nav.plain.html`);
  if (!resp.ok && local) resp = await fetch(`${locale}/nav.plain.html`);
  if (!resp.ok) return null;
  return { html: await resp.text(), base: resp.url };
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class') node.className = value;
    else node.setAttribute(key, value);
  });
  children.flat().forEach((child) => {
    if (child) node.append(child);
  });
  return node;
}

function text(node) {
  return (node?.textContent || '').replace(/\s+/g, ' ').trim();
}

/* The link of a nav list item. Edge Delivery wraps an item that has a nested list in <p>,
 * so the link may sit directly in the li or inside its first paragraph. */
function itemLink(item) {
  return item.querySelector(':scope > strong > a, :scope > a, :scope > p > strong > a, :scope > p > a');
}

/* A list item holding only a linked logo image (<img> or Edge Delivery's <picture>). */
function isLogoItem(item) {
  const a = item.querySelector(':scope > a, :scope > p > a');
  return !!a && !!a.querySelector('img') && !text(a);
}

/** Resolves fragment-relative image paths against the fragment URL. */
function resolveImages(root, base) {
  root.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:|data:|\/)/.test(src)) img.src = new URL(src, base).href;
    img.loading = 'eager';
  });
}

function chevron(direction = 'right') {
  return el('span', { class: `nav-chevron nav-chevron-${direction}`, 'aria-hidden': 'true' });
}

function allLink(a, label, cls = 'nav-m-all') {
  const link = a.cloneNode(false);
  link.className = cls;
  link.textContent = `All ${label}`;
  return link;
}

/* ---------- content model ---------- */

/**
 * Reads one navigation item (li > p + ul) into a model.
 * columns: [{ sections: [{ heading, headingLink, items: [li] }], logos: [a] }]
 */
function readNavItem(li) {
  const label = text(li.querySelector(':scope > p')) || text(li.firstChild);
  const panelList = li.querySelector(':scope > ul');
  const model = { label, topLinks: [], columns: [] };
  if (!panelList) return model;
  [...panelList.children].forEach((colLi) => {
    const kids = [...colLi.children];
    const onlyLinks = kids.length && kids.every((k) => k.tagName === 'P' && !k.querySelector('strong') && k.querySelector('a'));
    if (onlyLinks) {
      kids.forEach((p) => model.topLinks.push(p.querySelector('a')));
      return;
    }
    const column = { sections: [], logos: [] };
    let current = null;
    kids.forEach((k) => {
      if (k.tagName === 'P' && k.querySelector('strong')) {
        current = {
          heading: text(k),
          headingLink: k.querySelector('a'),
          items: [],
        };
        column.sections.push(current);
      } else if (k.tagName === 'UL') {
        if (!current) {
          current = { heading: '', headingLink: null, items: [] };
          column.sections.push(current);
        }
        [...k.children].forEach((item) => {
          if (isLogoItem(item)) column.logos.push(item.querySelector('a'));
          else current.items.push(item);
        });
      }
    });
    column.sections = column.sections.filter((s) => s.heading || s.items.length);
    model.columns.push(column);
  });
  return model;
}

/* ---------- desktop ---------- */

function buildDesktopItemList(items) {
  const ul = el('ul', { class: 'nav-panel-list' });
  items.forEach((item) => {
    const groupLink = itemLink(item);
    if (!groupLink) return;
    const isGroup = !!item.querySelector(':scope > strong, :scope > p > strong');
    const li = el('li', { class: isGroup ? 'nav-panel-group' : 'nav-panel-link' });
    li.append(groupLink.cloneNode(true));
    const children = item.querySelector(':scope > ul');
    if (children) {
      const sub = el('ul', { class: 'nav-panel-children' });
      // mobile-only "All …" link, present but hidden on desktop (as on the source)
      sub.append(el('li', { class: 'nav-mobile-only' }, allLink(groupLink, text(groupLink), 'nav-m-all-link')));
      [...children.children].forEach((child) => {
        const a = child.querySelector('a');
        if (a) sub.append(el('li', {}, a.cloneNode(true)));
      });
      li.append(sub);
    }
    ul.append(li);
  });
  return ul;
}

function buildDesktopPanel(model, index) {
  const panel = el('div', { class: 'nav-panel', id: `nav-panel-${index}`, role: 'region' });
  const inner = el('div', { class: 'nav-panel-inner' });
  if (model.topLinks.length) {
    inner.append(el('div', { class: 'nav-panel-top' }, model.topLinks.map((a) => {
      const link = a.cloneNode(true);
      link.classList.add('nav-panel-top-link');
      link.append(el('span', { class: 'nav-arrow', 'aria-hidden': 'true' }));
      return link;
    })));
  }
  const cols = el('div', { class: 'nav-panel-cols' });
  const logos = [];
  model.columns.forEach((column) => {
    logos.push(...column.logos);
    if (!column.sections.length) return;
    const col = el('div', { class: 'nav-panel-col' });
    column.sections.forEach((section) => {
      const sec = el('div', { class: 'nav-panel-section' });
      if (section.heading) {
        const heading = el('div', { class: 'nav-panel-heading' });
        if (section.headingLink) {
          const link = section.headingLink.cloneNode(true);
          link.append(el('span', { class: 'nav-arrow', 'aria-hidden': 'true' }));
          heading.append(link);
        } else heading.textContent = section.heading;
        sec.append(heading);
      }
      if (section.items.length) {
        const list = buildDesktopItemList(section.items);
        if (section.headingLink) {
          list.prepend(el('li', { class: 'nav-mobile-only' }, allLink(section.headingLink, section.heading, 'nav-m-all-link')));
        }
        sec.append(el('div', { class: 'nav-panel-list-wrap' }, list));
      }
      col.append(sec);
    });
    cols.append(col);
  });
  inner.append(cols);
  if (logos.length) {
    const logoSection = model.columns.find((c) => c.logos.length);
    const heading = logoSection?.sections.find((s) => !s.items.length)?.heading || '';
    const strip = el('div', { class: 'nav-panel-logos' });
    if (heading) strip.append(el('div', { class: 'nav-panel-heading' }, heading));
    strip.append(el('ul', {}, logos.map((a) => el('li', {}, a.cloneNode(true)))));
    inner.append(strip);
    // the logo heading is rendered with the strip, not as an empty column section
    cols.querySelectorAll('.nav-panel-section').forEach((s) => {
      if (!s.querySelector('ul') && text(s) === heading) s.remove();
    });
    cols.querySelectorAll('.nav-panel-col').forEach((c) => { if (!c.children.length) c.remove(); });
  }
  panel.classList.add(model.columns.length > 2 || logos.length ? 'nav-panel-wide' : 'nav-panel-narrow');
  panel.append(inner);
  return panel;
}

function closeAllDrops(menu, except) {
  menu.querySelectorAll(':scope > li.nav-drop').forEach((li) => {
    if (li !== except) {
      li.classList.remove('is-open');
      li.querySelector(':scope > button').setAttribute('aria-expanded', 'false');
    }
  });
}

function buildDesktopMenu(models) {
  const menu = el('ul', { class: 'nav-menu nav-list' });
  models.forEach((model, i) => {
    const button = el('button', {
      type: 'button', class: 'nav-drop-label nav-trigger', 'aria-expanded': 'false', 'aria-controls': `nav-panel-${i}`,
    }, model.label);
    const li = el('li', { class: 'nav-drop' }, button, buildDesktopPanel(model, i));
    if (li.querySelector('.nav-panel-narrow')) li.classList.add('nav-drop-narrow');
    let timer;
    const open = () => {
      closeAllDrops(menu, li);
      li.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
    };
    li.addEventListener('mouseenter', () => {
      if (!isDesktop.matches) return;
      clearTimeout(timer);
      timer = setTimeout(open, menu.querySelector('.is-open') ? 0 : OPEN_DELAY);
    });
    li.addEventListener('mouseleave', () => {
      if (!isDesktop.matches) return;
      clearTimeout(timer);
      li.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
    });
    button.addEventListener('click', () => {
      if (li.classList.contains('is-open')) {
        li.classList.remove('is-open');
        button.setAttribute('aria-expanded', 'false');
      } else open();
    });
    menu.append(li);
  });
  return menu;
}

/* ---------- mobile drawer (slide-in panels) ---------- */

function mobileLink(a, cls) {
  const link = a.cloneNode(true);
  link.className = cls;
  return link;
}

function buildMobileAccordion(item) {
  const groupLink = itemLink(item);
  if (!groupLink) return null;
  const children = item.querySelector(':scope > ul');
  if (!children) {
    const link = mobileLink(groupLink, 'nav-m-row nav-m-direct');
    link.append(el('span', { class: 'nav-arrow', 'aria-hidden': 'true' }));
    return el('li', {}, link);
  }
  const btn = el('button', { type: 'button', class: 'nav-m-row nav-m-accordion', 'aria-expanded': 'false' }, text(groupLink), chevron('down'));
  const list = el('ul', { class: 'nav-m-accordion-panel' }, el('li', {}, allLink(groupLink, text(groupLink), 'nav-m-all nav-m-all-sub')));
  [...children.children].forEach((child) => {
    const a = child.querySelector('a');
    if (a) list.append(el('li', {}, mobileLink(a, 'nav-m-child')));
  });
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  return el('li', { class: 'nav-m-group' }, btn, list);
}

function buildMobilePanel(title, drawer, parent, level = 2) {
  // closed panels are inert: hidden from screen readers and out of the keyboard tab order
  const panel = el('div', { class: `nav-m-panel nav-m-level${level}` });
  panel.inert = true;
  const back = el('button', { type: 'button', class: 'nav-m-back', 'aria-label': `Back from ${title}` }, el('span', { class: 'nav-arrow nav-arrow-back', 'aria-hidden': 'true' }));
  back.addEventListener('click', () => {
    panel.classList.remove('is-active');
    panel.inert = true;
    parent.classList.remove('is-covered');
    parent.inert = false;
  });
  panel.append(el('div', { class: 'nav-m-header' }, back, el('span', { class: 'nav-m-title' }, title)));
  const body = el('div', { class: 'nav-m-body' });
  panel.append(body);
  drawer.append(panel);
  return { panel, body };
}

function openPanel(panel, parent) {
  parent.classList.add('is-covered');
  parent.inert = true; // the covered menu leaves the tab order
  panel.classList.add('is-active');
  panel.inert = false;
}

function chevronRow(label, onClick) {
  const btn = el('button', { type: 'button', class: 'nav-m-row nav-m-next' }, label, chevron('right'));
  btn.addEventListener('click', onClick);
  return el('li', {}, btn);
}

function buildMobileDrawer(models, extras, drawer) {
  const root = el('div', { class: 'nav-m-panel nav-m-root is-active' });
  const list = el('ul', { class: 'nav-m-list nav-m-card' });
  models.forEach((model) => {
    const level2 = buildMobilePanel(model.label, drawer, root);
    const l2list = el('ul', { class: 'nav-m-list' });
    model.topLinks.forEach((a) => {
      const link = mobileLink(a, 'nav-m-featured');
      link.append(el('span', { class: 'nav-arrow', 'aria-hidden': 'true' }));
      level2.body.append(link);
    });
    model.columns.forEach((column) => {
      column.sections.forEach((section) => {
        if (!section.items.length && !section.headingLink) return;
        if (!section.heading) {
          section.items.forEach((item) => {
            const a = item.querySelector('a');
            if (a) l2list.append(el('li', {}, mobileLink(a, 'nav-m-row nav-m-direct')));
          });
          return;
        }
        if (!section.items.length) {
          l2list.append(el('li', {}, mobileLink(section.headingLink, 'nav-m-row nav-m-direct')));
          return;
        }
        const level3 = buildMobilePanel(section.heading, drawer, level2.panel, 3);
        if (section.headingLink) level3.body.append(allLink(section.headingLink, section.heading));
        level3.body.append(el('ul', { class: 'nav-m-list nav-m-l3' }, section.items.map(buildMobileAccordion)));
        l2list.append(chevronRow(section.heading, () => openPanel(level3.panel, level2.panel)));
      });
    });
    level2.body.append(l2list);
    list.append(chevronRow(model.label, () => openPanel(level2.panel, root)));
  });
  root.append(list);
  if (extras) {
    const extra = el('div', { class: 'nav-m-extras nav-m-card' });
    extras.querySelectorAll('a').forEach((a) => extra.append(mobileLink(a, 'nav-m-extra-link')));
    root.append(extra);
  }
  drawer.prepend(root);
}

/* ---------- search, tools ---------- */

function buildSearch(section) {
  const link = section?.querySelector('a');
  if (!link) return null;
  const url = new URL(link.href, window.location.href);
  const param = [...url.searchParams.keys()][0] || 'q';
  url.searchParams.delete(param);
  const placeholder = text(link);
  const icon = link.querySelector('img');
  const input = el('input', {
    type: 'search', name: param, placeholder, 'aria-label': placeholder, autocomplete: 'off',
  });
  const submit = el('button', { type: 'submit', class: 'nav-search-submit', 'aria-label': icon?.alt || 'Search' });
  if (icon) submit.append(icon.cloneNode(true));
  const form = el('form', {
    class: 'nav-search', role: 'search', action: `${url.origin}${url.pathname}`, method: 'get',
  }, input, submit);
  return form;
}

function buildTools(section) {
  const tools = el('div', { class: 'nav-tools' });
  const list = section?.querySelector('ul');
  if (!list) return tools;
  const ul = el('ul');
  [...list.children].forEach((item) => {
    const sub = item.querySelector(':scope > ul');
    if (sub) {
      const label = text(item.querySelector(':scope > p'));
      const btn = el('button', { type: 'button', class: 'nav-account-toggle', 'aria-expanded': 'false' }, label);
      const dropdown = el('ul', { class: 'nav-account-menu' });
      [...sub.children].forEach((child) => {
        const a = child.querySelector('a');
        if (a) dropdown.append(el('li', {}, a.cloneNode(true)));
      });
      const li = el('li', { class: 'nav-account' }, btn, dropdown);
      const set = (open) => {
        li.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      li.addEventListener('mouseenter', () => { if (isDesktop.matches) set(true); });
      li.addEventListener('mouseleave', () => { if (isDesktop.matches) set(false); });
      btn.addEventListener('click', () => set(!li.classList.contains('is-open')));
      ul.append(li);
      return;
    }
    const a = item.querySelector('a');
    if (!a) return;
    const link = a.cloneNode(true);
    const img = link.querySelector('img');
    if (img) link.setAttribute('aria-label', img.alt);
    ul.append(el('li', { class: 'nav-icon' }, link, img ? el('span', { class: 'nav-tooltip', role: 'tooltip' }, img.alt) : null));
  });
  tools.append(ul);
  return tools;
}

/* ---------- decorate ---------- */

export default async function decorate(block) {
  const fragment = await fetchNav();
  block.textContent = '';
  if (!fragment) return;
  const doc = new DOMParser().parseFromString(fragment.html, 'text/html');
  buildDynamicMediaImages(doc.body);
  resolveImages(doc.body, fragment.base);
  normalizeSiteLinks(doc.body);
  const sections = [...doc.body.children].filter((s) => s.tagName === 'DIV');
  const [brandSec, searchSec, navSec, toolsSec, extrasSec] = sections;

  const nav = el('nav', { id: 'nav', 'aria-expanded': 'false', 'aria-label': 'Main' });

  const hamburger = el('button', {
    type: 'button', class: 'nav-hamburger', 'aria-controls': 'nav-drawer', 'aria-label': 'Open navigation',
  }, el('span', { class: 'nav-hamburger-icon', 'aria-hidden': 'true' }));

  const brand = el('div', { class: 'nav-brand' });
  const brandLink = brandSec?.querySelector('a');
  if (brandLink) brand.append(brandLink.cloneNode(true));

  const bar = el('div', { class: 'nav-bar' }, hamburger, brand, buildSearch(searchSec), buildTools(toolsSec));

  const models = [...(navSec?.querySelector('ul')?.children || [])].map(readNavItem);
  const sectionsEl = el('div', { class: 'nav-sections' }, buildDesktopMenu(models));

  // the closed drawer is inert: hidden from screen readers and out of the keyboard tab order
  const drawer = el('div', { class: 'nav-drawer', id: 'nav-drawer' });
  drawer.inert = true;
  const close = el('button', { type: 'button', class: 'nav-close', 'aria-label': 'Close navigation' });
  buildMobileDrawer(models, extrasSec, drawer);
  drawer.querySelector('.nav-m-root').prepend(el('div', { class: 'nav-m-header nav-m-header-root' }, el('span', { class: 'nav-m-title' }, 'Menu'), close));

  const resetDrawer = () => {
    drawer.querySelectorAll('.nav-m-panel:not(.nav-m-root)').forEach((p) => {
      p.classList.remove('is-active');
      p.inert = true;
    });
    drawer.querySelectorAll('.is-covered').forEach((p) => {
      p.classList.remove('is-covered');
      p.inert = false;
    });
    drawer.querySelectorAll('.nav-m-accordion').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };
  const toggleDrawer = (force) => {
    const open = typeof force === 'boolean' ? force : nav.getAttribute('aria-expanded') !== 'true';
    nav.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.inert = !open;
    hamburger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.style.overflowY = open && !isDesktop.matches ? 'hidden' : '';
    if (!open) resetDrawer();
  };
  hamburger.addEventListener('click', () => toggleDrawer());
  close.addEventListener('click', () => toggleDrawer(false));

  nav.append(bar, sectionsEl, drawer);

  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape') return;
    if (isDesktop.matches) {
      closeAllDrops(sectionsEl.querySelector('.nav-menu'));
      nav.querySelectorAll('.nav-account.is-open').forEach((a) => a.classList.remove('is-open'));
    } else toggleDrawer(false);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      closeAllDrops(sectionsEl.querySelector('.nav-menu'));
      nav.querySelectorAll('.nav-account.is-open').forEach((a) => a.classList.remove('is-open'));
    }
  });

  // reset state when crossing the desktop/mobile breakpoint
  isDesktop.addEventListener('change', () => {
    toggleDrawer(false);
    closeAllDrops(sectionsEl.querySelector('.nav-menu'));
    nav.querySelectorAll('.nav-account.is-open').forEach((a) => a.classList.remove('is-open'));
  });

  const wrapper = el('div', { class: 'nav-wrapper' }, nav);
  block.append(wrapper);
}
