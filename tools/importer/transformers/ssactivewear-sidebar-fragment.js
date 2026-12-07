/* eslint-disable */
/* global WebImporter */
/**
 * Shared fragment: sidebar navigation.
 *
 * The left sidebar (three collapsible dropdown-nav groups: My Account, Support, This Is S&S) is
 * identical on every sidebar page (catalog `shared`, 24 pages, plus /about/privacypolicy where the
 * catalog missed it). It lives once as /fragments/sidebar-nav; each page gets a fragment block.
 *
 * Runs as a late (fragment) transformer: its beforeTransform runs after block discovery and takes
 * the dropdown-nav elements from payload.pageBlocks (never a selector, since section markers shift
 * positions). It parses them itself, because the import script skips a found element that is no
 * longer in the page.
 */
import dropdownNavParser from '../parsers/dropdown-nav.js';

export const FRAGMENT_PATH = '/fragments/sidebar-nav';
const BLOCK_NAME = 'dropdown-nav';

export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const { document, params } = payload;
  const blocks = (payload.pageBlocks || [])
    .filter((b) => b.name === BLOCK_NAME && b.element && element.contains(b.element));
  if (!blocks.length) return;

  const holder = document.createElement('div');
  const first = blocks[0].element;
  const anchor = document.createElement('div');
  first.before(anchor);

  blocks.forEach(({ element: el }) => {
    holder.append(el);
    try {
      dropdownNavParser(el, { document, url: payload.url, params });
    } catch (e) {
      console.error('sidebar-nav fragment: dropdown-nav parse failed', e);
    }
  });

  // Spanish pages (es-us.ssactivewear.com) get their own copy under /es-us/
  let fragmentPath = FRAGMENT_PATH;
  try {
    if (/^es-us\./i.test(new URL(params && params.originalURL).hostname)) fragmentPath = `/es-us${FRAGMENT_PATH}`;
  } catch (e) { /* keep the default path */ }
  const link = document.createElement('a');
  link.href = fragmentPath;
  link.textContent = fragmentPath;
  const fragmentBlock = WebImporter.Blocks.createBlock(document, { name: 'Fragment', cells: [[link]] });
  anchor.replaceWith(fragmentBlock);

  if (params) {
    params.fragments = params.fragments || [];
    if (!params.fragments.some((f) => f.path === fragmentPath)) {
      params.fragments.push({ element: holder, path: fragmentPath });
    }
  }
}
