/**
 * Footer block: fetches the footer fragment and builds the footer from its content.
 *
 * Fragment shape (flat, one top-level div per group, no classes):
 * - link columns: h2 + ul pairs
 * - signup: h3 + p (description) + p (field placeholder)
 * - selector: p (current label) + ul of links
 * - social: paragraphs holding linked images
 * - legal bar: a single ul of links (last group)
 */

import { buildDynamicMediaImages, getLocalePrefix, normalizeSiteLinks } from '../../scripts/scripts.js';

async function fetchFooterFragment() {
  // /content/ only when the page itself is a local workspace preview; root on DA / Edge
  // Delivery (picking up front avoids a failing request on every live page). Spanish pages
  // (/es-us/…) use the Spanish footer at /es-us/footer.
  const locale = getLocalePrefix();
  const local = window.location.pathname.startsWith('/content/');
  let base = `${local ? '/content' : ''}${locale}/`;
  let resp = await fetch(`${base}footer.plain.html`);
  if (!resp.ok && local) {
    base = `${locale}/`;
    resp = await fetch(`${base}footer.plain.html`);
  }
  if (!resp.ok) return null;
  const html = await resp.text();
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  buildDynamicMediaImages(wrapper);
  normalizeSiteLinks(wrapper);
  return { wrapper, base };
}

function resolveImages(root, basePath) {
  root.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:|\/|data:)/.test(src)) img.src = `${basePath}${src}`;
    img.loading = 'lazy';
    img.width = 30;
    img.height = 30;
  });
}

function classifyGroup(group) {
  if (group.querySelector('h2') && group.querySelector('ul')) return 'columns';
  if (group.querySelector('h3')) return 'signup';
  if (group.querySelector('img')) return 'social';
  const lead = group.querySelector(':scope > p');
  if (lead && !lead.querySelector('a') && group.querySelector('ul')) return 'selector';
  return 'list';
}

function buildColumns(group) {
  const nav = document.createElement('div');
  nav.className = 'footer-columns';
  group.querySelectorAll(':scope > h2').forEach((heading) => {
    const col = document.createElement('div');
    col.className = 'footer-column';
    const title = document.createElement('p');
    title.className = 'footer-column-heading';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'footer-column-toggle';
    toggle.textContent = heading.textContent;
    toggle.setAttribute('aria-expanded', 'false');
    title.append(toggle);
    col.append(title);
    const list = heading.nextElementSibling;
    if (list && list.tagName === 'UL') {
      list.className = 'footer-column-links';
      col.append(list);
      // mobile accordion: several groups may be open at once
      toggle.addEventListener('click', () => {
        const open = !col.classList.contains('is-open');
        col.style.setProperty('--footer-list-height', `${list.scrollHeight}px`);
        col.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    nav.append(col);
  });
  return nav;
}

function buildSignup(group) {
  const box = document.createElement('div');
  box.className = 'footer-signup';
  const heading = group.querySelector('h3');
  const paras = [...group.querySelectorAll(':scope > p')];
  const placeholder = paras.length > 1 ? paras.pop() : null;
  if (heading) {
    const title = document.createElement('p');
    title.className = 'footer-signup-title';
    title.textContent = heading.textContent;
    box.append(title);
  }
  paras.forEach((p) => {
    p.className = 'footer-signup-text';
    box.append(p);
  });
  const form = document.createElement('form');
  form.className = 'footer-signup-form';
  form.noValidate = false;
  const input = document.createElement('input');
  input.type = 'email';
  input.name = 'email';
  input.required = true;
  input.autocomplete = 'email';
  if (placeholder) {
    input.placeholder = placeholder.textContent.trim();
    input.setAttribute('aria-label', placeholder.textContent.trim());
  }
  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'footer-signup-submit';
  button.setAttribute('aria-label', 'Subscribe');
  form.append(input, button);
  const actionLink = group.querySelector('a[href]');
  if (actionLink) {
    form.action = actionLink.href;
    form.method = 'get';
  } else {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      input.reportValidity();
    });
  }
  box.append(form);
  return box;
}

function buildSelector(group) {
  const wrap = document.createElement('div');
  wrap.className = 'footer-selector';
  const lead = group.querySelector(':scope > p');
  const list = group.querySelector('ul');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'footer-selector-toggle';
  toggle.textContent = lead ? lead.textContent.trim() : '';
  toggle.setAttribute('aria-expanded', 'false');
  list.className = 'footer-selector-menu';
  // hover opens (as on the source); a click pins the menu open until clicked again or left
  let hovering = false;
  let pinned = false;
  const sync = () => toggle.setAttribute('aria-expanded', hovering || pinned ? 'true' : 'false');
  toggle.addEventListener('click', () => {
    pinned = hovering ? true : !pinned;
    sync();
  });
  wrap.addEventListener('mouseenter', () => {
    hovering = window.matchMedia('(hover: hover)').matches;
    sync();
  });
  wrap.addEventListener('mouseleave', () => {
    hovering = false;
    pinned = false;
    sync();
  });
  wrap.addEventListener('focusout', (e) => {
    if (!wrap.contains(e.relatedTarget)) {
      pinned = false;
      sync();
    }
  });
  wrap.append(toggle, list);
  return wrap;
}

function buildSocial(group) {
  const list = document.createElement('ul');
  list.className = 'footer-social';
  group.querySelectorAll('a').forEach((a) => {
    const li = document.createElement('li');
    const img = a.querySelector('img');
    if (img && img.alt) a.setAttribute('aria-label', img.alt);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    li.append(a);
    list.append(li);
  });
  return list;
}

function buildLegal(group) {
  const bar = document.createElement('div');
  bar.className = 'footer-legal';
  const inner = document.createElement('div');
  inner.className = 'footer-inner';
  const list = group.querySelector('ul') || document.createElement('ul');
  list.className = 'footer-legal-links';
  list.querySelectorAll('a[href="#"]').forEach((a) => a.classList.add('footer-privacy-choices'));
  inner.append(list);
  bar.append(inner);
  return bar;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const loaded = await fetchFooterFragment();
  block.textContent = '';
  if (!loaded) return;
  const { wrapper: fragment, base } = loaded;
  resolveImages(fragment, base);

  const groups = [...fragment.querySelectorAll(':scope > div')];
  const main = document.createElement('div');
  main.className = 'footer-main';
  const inner = document.createElement('div');
  inner.className = 'footer-inner footer-main-grid';
  const utility = document.createElement('div');
  utility.className = 'footer-utility';
  const utilityRow = document.createElement('div');
  utilityRow.className = 'footer-utility-row';
  let legal = null;

  groups.forEach((group, i) => {
    const kind = classifyGroup(group);
    if (kind === 'columns') inner.append(buildColumns(group));
    else if (kind === 'signup') utility.append(buildSignup(group));
    else if (kind === 'selector') utilityRow.append(buildSelector(group));
    else if (kind === 'social') utilityRow.append(buildSocial(group));
    else if (i === groups.length - 1) legal = buildLegal(group);
  });

  if (utilityRow.children.length) utility.append(utilityRow);
  inner.append(utility);
  main.append(inner);
  block.append(main);
  if (legal) block.append(legal);
}
