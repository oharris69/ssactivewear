import { createOptimizedPicture } from '../../scripts/aem.js';
import { createVideoPlayer, getVideoSource, privacyEmbedSrc } from '../../scripts/scripts.js';

const RATIO_HOSTS = [/(^|\.)youtube(-nocookie)?\.com$/, /^youtu\.be$/, /(^|\.)vimeo\.com$/];

function toEmbedUrl(href) {
  // AEM Assets videos play in their player; video files (.mp4) in a native player
  const video = getVideoSource(href);
  if (video) return { src: video.src, kind: 'video', file: video.type === 'file' };
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol)) return null;
  const host = url.hostname.replace(/^www\./, '');

  if (host === 'youtu.be') {
    const id = url.pathname.slice(1);
    return { src: `https://www.youtube.com/embed/${id}${url.search}`, kind: 'video' };
  }
  if (/(^|\.)youtube(-nocookie)?\.com$/.test(host)) {
    const id = url.searchParams.get('v');
    if (id) {
      url.searchParams.delete('v');
      const rest = url.searchParams.toString();
      return { src: `https://www.youtube.com/embed/${id}${rest ? `?${rest}` : ''}`, kind: 'video' };
    }
    const short = url.pathname.match(/^\/shorts\/([^/]+)/);
    if (short) return { src: `https://www.youtube.com/embed/${short[1]}`, kind: 'video' };
    return { src: url.href, kind: 'video' };
  }
  if (/(^|\.)vimeo\.com$/.test(host) && host !== 'player.vimeo.com') {
    const id = url.pathname.split('/').filter(Boolean).find((p) => /^\d+$/.test(p));
    if (id) return { src: `https://player.vimeo.com/video/${id}`, kind: 'video' };
  }
  if (RATIO_HOSTS.some((re) => re.test(host))) return { src: url.href, kind: 'video' };
  if (/google\.[a-z.]+$/.test(host) && /\/maps/.test(url.pathname)) return { src: url.href, kind: 'map' };
  return { src: url.href, kind: 'page' };
}

function parseHeight(text) {
  const value = (text || '').trim();
  const ratio = value.match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/i);
  if (ratio) return { aspectRatio: `${ratio[1]} / ${ratio[2]}` };
  const size = value.match(/^(\d+(?:\.\d+)?)(px|vh|rem|em)?$/i);
  if (size) return { height: `${size[1]}${size[2] || 'px'}` };
  return null;
}

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

function createIframe(embed, title) {
  if (embed.file) return createVideoPlayer({ type: 'file', src: embed.src }, { title });
  const iframe = document.createElement('iframe');
  iframe.src = privacyEmbedSrc(embed.src);
  iframe.title = title || (embed.kind === 'video' ? 'Embedded video' : 'Embedded content');
  iframe.loading = 'lazy';
  iframe.setAttribute('allowfullscreen', '');
  if (embed.kind === 'video') {
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  }
  if (embed.kind === 'map') iframe.referrerPolicy = 'no-referrer-when-downgrade';
  return iframe;
}

function whenVisible(el, fn) {
  if (!('IntersectionObserver' in window)) {
    fn();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      fn();
    }
  }, { rootMargin: '200px' });
  observer.observe(el);
}

/**
 * Embed iframe: each row embeds one URL (YouTube, Vimeo, Google Maps or any page).
 * Row cells (any order, all optional except a link or iframe):
 * - a link (or an authored iframe) with the URL to embed
 * - an optional poster picture (click to load)
 * - an optional size: "16:9" style ratio or a height such as "800" / "800px"
 * - any other text is kept as a caption
 * Multiple rows render as a grid.
 * @param {Element} block
 */
export default function decorate(block) {
  const items = [];

  [...block.children].forEach((row) => {
    const existingIframe = row.querySelector('iframe');
    const link = row.querySelector('a[href]');
    const href = existingIframe?.getAttribute('src') || link?.href;
    const embed = href ? toEmbedUrl(href) : null;
    if (!embed) {
      if (row.textContent.trim() || row.querySelector('picture, img')) {
        const extra = document.createElement('div');
        extra.className = 'embed-iframe-caption';
        extra.append(...[...row.children].flatMap((c) => [...c.childNodes]));
        items.push(extra);
      }
      return;
    }

    const picture = row.querySelector('picture');
    let size = null;
    const captionNodes = [];
    [...row.children].forEach((cell) => {
      [...cell.childNodes].forEach((node) => {
        if (node.nodeType === 1 && (node === link || node.contains(link)
          || node === existingIframe || node.contains(existingIframe)
          || node === picture || node.contains(picture))) return;
        const text = node.textContent.trim();
        if (!text) return;
        const parsed = !size && parseHeight(text);
        if (parsed) {
          size = parsed;
          return;
        }
        captionNodes.push(node);
      });
    });

    const item = document.createElement('div');
    item.className = `embed-iframe-item embed-iframe-${embed.kind}`;
    const frame = document.createElement('div');
    frame.className = 'embed-iframe-frame';
    if (size?.aspectRatio) frame.style.aspectRatio = size.aspectRatio;
    if (size?.height) {
      frame.style.aspectRatio = 'auto';
      frame.style.height = size.height;
    }
    item.append(frame);

    const title = link?.textContent.trim() && link.textContent.trim() !== link.href
      ? link.textContent.trim() : existingIframe?.title;
    const load = () => {
      if (!frame.querySelector('iframe')) frame.replaceChildren(createIframe(embed, title));
    };

    if (picture) {
      const poster = document.createElement('button');
      poster.type = 'button';
      poster.className = 'embed-iframe-poster';
      poster.setAttribute('aria-label', title ? `Play ${title}` : 'Load embedded content');
      poster.append(picture);
      poster.addEventListener('click', () => {
        const iframe = createIframe(embed, title);
        if (iframe.tagName === 'VIDEO') {
          frame.replaceChildren(iframe);
          iframe.play().catch(() => {});
          return;
        }
        if (embed.kind === 'video') {
          const u = new URL(iframe.src);
          u.searchParams.set('autoplay', '1');
          iframe.src = u.href;
        }
        frame.replaceChildren(iframe);
      });
      frame.append(poster);
    } else {
      whenVisible(frame, load);
    }

    if (captionNodes.length) {
      const caption = document.createElement('div');
      caption.className = 'embed-iframe-caption';
      caption.append(...captionNodes);
      item.append(caption);
    }
    items.push(item);
  });

  block.replaceChildren(...items);
  if (block.querySelectorAll('.embed-iframe-item').length > 1) block.classList.add('is-grid');
  optimizePictures(block);
}
