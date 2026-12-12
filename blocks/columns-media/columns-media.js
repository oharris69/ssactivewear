import { createOptimizedPicture } from '../../scripts/aem.js';
import { createVideoPlayer, getVideoSource, privacyEmbedSrc } from '../../scripts/scripts.js';

/**
 * Columns Media: a text column beside a media column (image, video or embedded form/iframe).
 * Options (block classes) are CSS-only looks with no structural change: dark and image-left
 * put the media first on mobile; dark-2, dark-3, grey, alt, image are styling hooks.
 */
const VIDEO_RE = /\.(mp4|webm|ogg)(\?|#|$)/i;
const EMBED_RE = /(youtube\.com|youtu\.be|vimeo\.com|player\.|\/embed\/|forms?\.|hsforms|jotform|typeform)/i;

function embedUrl(href) {
  try {
    const url = new URL(href, window.location.href);
    if (url.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    }
    if (url.hostname.includes('youtube.com') && url.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${url.searchParams.get('v')}`;
    }
    if (url.hostname === 'vimeo.com') {
      return `https://player.vimeo.com/video${url.pathname}`;
    }
    return url.href;
  } catch {
    return null;
  }
}

const PLAYER_HOST_RE = /(^|\.)(youtube(-nocookie)?\.com|youtu\.be|vimeo\.com)$/i;

/** A Vimeo, YouTube or AEM Assets video player link, as the iframe URL to load on click. */
function playerEmbed(href) {
  const source = getVideoSource(href);
  if (source) return source.type === 'player' ? { src: source.src, kind: 'aem' } : null;
  let url;
  try { url = new URL(href, window.location.href); } catch { return null; }
  if (!PLAYER_HOST_RE.test(url.hostname)) return null;
  const src = embedUrl(href);
  if (!src) return null;
  return { src, kind: /vimeo/i.test(url.hostname) ? 'vimeo' : 'youtube' };
}

/** The provider's own thumbnail and title, when the author added no poster image. */
async function providerPoster(embed) {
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
    return data.thumbnail_url ? { src: data.thumbnail_url, title } : null;
  } catch {
    return null;
  }
}

/**
 * Video players (Vimeo, YouTube, AEM Assets) load only when the visitor presses play: until then
 * the cell shows a poster with a play button. The poster is the picture authored in the same cell,
 * otherwise the provider's thumbnail.
 */
function buildPlayerFacade(embed, { title, picture }) {
  const wrap = document.createElement('div');
  wrap.className = 'columns-media-player';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'columns-media-play';
  const setLabel = (name) => button.setAttribute('aria-label', name ? `Play video: ${name}` : 'Play video');
  setLabel(title);
  if (picture) {
    button.append(picture);
  } else {
    providerPoster(embed).then((poster) => {
      if (!poster || !button.isConnected) return;
      const img = document.createElement('img');
      img.src = poster.src;
      img.alt = '';
      img.loading = 'lazy';
      button.prepend(img);
      if (!title && poster.title) setLabel(poster.title);
    });
  }
  button.addEventListener('click', () => {
    const url = new URL(privacyEmbedSrc(embed.src));
    url.searchParams.set('autoplay', '1');
    const iframe = document.createElement('iframe');
    iframe.src = url.href;
    iframe.title = title || button.getAttribute('aria-label').replace(/^Play video: /, '') || 'Video';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iframe.setAttribute('allowfullscreen', '');
    wrap.replaceChildren(iframe);
    iframe.focus();
  });
  wrap.append(button);
  return wrap;
}

/** Turns video player links in a cell into click-to-play players. */
function embedPlayers(cell) {
  let found = false;
  cell.querySelectorAll('a[href]').forEach((a) => {
    const embed = playerEmbed(a.href);
    if (!embed) return;
    const parent = a.parentElement;
    const alone = parent === cell || parent.textContent.trim() === a.textContent.trim();
    if (!alone) return;
    const holder = parent === cell ? a : parent;
    const text = a.textContent.trim();
    const title = (a.title && a.title !== text ? a.title : '') || (/^(https?:)?\/\//.test(text) ? '' : text);
    const picture = cell.querySelector('picture');
    if (picture) {
      const wrapper = picture.parentElement;
      picture.remove();
      const empty = !wrapper.textContent.trim() && !wrapper.children.length;
      if (wrapper !== cell && empty) wrapper.remove();
    }
    holder.replaceWith(buildPlayerFacade(embed, { title, picture }));
    found = true;
  });
  return found;
}

/**
 * A video file link on its own line (an .mp4 from DA, or an AEM Assets original) plays in place,
 * muted and looping like the source's intro videos, with controls. A picture in the same cell is
 * its poster.
 */
function embedVideoLinks(cell) {
  let found = false;
  cell.querySelectorAll('a[href]').forEach((a) => {
    const source = getVideoSource(a.href);
    if (!source || source.type !== 'file') return;
    const parent = a.parentElement;
    const alone = parent !== cell && parent.textContent.trim() === a.textContent.trim();
    const holder = alone ? parent : a;
    const text = a.textContent.trim();
    const title = (a.title && a.title !== text ? a.title : '') || (/^(https?:)?\/\//.test(text) ? '' : text);
    const picture = source.type === 'file' ? cell.querySelector('picture') : null;
    const poster = picture?.querySelector('img')?.src;
    const player = createVideoPlayer(source, { title, poster, ambient: true });
    player.classList.add('columns-media-video');
    holder.replaceWith(player);
    if (picture) {
      const wrapper = picture.parentElement;
      picture.remove();
      const empty = !wrapper.textContent.trim() && !wrapper.children.length;
      if (wrapper !== cell && empty) wrapper.remove();
    }
    found = true;
  });
  return found;
}

/** Turn a cell that holds only a media link into an embedded video/iframe. */
function embedLoneLink(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1 || cell.querySelector('picture, iframe, video')) return false;
  const link = links[0];
  if (cell.textContent.trim() !== link.textContent.trim()) return false;
  const { href } = link;
  if (VIDEO_RE.test(href)) {
    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'metadata';
    video.src = href;
    cell.replaceChildren(video);
    return true;
  }
  if (EMBED_RE.test(href)) {
    const src = embedUrl(href);
    if (!src) return false;
    const iframe = document.createElement('iframe');
    iframe.src = privacyEmbedSrc(src);
    iframe.loading = 'lazy';
    iframe.title = link.title || link.textContent.trim() || 'Embedded content';
    iframe.setAttribute('allowfullscreen', '');
    cell.replaceChildren(iframe);
    return true;
  }
  return false;
}

function isMediaCell(cell) {
  const media = cell.querySelector('picture, iframe, video, .columns-media-player');
  if (!media) return false;
  const text = [...cell.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li')]
    .some((el) => el.textContent.trim() && !el.querySelector('picture, iframe, video'));
  return !text;
}

export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  if (!rows.length) return;

  const colCount = Math.max(...rows.map((row) => row.children.length));
  block.classList.add(`columns-media-${colCount}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-media-row');
    [...row.children].forEach((cell) => {
      const player = embedPlayers(cell);
      const fileVideo = embedVideoLinks(cell);
      const embedded = player || fileVideo ? isMediaCell(cell) : embedLoneLink(cell);
      if (embedded || isMediaCell(cell)) {
        cell.classList.add('columns-media-media');
        if (cell.querySelector('iframe:not(.columns-media-video)')) cell.classList.add('columns-media-embed');
      } else {
        cell.classList.add('columns-media-text');
        // tag legend entries and check-list lines by position, so CSS never relies on
        // sibling order (the editor wraps each element and breaks positional selectors)
        cell.querySelectorAll(':scope > h5').forEach((h5, i) => {
          h5.classList.add(`columns-media-legend-${['first', 'second'][i] || 'rest'}`);
        });
        cell.querySelectorAll(':scope > p').forEach((p, i) => {
          p.classList.add(i % 2 === 0 ? 'columns-media-line-odd' : 'columns-media-line-even');
          if (i === 0 && p === cell.firstElementChild) p.classList.add('columns-media-line-first');
        });
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}
