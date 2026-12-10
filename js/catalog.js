/**
 * LOKAKU ("Lokal Milikku") — Bento Grid Catalog, Animated Filter, Product Modal,
 * Gallery Thumbnails & 2.4x Fabric Loupe
 * Pure ES6 Module — Real studio photos from assets/images/katalog/ with graceful fallbacks.
 */

import {
  PRODUCTS,
  BRAND_LINKS,
  CULTURAL_DATA,
  PACKAGING_HIGHLIGHT,
  formatRupiah,
  assetUrl
} from './data.js';

const LOUPE_ZOOM = 2.4;

/* --------------------------------------------------------------------------
   HELPERS
   -------------------------------------------------------------------------- */

/** Escape text before injecting into innerHTML templates */
const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Determine if a product matches the active filter pill */
function matchesFilter(product, filterValue) {
  if (!filterValue || filterValue === 'all') return true;
  if (product.category === filterValue) return true;
  if (product.fabric === filterValue) return true;
  if (Array.isArray(product.fabricTags) && product.fabricTags.includes(filterValue)) return true;
  return false;
}

/** Look up the cultural motif linked to a product */
function findMotif(product) {
  const fabric = CULTURAL_DATA[product?.eduId];
  if (!fabric) return null;
  return fabric.motifs.find((m) => m.id === product.motifKey) || null;
}

/** Unique gallery list (gallery photos first, fabric close-up appended if not already present) */
function buildGalleryList(product) {
  const list = [...(product.gallery || []), product.image, product.fabricTexture].filter(Boolean);
  return [...new Set(list)];
}

/** Human-friendly label for each gallery thumbnail */
function labelForGalleryItem(path, index, product) {
  if (index === 0) return 'Produk';
  if (/packaging|kemasan/i.test(path)) return 'Kemasan';
  if (path === product.fabricTexture || /^(Batik|Songket) –/.test(path.split('/').pop())) {
    return 'Motif Kain';
  }
  return 'Detail';
}

/**
 * Graceful fallback: if a real photo is missing, swap to the product's SVG card
 * and mark its wrapper so CSS can show a subtle "foto segera hadir" note.
 */
function attachPhotoFallback(imgEl, product, wrapperEl = null) {
  if (!imgEl) return;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = product.fallbackImage;
    imgEl.classList.add('is-fallback-visual');
    wrapperEl?.classList.add('is-missing-photo');
  };
}

/* --------------------------------------------------------------------------
   INIT
   -------------------------------------------------------------------------- */

/**
 * Initialize Bento Grid Catalog, Filters, Packaging Banner, Product Detail Modal & 2.4x Fabric Loupe
 */
export function initCatalog(helpers = {}) {
  const {
    openModal = (id) => document.getElementById(id)?.removeAttribute('hidden'),
    closeModal = (id) => document.getElementById(id)?.setAttribute('hidden', ''),
    smoothScrollTo = (el) => document.querySelector(el)?.scrollIntoView({ behavior: 'smooth' }),
    bindBentoCardTilt = () => {},
    refreshIcons = () => {}
  } = helpers;

  const gridEl = document.getElementById('bento-grid');
  const filterBar = document.getElementById('catalog-filters');
  if (!gridEl) return;

  let currentFilter = 'all';
  let activeProduct = PRODUCTS[0];
  let loupePinnedMobile = false;

  /* ------------------------------------------------------------------------
     1. RENDER BENTO GRID CARDS
     ------------------------------------------------------------------------ */
  const renderBentoCards = (filterKey = 'all', animate = false) => {
    currentFilter = filterKey;
    const items = PRODUCTS.filter((p) => matchesFilter(p, filterKey));

    gridEl.classList.toggle('is-filtered', filterKey !== 'all');
    gridEl.innerHTML = '';

    if (!items.length) {
      gridEl.innerHTML = `<p class="bento-grid__empty">Belum ada produk untuk filter ini.</p>`;
      return;
    }

    items.forEach((product) => {
      const card = document.createElement('article');
      const spanClass = filterKey === 'all' ? product.bentoSpan || 'span-4' : '';
      card.className = `bento-card ${spanClass}`.trim();
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Buka detail ${product.name}`);
      card.dataset.productId = product.id;

      const fabricPillClass =
        product.fabric === 'Songket'
          ? 'pill--gold'
          : product.fabric === 'Batik & Songket'
            ? 'pill--plum'
            : 'pill--slate';

      card.innerHTML = `
        <div class="card-glare" aria-hidden="true"></div>
        <div class="bento-card__media">
          <img
            src="${assetUrl(product.image)}"
            alt="${esc(product.name)}"
            class="bento-card__img"
            loading="lazy"
            decoding="async"
          />
          <span class="bento-card__missing-note" aria-hidden="true">Foto produk segera hadir</span>
          <div class="bento-card__badges">
            <span class="pill pill--cream">${esc(product.badge)}</span>
            <span class="pill ${fabricPillClass}">${esc(product.fabric)}</span>
          </div>
        </div>
        <div class="bento-card__body">
          <div class="bento-card__meta">
            <span>${esc(product.category)}</span>
            <span>•</span>
            <span>${esc(product.series)}</span>
          </div>
          <h3 class="bento-card__title">${esc(product.name)}</h3>
          <p class="bento-card__desc">${esc(product.shortDesc)}</p>
          <div class="bento-card__footer">
            <strong class="bento-card__price">${formatRupiah(product.price)}</strong>
            <span class="btn btn--primary btn--sm">
              <i data-lucide="zoom-in"></i>
              <span>Detail &amp; Serat</span>
            </span>
          </div>
        </div>
      `;

      attachPhotoFallback(
        card.querySelector('.bento-card__img'),
        product,
        card.querySelector('.bento-card__media')
      );

      const openDetail = () => openProductModal(product);
      card.addEventListener('click', openDetail);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetail();
        }
      });

      gridEl.appendChild(card);
    });

    refreshIcons(gridEl);
    bindBentoCardTilt(gridEl);

    if (animate && window.gsap) {
      window.gsap.fromTo(
        gridEl.querySelectorAll('.bento-card'),
        { y: 22, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.44,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }
  };

  /* ------------------------------------------------------------------------
     2. FILTER PILLS INTERACTION
     ------------------------------------------------------------------------ */
  if (filterBar) {
    const pills = filterBar.querySelectorAll('.filter-pill[data-filter]');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const nextFilter = pill.getAttribute('data-filter') || 'all';
        if (nextFilter === currentFilter) return;

        pills.forEach((p) => {
          const isSelected = p === pill;
          p.classList.toggle('is-active', isSelected);
          p.setAttribute('aria-selected', String(isSelected));
        });

        renderBentoCards(nextFilter, true);
        if (window.ScrollTrigger) {
          setTimeout(() => window.ScrollTrigger.refresh(), 150);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. PACKAGING HIGHLIGHT BANNER IMAGE (safe-encoded path + fallback)
     ------------------------------------------------------------------------ */
  const packagingImg = document.getElementById('packaging-highlight-img');
  if (packagingImg && PACKAGING_HIGHLIGHT?.image) {
    packagingImg.src = assetUrl(PACKAGING_HIGHLIGHT.image);
    packagingImg.onerror = () => {
      packagingImg.onerror = null;
      packagingImg.closest('.packaging-highlight__media')?.classList.add('is-missing-photo');
      packagingImg.removeAttribute('src');
    };
  }

  /* ------------------------------------------------------------------------
     4. PRODUCT DETAIL MODAL, GALLERY & CONVERSION LINKS
     ------------------------------------------------------------------------ */
  const modalImg = document.getElementById('modal-product-img');
  const modalThumbs = document.getElementById('modal-gallery-thumbs');
  const modalCategory = document.getElementById('modal-product-category');
  const modalFabric = document.getElementById('modal-product-fabric');
  const modalStyle = document.getElementById('modal-product-style');
  const modalSeries = document.getElementById('modal-product-series');
  const modalTitle = document.getElementById('modal-product-title');
  const modalPrice = document.getElementById('modal-product-price');
  const modalDesc = document.getElementById('modal-product-desc');

  const specMaterial = document.getElementById('modal-spec-material');
  const specHardware = document.getElementById('modal-spec-hardware');
  const specDimensions = document.getElementById('modal-spec-dimensions');
  const specPackaging = document.getElementById('modal-spec-packaging');

  const btnShopee = document.getElementById('modal-btn-shopee');
  const btnWa = document.getElementById('modal-btn-wa');
  const btn3d = document.getElementById('modal-btn-3d');
  const btnLearnFabric = document.getElementById('modal-btn-learn-fabric');
  const learnFabricLabel = document.getElementById('modal-learn-fabric-label');

  const loupeStage = document.getElementById('loupe-container');
  const loupeLens = document.getElementById('fabric-loupe-lens');
  const btnToggleLoupe = document.getElementById('btn-toggle-loupe');

  /** Current image shown in the loupe stage (encoded URL) */
  let activeImageUrl = '';

  const setLoupeSource = (url) => {
    if (loupeLens) loupeLens.style.backgroundImage = url ? `url("${url}")` : 'none';
  };

  /** Switch the main modal image (and loupe source) to a gallery item */
  const setActiveGalleryImage = (rawPath, product) => {
    if (!modalImg) return;
    const url = assetUrl(rawPath);
    activeImageUrl = url;
    modalImg.classList.remove('is-fallback-visual');

    modalImg.onerror = () => {
      modalImg.onerror = null;
      modalImg.src = product.fallbackImage;
      modalImg.classList.add('is-fallback-visual');
      activeImageUrl = product.fallbackImage;
      setLoupeSource(product.fabricTextureFallback || product.fallbackImage);
    };

    modalImg.src = url;
    modalImg.alt = `${product.name} — ${labelForGalleryItem(rawPath, buildGalleryList(product).indexOf(rawPath), product)}`;
    setLoupeSource(url);

    modalThumbs?.querySelectorAll('.gallery-thumb').forEach((t) => {
      const isActive = t.dataset.src === rawPath;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-pressed', String(isActive));
    });
  };

  const renderGalleryThumbs = (product) => {
    if (!modalThumbs) return;
    const list = buildGalleryList(product);
    modalThumbs.innerHTML = '';
    modalThumbs.hidden = list.length < 2;

    list.forEach((rawPath, idx) => {
      const label = labelForGalleryItem(rawPath, idx, product);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-thumb';
      btn.dataset.src = rawPath;
      btn.setAttribute('aria-label', `Lihat foto ${label}`);
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <img src="${assetUrl(rawPath)}" alt="" loading="lazy" decoding="async" />
        <span class="gallery-thumb__label">${esc(label)}</span>
      `;
      const thumbImg = btn.querySelector('img');
      thumbImg.onerror = () => {
        thumbImg.onerror = null;
        thumbImg.src = product.fallbackImage;
      };
      btn.addEventListener('click', () => setActiveGalleryImage(rawPath, product));
      modalThumbs.appendChild(btn);
    });
  };

  function openProductModal(product) {
    activeProduct = product;
    loupePinnedMobile = false;
    loupeStage?.classList.remove('is-loupe-visible');
    btnToggleLoupe?.setAttribute('aria-pressed', 'false');
    btnToggleLoupe?.classList.remove('is-active');

    // Badges & Copy
    if (modalCategory) modalCategory.textContent = product.category;
    if (modalFabric) {
      modalFabric.textContent =
        product.fabric === 'Batik & Songket' ? 'Batik & Songket' : `Kain ${product.fabric}`;
      modalFabric.className = `pill ${product.fabric === 'Songket' ? 'pill--gold' : product.fabric === 'Batik & Songket' ? 'pill--plum' : 'pill--slate'}`;
    }
    if (modalStyle) modalStyle.textContent = product.style;
    if (modalSeries) modalSeries.textContent = `${product.series} • ${product.badge}`;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = formatRupiah(product.price);
    if (modalDesc) modalDesc.textContent = product.fullDesc || product.shortDesc;

    // Specs (material, komponen, ukuran, kemasan)
    if (specMaterial) specMaterial.textContent = product.specs?.material || '-';
    if (specHardware) specHardware.textContent = product.specs?.komponen || '-';
    if (specDimensions) specDimensions.textContent = product.specs?.ukuran || '-';
    if (specPackaging) specPackaging.textContent = product.specs?.kemasan || '-';

    // Shopee CTA
    btnShopee?.setAttribute('href', product.shopeeUrl || BRAND_LINKS.shopee);

    // Pre-formatted Polite Indonesian WhatsApp Inquiry CTA
    if (btnWa) {
      const waText = [
        `Halo Kak Admin Lokaku! 👋`,
        `Saya tertarik dengan produk di website Lokaku:`,
        `• Produk: *${product.name}*`,
        `• Seri: ${product.series}`,
        `• Kategori / Kain: ${product.category} (${product.fabric})`,
        `• Harga Katalog: ${formatRupiah(product.price)}`,
        ``,
        `Apakah stok untuk produk ini masih tersedia Kak? Terima kasih! 🙏`
      ].join('\n');
      btnWa.setAttribute(
        'href',
        `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(waText)}`
      );
    }

    // 3D Showcase shortcut (only when the product has a matching 3D model)
    if (btn3d) btn3d.hidden = !product.model3dId;

    // Motif deep link label
    if (learnFabricLabel) {
      const motif = findMotif(product);
      const fabricTitle = product.eduId === 'songket' ? 'Songket' : 'Batik';
      learnFabricLabel.textContent = motif
        ? `Pelajari Cerita Motif Ini: ${motif.name}`
        : `Pelajari Cerita Kain ${fabricTitle} Produk Ini`;
    }

    // Gallery + main visual
    renderGalleryThumbs(product);
    setActiveGalleryImage(buildGalleryList(product)[0] || product.image, product);

    openModal('product-modal');
  }

  // "Lihat di 3D Showcase" → close modal, scroll to #showcase-3d, and load the exact .glb via window.lokaku3D
  btn3d?.addEventListener('click', () => {
    const mode = activeProduct?.model3dId;
    if (!mode) return;
    closeModal('product-modal');
    smoothScrollTo('#showcase-3d');
    setTimeout(() => {
      if (window.lokaku3D?.switchModel) {
        window.lokaku3D.switchModel(mode);
      } else {
        const modeBtn = document.querySelector(`.mode-btn[data-3d-mode="${mode}"]`);
        if (modeBtn && !modeBtn.classList.contains('is-active')) modeBtn.click();
      }
    }, 320);
  });

  // "Pelajari Cerita Motif Ini" → Ensiklopedia Wastra with matching tab + motif chip pre-selected
  btnLearnFabric?.addEventListener('click', () => {
    const params = new URLSearchParams({
      kain: activeProduct?.eduId || 'batik',
      motif: activeProduct?.motifKey || '',
      produk: activeProduct?.id || ''
    });
    closeModal('product-modal');
    window.location.href = `edukasi.html?${params.toString()}#ensiklopedia-inti`;
  });

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 2.4x FABRIC LOUPE (DESKTOP HOVER + MOBILE DRAG)
     Maps the lens to the real rendered image area (object-fit: cover aware).
     ------------------------------------------------------------------------ */
  const getRenderedImageBox = (rect) => {
    const nw = modalImg?.naturalWidth || rect.width;
    const nh = modalImg?.naturalHeight || rect.height;
    const scale = Math.max(rect.width / nw, rect.height / nh);
    const w = nw * scale;
    const h = nh * scale;
    return { w, h, ox: (rect.width - w) / 2, oy: (rect.height - h) / 2 };
  };

  const updateLoupePosition = (clientX, clientY) => {
    if (!loupeStage || !loupeLens) return;
    const rect = loupeStage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = Math.max(16, Math.min(rect.width - 16, clientX - rect.left));
    const y = Math.max(16, Math.min(rect.height - 16, clientY - rect.top));

    const lensRadius = loupeLens.offsetWidth / 2 || 77;
    const box = getRenderedImageBox(rect);
    const bgWidth = box.w * LOUPE_ZOOM;
    const bgHeight = box.h * LOUPE_ZOOM;
    const bgPosX = -((x - box.ox) * LOUPE_ZOOM - lensRadius);
    const bgPosY = -((y - box.oy) * LOUPE_ZOOM - lensRadius);

    loupeLens.style.left = `${x}px`;
    loupeLens.style.top = `${y}px`;
    loupeLens.style.backgroundSize = `${bgWidth}px ${bgHeight}px`;
    loupeLens.style.backgroundPosition = `${bgPosX}px ${bgPosY}px`;
  };

  if (loupeStage && loupeLens) {
    loupeStage.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && activeImageUrl) {
        loupeStage.classList.add('is-loupe-visible');
        updateLoupePosition(e.clientX, e.clientY);
      }
    });

    loupeStage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' || loupePinnedMobile) {
        loupeStage.classList.add('is-loupe-visible');
        updateLoupePosition(e.clientX, e.clientY);
      }
    });

    loupeStage.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' && loupePinnedMobile) {
        loupeStage.setPointerCapture?.(e.pointerId);
        updateLoupePosition(e.clientX, e.clientY);
      }
    });

    loupeStage.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !loupePinnedMobile) {
        loupeStage.classList.remove('is-loupe-visible');
      }
    });
  }

  btnToggleLoupe?.addEventListener('click', () => {
    loupePinnedMobile = !loupePinnedMobile;
    btnToggleLoupe.setAttribute('aria-pressed', String(loupePinnedMobile));
    btnToggleLoupe.classList.toggle('is-active', loupePinnedMobile);

    if (loupeStage) {
      if (loupePinnedMobile) {
        loupeStage.classList.add('is-loupe-visible');
        const rect = loupeStage.getBoundingClientRect();
        updateLoupePosition(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5);
      } else {
        loupeStage.classList.remove('is-loupe-visible');
      }
    }
  });

  // Initial Bento Render
  renderBentoCards('all', false);
}
