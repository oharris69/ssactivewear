/**
 * revamp-brands — the brand signage belt: two rows of logo tiles running in opposite
 * directions, pausable (button + hover + keyboard focus). Under reduced motion the belt
 * rests as a static wrapped grid. Section head (h2 + p) and the "Shop All Brands" link are
 * default content around the block, styled in place.
 *
 * Block rows (one per brand): logo image | link to the brand page (link text = brand name,
 * used as the tile's accessible name). Rows are split evenly between the two belt rows.
 * Clone tracks are presentational (aria-hidden, not focusable, alt="").
 * @ew-exempt <span> Pause / Play — runtime control labels, not authored content
 */
import { initRevamp, markHead, markReveal } from '../../scripts/revamp.js';

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  return el;
}

function buildTile(row) {
  const pic = row.querySelector('picture') || row.querySelector('img');
  const link = row.querySelector('a');
  if (!link) return null;
  const tile = document.createElement('li');
  tile.className = 'brand-tile';
  if (pic) {
    const media = document.createElement('div');
    media.className = 'brand-logo';
    media.setAttribute('aria-hidden', 'true');
    media.append(pic);
    tile.append(media);
  }
  const label = document.createElement('div');
  label.className = 'brand-link';
  label.append(link.closest('p') || link);
  tile.append(label);
  return tile;
}

function buildRow(tiles, dir) {
  const row = document.createElement('div');
  row.className = `marquee-row marquee-row-${dir}`;
  const track = document.createElement('ul');
  track.className = 'marquee-track';
  track.append(...tiles);
  const dup = stripInstrumentation(track.cloneNode(true));
  dup.classList.add('marquee-dup');
  dup.setAttribute('aria-hidden', 'true');
  // presentational copy: no words, no links, no focus stops (the originals carry them)
  dup.querySelectorAll('a').forEach((a) => {
    a.removeAttribute('href');
    a.removeAttribute('title');
    a.textContent = '';
  });
  dup.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
  row.append(track, dup);
  return row;
}

export default async function decorate(block) {
  await initRevamp();
  const tiles = [...block.children].map(buildTile).filter(Boolean);
  const half = Math.ceil(tiles.length / 2);

  const marquee = document.createElement('div');
  marquee.className = 'marquee';
  marquee.setAttribute('role', 'region');
  marquee.setAttribute('aria-label', 'Featured brands');
  marquee.append(buildRow(tiles.slice(0, half), 'ltr'));
  if (tiles.length > half) marquee.append(buildRow(tiles.slice(half), 'rtl'));

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'marquee-toggle';
  toggle.setAttribute('aria-pressed', 'false');
  toggle.setAttribute('aria-label', 'Pause brand belt');
  toggle.innerHTML = '<span class="marquee-toggle-pause" aria-hidden="true">Pause</span>'
    + '<span class="marquee-toggle-play" aria-hidden="true">Play</span>';
  toggle.addEventListener('click', () => {
    const paused = toggle.getAttribute('aria-pressed') !== 'true';
    toggle.setAttribute('aria-pressed', String(paused));
    marquee.classList.toggle('is-paused', paused);
  });
  marquee.append(toggle);

  const wrap = document.createElement('div');
  wrap.className = 'rv-wrap';
  wrap.append(marquee);
  block.replaceChildren(wrap);

  const section = block.closest('.section');
  section?.querySelectorAll('.default-content-wrapper').forEach((wrapper) => {
    wrapper.querySelectorAll('h2').forEach((h) => markHead(h));
    wrapper.querySelectorAll('p').forEach((p) => markReveal(p));
  });
}
