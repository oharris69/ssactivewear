import {
  loadHeader,
  loadFooter,
  decorateIcons,
  decorateSections,
  decorateBlocks,
  decorateTemplateAndTheme,
  waitForFirstImage,
  loadSection,
  loadSections,
  loadCSS,
  buildBlock,
  readBlockConfig,
  toCamelCase,
  toClassName,
} from './aem.js';

if (window.trustedTypes && window.trustedTypes.createPolicy) {
  const innerTT = window.trustedTypes.createPolicy('tt-inner', {
    createHTML: (s) => s, // avoid stack overflow
  });

  window.trustedTypes.createPolicy('default', {
    createHTML: (input, type, sink) => {
      let processedInput = input;
      if (/srcdoc\s*=/i.test(processedInput)) {
        const doc = new DOMParser().parseFromString(innerTT.createHTML(processedInput), 'text/html');
        doc.querySelectorAll('iframe[srcdoc]').forEach((el) => el.removeAttribute('srcdoc'));
        processedInput = doc.body.innerHTML;
      }
      if (sink.includes('createContextualFragment') || sink.includes('Document write')) {
        const doc = new DOMParser().parseFromString(innerTT.createHTML(processedInput), 'text/html');
        doc.querySelectorAll('script').forEach((el) => el.remove());
        processedInput = doc.body.innerHTML;
      }
      return processedInput;
    },
    createScriptURL: (input) => input,
    createScript: (input) => input,
  });
}

/**
 * load fonts.css and set a session storage flag
 */
async function loadFonts() {
  await loadCSS(`${window.hlx.codeBasePath}/styles/fonts.css`);
  try {
    if (!window.location.hostname.includes('localhost')) sessionStorage.setItem('fonts-loaded', 'true');
  } catch (e) {
    // do nothing
  }
}

/**
 * Turns `/widgets/...` links into widget blocks.
 * @param {Element} main The container element
 */
function buildWidgetAutoBlocks(main) {
  const widgetLinks = [...main.querySelectorAll('a[href*="/widgets/"]')];
  widgetLinks.forEach((link) => {
    if (link.closest('.widget')) return;
    const newLink = link.cloneNode(true);
    const widgetBlock = buildBlock('widget', { elems: [newLink] });
    const p = link.closest('p');
    if (
      p
      && p.querySelectorAll('a').length === 1
      && p.querySelector('a') === link
      && p.textContent.trim() === link.textContent.trim()
    ) {
      p.replaceWith(widgetBlock);
    } else {
      link.replaceWith(widgetBlock);
    }
  });
}

// --- BEGIN DM/Scene7 auto-block v2 (excat-generated) ---
// Images picked from AEM Assets with Dynamic Media delivery arrive as links to the delivery URL
// (DA "link-image": <a href="https://delivery-p…/adobe/assets/urn:…/as/name.jpg" title="alt">).
// They are turned into responsive <picture> elements before any block decorates, so every block
// that takes an authored picture takes an AEM Assets one too. Blocks leave cross-origin pictures
// as they are (their createOptimizedPicture calls are same-origin only), so delivery URLs and
// their Smart Imaging stay intact. Adapted: no scripts/aem.js dispatcher (that file is vendored),
// and a lone link-image keeps its <p>, like a regular image.

const DM_BREAKPOINTS = [
  { media: '(min-width: 600px)', width: 2000 }, // desktop
  { width: 750 }, // mobile / fallback (no media)
];

function detectDynamicMediaUrl(urlStr) {
  if (typeof urlStr !== 'string') return false;
  if (!/^(https?:\/\/|\/\/)/i.test(urlStr)) return false;
  let u;
  try { u = new URL(urlStr, 'https://x/'); } catch { return false; }
  // Scene7 by path alone: sites CNAME vanity hosts to Scene7
  if (u.pathname.startsWith('/is/image/')) return 'scene7';
  if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(u.hostname)
      && u.pathname.startsWith('/adobe/assets/urn:')) {
    return 'dm-openapi';
  }
  return false;
}

function buildScene7Rendition(src, { width, format }) {
  // Edit the query string verbatim: URLSearchParams would encode Scene7's literal `$` parameters.
  // Path-style modifiers without a `?` (`…/16x9/500&qlt=60`) continue after the first `&`.
  const normalized = src.startsWith('//') ? `https:${src}` : src;
  const qIdx = normalized.indexOf('?');
  const sepIdx = qIdx >= 0 ? qIdx : normalized.indexOf('&');
  const sep = sepIdx >= 0 ? normalized[sepIdx] : '?';
  const base = sepIdx >= 0 ? normalized.slice(0, sepIdx) : normalized;
  const query = sepIdx >= 0 ? normalized.slice(sepIdx + 1) : '';
  const filtered = query.split('&').filter((p) => p).filter((p) => {
    const k = p.split('=')[0];
    return k !== 'wid' && k !== 'fmt';
  });
  filtered.push(`wid=${width}`);
  filtered.push(`fmt=${format}`);
  return `${base}${sep}${filtered.join('&')}`;
}

function buildDmOpenApiRendition(src, { width }) {
  const url = new URL(src, 'https://x/');
  // `…/original/as/` serves the stored file and ignores `width`; `…/as/` renders these formats
  if (/\.(jpe?g|png|webp|avif)$/i.test(url.pathname)) {
    url.pathname = url.pathname.replace(/^(\/adobe\/assets\/urn:[^/]+)\/original\/as\//, '$1/as/');
  }
  url.searchParams.set('width', String(width));
  return url.toString();
}

// The DM Open API host also serves videos (`…/urn:…/play`, video files): those stay links.
function isDynamicMediaImageUrl(urlStr) {
  const family = detectDynamicMediaUrl(urlStr);
  if (family !== 'dm-openapi') return family === 'scene7';
  const { pathname } = new URL(urlStr, 'https://x/');
  return /^\/adobe\/assets\/urn:[^/]+\/(original\/)?as\/[^/]+$/.test(pathname)
    && !/\.(mp4|m4v|mov|webm|m3u8|mpd)$/i.test(pathname);
}

function findDmOnAnchor(a) {
  if (!a || typeof a.getAttribute !== 'function') return null;
  const href = a.getAttribute('href') || '';
  if (isDynamicMediaImageUrl(href)) return { mode: 'unlinked', dmUrl: href };
  // a linked image: <a href="/page" title="DM-URL">alt</a>
  const title = a.getAttribute('title') || '';
  if (isDynamicMediaImageUrl(title)) return { mode: 'linked', dmUrl: title };
  return null;
}

// Link text the importer uses for an image without alt text: rendered as alt="".
const EMPTY_ALT_SENTINEL = 'Image without alt text';

function isUrlLike(text) {
  return /^(https?:)?\/\//i.test((text || '').trim());
}

// Alt: a DA link-image keeps it in `title`, older links in the link text; a URL is never the alt.
function dmAnchorAlt({ mode, title, text }) {
  const trimmedTitle = (title || '').trim();
  const trimmedText = (text || '').trim();
  if (mode === 'unlinked' && trimmedTitle && trimmedTitle !== trimmedText && !isUrlLike(trimmedTitle)) {
    return trimmedTitle;
  }
  if (isUrlLike(trimmedText)) return '';
  return trimmedText === EMPTY_ALT_SENTINEL ? '' : trimmedText;
}

// DA's canvas stamps data-image-index/-version on each image and link-image so its layout mode
// can select and replace it: they have to end up on the rendered `picture img`.
function copyImageDataAttributes(from, to) {
  if (!from || !to || !from.attributes) return 0;
  let copied = 0;
  [...from.attributes].forEach((attr) => {
    if (attr.name.startsWith('data-image-')) {
      to.setAttribute(attr.name, attr.value);
      copied += 1;
    }
  });
  return copied;
}

function carryImageDataAttributes(removed, added) {
  const imgOf = (node) => {
    if (!node || node.nodeType !== 1) return null;
    if (node.tagName === 'IMG') return node;
    return node.tagName === 'PICTURE' ? node.querySelector('img') : null;
  };
  const from = imgOf(removed);
  const to = imgOf(added);
  if (!from || !to || to.hasAttribute('data-image-index')) return false;
  return copyImageDataAttributes(from, to) > 0;
}

// Blocks that rebuild a picture (`picture.replaceWith(createOptimizedPicture(...))`) drop the
// data-image-* attributes: only in DA's canvas (where they exist), carry them onto the new one.
const DM_OBSERVED_MAINS = new WeakSet();
function keepImageDataOnPictureSwap(main) {
  if (typeof MutationObserver === 'undefined' || DM_OBSERVED_MAINS.has(main)) return;
  if (!main.querySelector('[data-image-index]')) return;
  DM_OBSERVED_MAINS.add(main);
  new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.removedNodes.length === 1 && record.addedNodes.length === 1) {
        carryImageDataAttributes(record.removedNodes[0], record.addedNodes[0]);
      }
    });
  }).observe(main, { childList: true, subtree: true });
}

/**
 * Blocks that rebuild a picture (`picture.replaceWith(createOptimizedPicture(...))`) drop the
 * width and height Edge Delivery sets on every image, so the browser can't reserve its space and
 * the page shifts when it loads. Carries them onto the new image (all pages, all blocks).
 * @param {Element} main
 */
const SIZE_OBSERVED_MAINS = new WeakSet();
function keepImageSizeOnPictureSwap(main) {
  if (typeof MutationObserver === 'undefined' || SIZE_OBSERVED_MAINS.has(main)) return;
  SIZE_OBSERVED_MAINS.add(main);
  const imgOf = (node) => {
    if (node?.nodeType !== 1) return null;
    return node.tagName === 'IMG' ? node : node.querySelector?.(':scope > img');
  };
  new MutationObserver((records) => {
    records.forEach(({ removedNodes, addedNodes }) => {
      if (removedNodes.length !== 1 || addedNodes.length !== 1) return;
      const from = imgOf(removedNodes[0]);
      const to = imgOf(addedNodes[0]);
      if (!from || !to || to.hasAttribute('width') || to.hasAttribute('height')) return;
      const width = from.getAttribute('width');
      const height = from.getAttribute('height');
      if (!width || !height) return;
      to.setAttribute('width', width);
      to.setAttribute('height', height);
    });
  }).observe(main, { childList: true, subtree: true });
}

function appendSource(picture, { type, srcset, media }) {
  const source = document.createElement('source');
  if (type) source.type = type;
  source.srcset = srcset;
  if (media) source.setAttribute('media', media);
  picture.append(source);
}

function renderScene7Picture(src, alt) {
  const picture = document.createElement('picture');
  DM_BREAKPOINTS.forEach((bp) => appendSource(picture, {
    type: 'image/webp',
    srcset: buildScene7Rendition(src, { width: bp.width, format: 'webp' }),
    media: bp.media,
  }));
  DM_BREAKPOINTS.forEach((bp) => appendSource(picture, {
    type: 'image/jpeg',
    srcset: buildScene7Rendition(src, { width: bp.width, format: 'jpg' }),
    media: bp.media,
  }));
  const img = document.createElement('img');
  img.src = buildScene7Rendition(src, { width: 750, format: 'jpg' });
  img.alt = alt;
  img.loading = 'lazy';
  picture.append(img);
  return picture;
}

function renderDmOpenApiPicture(src, alt) {
  const picture = document.createElement('picture');
  DM_BREAKPOINTS.forEach((bp) => appendSource(picture, {
    srcset: buildDmOpenApiRendition(src, { width: bp.width }),
    media: bp.media,
  }));
  const img = document.createElement('img');
  img.src = buildDmOpenApiRendition(src, { width: 750 });
  img.alt = alt;
  img.loading = 'lazy';
  picture.append(img);
  return picture;
}

/**
 * Turns links to Dynamic Media / AEM Assets delivery images into pictures (see above).
 * Also used by the header and footer for their fragments.
 * @param {Element} main The container element
 */
export function buildDynamicMediaImages(main) {
  main.querySelectorAll('a').forEach((a) => {
    const match = findDmOnAnchor(a);
    if (!match) return;
    const { mode, dmUrl } = match;
    const alt = dmAnchorAlt({ mode, title: a.getAttribute('title'), text: a.textContent });
    const picture = detectDynamicMediaUrl(dmUrl) === 'scene7'
      ? renderScene7Picture(dmUrl, alt)
      : renderDmOpenApiPicture(dmUrl, alt);
    copyImageDataAttributes(a, picture.querySelector('img'));
    if (mode === 'linked') {
      // keep the link, drop the consumed DM URL from its title
      a.removeAttribute('title');
      a.replaceChildren(picture);
      return;
    }
    a.replaceWith(picture);
  });
  keepImageDataOnPictureSwap(main);
}
// --- END DM/Scene7 auto-block v2 ---

/**
 * Builds all synthetic blocks in a container element.
 * @param {Element} main The container element
 */
function buildAutoBlocks(main) {
  try {
    // first, so blocks and the fragment / widget auto-blocks see AEM Assets images as pictures
    buildDynamicMediaImages(main);
    // auto load `*/fragments/*` references
    const fragments = [...main.querySelectorAll('a[href*="/fragments/"]')].filter((f) => !f.closest('.fragment'));
    if (fragments.length > 0) {
      // eslint-disable-next-line import/no-cycle
      import('../blocks/fragment/fragment.js').then(({ loadFragment }) => {
        fragments.forEach(async (fragment) => {
          try {
            const { pathname } = new URL(fragment.href);
            const frag = await loadFragment(pathname);
            fragment.parentElement.replaceWith(...frag.children);
          } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Fragment loading failed', error);
          }
        });
      });
    }
    buildWidgetAutoBlocks(main);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Auto Blocking failed', error);
  }
}

/**
 * Decorates formatted links to style them as buttons.
 * @param {HTMLElement} main The main container element
 */
function decorateButtons(main) {
  main.querySelectorAll('p a[href]').forEach((a) => {
    a.title = a.title || a.textContent;
    const p = a.closest('p');
    const text = a.textContent.trim();

    // quick structural checks
    if (a.querySelector('img') || p.textContent.trim() !== text) return;

    // skip URL display links
    try {
      if (new URL(a.href).href === new URL(text, window.location).href) return;
    } catch { /* continue */ }

    // require authored formatting for buttonization
    const strong = a.closest('strong');
    const em = a.closest('em');
    if (!strong && !em) return;

    p.className = 'button-wrapper';
    a.className = 'button';
    if (strong && em) { // high-impact call-to-action
      a.classList.add('accent');
      const outer = strong.contains(em) ? strong : em;
      outer.replaceWith(a);
    } else if (strong) {
      a.classList.add('primary');
      strong.replaceWith(a);
    } else {
      a.classList.add('secondary');
      em.replaceWith(a);
    }
  });
}

/**
 * Applies Section Metadata blocks to their section (style classes and data attributes),
 * then removes them. The vendored aem.js decorateSections does not handle them.
 * @param {Element} main The main element
 */
function decorateSectionMetadata(main) {
  main.querySelectorAll(':scope > div.section div.section-metadata').forEach((sectionMeta) => {
    const section = sectionMeta.closest('.section');
    const meta = readBlockConfig(sectionMeta);
    Object.keys(meta).forEach((key) => {
      if (key === 'style') {
        meta.style.split(',').filter((style) => style).map((style) => toClassName(style.trim()))
          .forEach((style) => section.classList.add(style));
      } else {
        section.dataset[toCamelCase(key)] = meta[key];
      }
    });
    const wrapper = sectionMeta.parentElement;
    sectionMeta.remove();
    if (wrapper && wrapper !== section && !wrapper.children.length) wrapper.remove();
  });
}

/**
 * The language folder of the current page: '/es-us' for Spanish pages (also in the local workspace
 * preview under /content/es-us/), '' for English.
 * @returns {string}
 */
export function getLocalePrefix() {
  const path = window.location.pathname.replace(/^\/content(?=\/)/, '');
  return /^\/es-us(\/|$)/.test(path) ? '/es-us' : '';
}

/**
 * Embed URL without third-party tracking cookies: Vimeo players get "do not track" (dnt=1).
 * @param {string} src The embed URL
 * @returns {string}
 */
export function privacyEmbedSrc(src) {
  try {
    const url = new URL(src, window.location.href);
    if (/(^|\.)vimeo\.com$/.test(url.hostname)) url.searchParams.set('dnt', '1');
    return url.href;
  } catch (e) {
    return src;
  }
}

const VIDEO_FILE_RE = /\.(mp4|m4v|webm|mov|ogv)$/i;

/**
 * What an authored video link points at: an AEM Assets (Dynamic Media OpenAPI) video, played in
 * its adaptive-streaming player, or a video file (e.g. an .mp4 uploaded to DA). YouTube and Vimeo
 * links are not covered here: blocks embed those themselves.
 * @param {string} href The link
 * @returns {{type: 'player'|'file', src: string}|null}
 */
export function getVideoSource(href) {
  let url;
  try { url = new URL(href, window.location.href); } catch (e) { return null; }
  if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(url.hostname)) {
    // …/urn:…/play is the player; a link to the video file itself plays in the player too
    const m = url.pathname.match(/^\/adobe\/assets\/(urn:[^/]+)(\/.*)?$/);
    if (!m || !(/^\/play\/?$/.test(m[2] || '') || VIDEO_FILE_RE.test(url.pathname))) return null;
    return { type: 'player', src: `${url.origin}/adobe/assets/${m[1]}/play` };
  }
  if (/^https?:$/.test(url.protocol) && VIDEO_FILE_RE.test(url.pathname)) return { type: 'file', src: url.href };
  return null;
}

/**
 * Builds the element that plays a video from getVideoSource().
 * @param {{type: string, src: string}} source
 * @param {Object} [options]
 * @param {string} [options.title] Accessible name
 * @param {string} [options.poster] Poster image URL (video files)
 * @param {boolean} [options.ambient] Muted, looping and autoplaying (unless the visitor prefers
 *   reduced motion), with controls so it can be paused
 * @returns {HTMLElement}
 */
export function createVideoPlayer(source, { title, poster, ambient } = {}) {
  if (source.type === 'player') {
    const iframe = document.createElement('iframe');
    iframe.src = source.src;
    iframe.title = title || 'Video';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iframe.setAttribute('allowfullscreen', '');
    return iframe;
  }
  const video = document.createElement('video');
  video.src = source.src;
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  if (title) video.setAttribute('aria-label', title);
  if (poster) {
    video.poster = poster;
    video.preload = 'none';
  }
  if (ambient) {
    video.muted = true;
    video.loop = true;
    video.autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return video;
}

const PLAYER_HOST_RE = /(^|\.)(youtube(-nocookie)?\.com|youtu\.be|vimeo\.com)$/i;

/**
 * A video player link (Vimeo, YouTube or an AEM Assets video) as the iframe URL a click-to-play
 * player loads. Video files are not players: see getVideoSource().
 * @param {string} href The authored link
 * @returns {{src: string, kind: 'vimeo'|'youtube'|'aem'}|null}
 */
export function getPlayerEmbed(href) {
  const source = getVideoSource(href);
  if (source) return source.type === 'player' ? { src: source.src, kind: 'aem' } : null;
  let url;
  try { url = new URL(href, window.location.href); } catch (e) { return null; }
  if (!PLAYER_HOST_RE.test(url.hostname)) return null;
  const host = url.hostname.replace(/^www\./, '');
  if (/vimeo\.com$/.test(host)) {
    if (host === 'player.vimeo.com') return { src: url.href, kind: 'vimeo' };
    const id = url.pathname.split('/').filter(Boolean).find((p) => /^\d+$/.test(p));
    return id ? { src: `https://player.vimeo.com/video/${id}`, kind: 'vimeo' } : null;
  }
  let id = host === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v');
  if (!id) id = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
  return id ? { src: `https://www.youtube.com/embed/${id}`, kind: 'youtube' } : null;
}

/**
 * The provider's own thumbnail (and, for Vimeo, title) for a player without an authored poster.
 * Vimeo thumbnails also get `at(width)`, the same image at another width, so phones can
 * download a smaller one (see createPosterImage).
 * @param {{src: string, kind: string}} embed From getPlayerEmbed()
 * @returns {Promise<{src: string, at?: function(number): string, title?: string}|null>}
 */
export async function getPlayerPoster(embed) {
  if (embed.kind === 'youtube') {
    const id = new URL(embed.src).pathname.split('/').pop();
    return id ? { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` } : null;
  }
  if (embed.kind !== 'vimeo') return null;
  try {
    const resp = await fetch(`https://vimeo.com/api/oembed.json?width=1280&url=${encodeURIComponent(embed.src)}`);
    if (!resp.ok) return null;
    const data = await resp.json();
    // upload names often end in the export size ("… -1920x1080"): not part of the title
    const title = (data.title || '').replace(/\s*-?\s*\d{3,4}x\d{3,4}$/, '').trim();
    const thumb = data.thumbnail_url;
    if (!thumb) return null;
    // Vimeo thumbnail URLs carry their width ("…-d_1280"): the same image is served at any width
    const sized = /-d_\d+(x\d+)?(?=[?#]|$)/;
    const at = sized.test(thumb) ? (w) => thumb.replace(sized, `-d_${w}`) : undefined;
    return { src: thumb, at, title };
  } catch (e) {
    return null;
  }
}

/**
 * The poster image for a provider thumbnail from getPlayerPoster(). When the provider can resize
 * it, smaller screens get a smaller image: a <picture> with one source per breakpoint.
 * @param {{src: string, at?: function(number): string}} poster From getPlayerPoster()
 * @param {Array<[number, number]>} breakpoints [max viewport width, image width], smallest first
 * @param {number} width Image width for larger screens
 * @returns {{element: Element, img: HTMLImageElement}} element to insert, and its <img>
 */
export function createPosterImage(poster, breakpoints, width) {
  const img = document.createElement('img');
  img.alt = '';
  // provider thumbnails are 16:9; the size lets the browser reserve the space before it loads
  img.width = width;
  img.height = Math.round((width * 9) / 16);
  if (!poster.at) {
    img.src = poster.src;
    return { element: img, img };
  }
  const picture = document.createElement('picture');
  breakpoints.forEach(([maxWidth, w]) => {
    const source = document.createElement('source');
    source.media = `(max-width: ${maxWidth}px)`;
    source.srcset = poster.at(w);
    picture.append(source);
  });
  img.src = poster.at(width);
  picture.append(img);
  return { element: picture, img };
}

/**
 * The player iframe a click-to-play button loads: starts playing, no Vimeo tracking cookies.
 * @param {{src: string}} embed From getPlayerEmbed()
 * @param {string} title Accessible name
 * @returns {HTMLIFrameElement}
 */
export function createPlayerFrame(embed, title) {
  const url = new URL(privacyEmbedSrc(embed.src));
  url.searchParams.set('autoplay', '1');
  const iframe = document.createElement('iframe');
  iframe.src = url.href;
  iframe.title = title || 'Video';
  iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  iframe.setAttribute('allowfullscreen', '');
  return iframe;
}

/**
 * Edge Delivery page paths are lowercase with hyphens, but migrated content still links to the
 * source site's paths (e.g. /ps/tops-t_shirts). Rewrites same-site links to the Edge path so they
 * don't 404. Leaves other hosts, files (.pdf, …) and in-page anchors alone.
 * @param {Element} root The element whose links to fix
 */
export function normalizeSiteLinks(root) {
  root.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) return;
    let url;
    try { url = new URL(href, window.location.href); } catch (e) { return; }
    if (url.origin !== window.location.origin) return;
    const { pathname } = url;
    if (/\.[a-z0-9]{2,5}$/i.test(pathname)) return;
    const fixed = pathname.toLowerCase().replace(/[^a-z0-9/]+/g, '-').replace(/-+(\/|$)/g, '$1');
    if (fixed === pathname) return;
    url.pathname = fixed;
    a.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
  });
}

/**
 * Marks default content made of exactly a lone photo followed by the page h1 (careers-style
 * page title), so CSS can style it without sibling selectors (which break in the editor).
 * @param {Element} main The main element
 */
function decorateHeroTitles(main) {
  main.querySelectorAll(':scope > .section > .default-content-wrapper').forEach((wrapper) => {
    const [image, title, ...rest] = wrapper.children;
    if (rest.length || image?.tagName !== 'P' || title?.tagName !== 'H1') return;
    const onlyPicture = image.children.length === 1 && image.firstElementChild.tagName === 'PICTURE'
      && !image.textContent.trim();
    if (!onlyPicture) return;
    wrapper.classList.add('hero-title');
    image.classList.add('hero-title-image');
  });
}

/**
 * Decorates the main element.
 * @param {Element} main The main element
 */
// eslint-disable-next-line import/prefer-default-export
export function decorateMain(main) {
  keepImageSizeOnPictureSwap(main);
  decorateIcons(main);
  buildAutoBlocks(main);
  decorateSections(main);
  decorateSectionMetadata(main);
  decorateHeroTitles(main);
  normalizeSiteLinks(main);
  decorateBlocks(main);
  decorateButtons(main);
}

/**
 * Loads everything needed to get to LCP.
 * @param {Element} doc The container element
 */
async function loadEager(doc) {
  document.documentElement.lang = getLocalePrefix() === '/es-us' ? 'es' : 'en';
  decorateTemplateAndTheme();
  const main = doc.querySelector('main');
  if (main) {
    decorateMain(main);
    document.body.classList.add('appear');
    await loadSection(main.querySelector('.section'), waitForFirstImage);
  }

  try {
    /* if desktop (proxy for fast connection) or fonts already loaded, load fonts.css */
    if (window.innerWidth >= 900 || sessionStorage.getItem('fonts-loaded')) {
      loadFonts();
    }
  } catch (e) {
    // do nothing
  }
}

/**
 * Loads everything that doesn't need to be delayed.
 * @param {Element} doc The container element
 */
async function loadLazy(doc) {
  loadHeader(doc.querySelector('body > header'));

  const main = doc.querySelector('main');
  await loadSections(main);

  const { hash } = window.location;
  const element = hash ? doc.getElementById(hash.substring(1)) : false;
  if (hash && element) element.scrollIntoView();

  loadFooter(doc.querySelector('body > footer'));

  loadCSS(`${window.hlx.codeBasePath}/styles/lazy-styles.css`);
  loadFonts();
}

/**
 * Loads everything that happens a lot later,
 * without impacting the user experience.
 */
function loadDelayed() {
  import('./consent-check.js');
  // load anything that can be postponed to the latest here
}

async function loadPage() {
  await loadEager(document);
  await loadLazy(document);
  loadDelayed();
}

loadPage();
