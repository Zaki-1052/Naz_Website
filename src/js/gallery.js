// src/js/gallery.js — manifest-driven height-balanced column gallery with lightbox.
// Reads the built manifest (dist/content/*.json, which carries build-injected w/h),
// buckets items into height-balanced columns, and re-buckets only when the
// column count changes at the 768px breakpoint.
(() => {
  const IMAGE_CDN_WIDTHS = [400, 800, 1200];
  const DESKTOP = window.matchMedia('(min-width: 769px)');

  const mount = document.getElementById('gallery');
  if (!mount) return;

  let items = [];
  let lightbox = null;
  let currentIndex = 0;
  let lastFocused = null;

  function cdnSrcset(src) {
    return IMAGE_CDN_WIDTHS
      .map((w) => `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&fm=webp ${w}w`)
      .join(', ');
  }

  function bucketColumns(list, numCols) {
    const heights = new Array(numCols).fill(0);
    const cols = Array.from({ length: numCols }, () => []);
    list.forEach((item, index) => {
      const shortest = heights.indexOf(Math.min(...heights));
      cols[shortest].push({ item, index });
      heights[shortest] += item.h / item.w;
    });
    return cols;
  }

  function render() {
    const numCols = DESKTOP.matches ? 3 : 2;
    mount.replaceChildren();
    for (const col of bucketColumns(items, numCols)) {
      const colEl = document.createElement('div');
      colEl.className = 'gallery-col';
      for (const { item, index } of col) {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'gallery-tile';
        tile.setAttribute('aria-label', `View larger: ${item.alt}`);
        tile.addEventListener('click', () => openLightbox(index, tile));

        const img = document.createElement('img');
        img.src = item.src;
        img.srcset = cdnSrcset(item.src);
        img.sizes = '(min-width: 769px) 33vw, 50vw';
        img.alt = item.alt;
        img.loading = 'lazy';
        img.width = item.w;
        img.height = item.h;
        // Off Netlify (local preview) the Image CDN endpoint 404s; fall back to the stored file.
        img.addEventListener('error', () => {
          img.removeAttribute('srcset');
          img.removeAttribute('sizes');
          img.src = item.src;
        }, { once: true });

        tile.appendChild(img);
        colEl.appendChild(tile);
      }
      mount.appendChild(colEl);
    }
  }

  function showStatus(text) {
    mount.replaceChildren();
    const p = document.createElement('p');
    p.className = 'gallery-status';
    p.textContent = text;
    mount.appendChild(p);
  }

  function buildLightbox() {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Image viewer');

    const figure = document.createElement('figure');
    figure.className = 'lightbox-figure';
    const img = document.createElement('img');
    img.className = 'lightbox-img';
    const caption = document.createElement('figcaption');
    caption.className = 'lightbox-caption';
    figure.append(img, caption);

    const makeButton = (className, label, text) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lightbox-btn ${className}`;
      btn.setAttribute('aria-label', label);
      btn.textContent = text;
      return btn;
    };
    const close = makeButton('lightbox-close', 'Close', '×');
    const prev = makeButton('lightbox-prev', 'Previous image', '‹');
    const next = makeButton('lightbox-next', 'Next image', '›');

    close.addEventListener('click', closeLightbox);
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) closeLightbox();
    });

    let touchStartX = null;
    overlay.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    overlay.addEventListener('touchend', (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 50) step(delta > 0 ? -1 : 1);
    }, { passive: true });

    overlay.append(figure, close, prev, next);
    document.body.appendChild(overlay);
    return { overlay, img, caption, close };
  }

  function showCurrent() {
    const item = items[currentIndex];
    lightbox.img.src = item.src;
    lightbox.img.alt = item.alt;
    lightbox.caption.textContent = item.caption || '';
  }

  function step(direction) {
    currentIndex = (currentIndex + direction + items.length) % items.length;
    showCurrent();
  }

  function onKeydown(event) {
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
  }

  function openLightbox(index, trigger) {
    if (!lightbox) lightbox = buildLightbox();
    lastFocused = trigger;
    currentIndex = index;
    showCurrent();
    lightbox.overlay.classList.add('open');
    document.addEventListener('keydown', onKeydown);
    lightbox.close.focus();
  }

  function closeLightbox() {
    lightbox.overlay.classList.remove('open');
    document.removeEventListener('keydown', onKeydown);
    if (lastFocused) lastFocused.focus();
  }

  async function init() {
    const manifestUrl = mount.dataset.manifest;
    try {
      const response = await fetch(manifestUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      items = data.items;
    } catch {
      showStatus('The gallery could not be loaded right now.');
      return;
    }
    if (!items || items.length === 0) {
      showStatus('No artwork yet — check back soon!');
      return;
    }
    render();

    let resizeTimer = null;
    DESKTOP.addEventListener('change', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(render, 150);
    });
  }

  init();
})();
