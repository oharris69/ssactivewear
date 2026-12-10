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

/**
 * A video link on its own line (an AEM Assets video or a video file) plays in place, muted and
 * looping like the source's intro videos, with controls. A picture in the same cell is the
 * poster of a video file.
 */
function embedVideoLinks(cell) {
  let found = false;
  cell.querySelectorAll('a[href]').forEach((a) => {
    const source = getVideoSource(a.href);
    if (!source) return;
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
  const media = cell.querySelector('picture, iframe, video');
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
      const embedded = embedVideoLinks(cell) ? isMediaCell(cell) : embedLoneLink(cell);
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
