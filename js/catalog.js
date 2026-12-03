/**
 * LOKAKU ("Lokal Milikku") — Bento Grid Catalog, Animated Filter, Product Modal & 2.2x Fabric Loupe
 * Pure ES6 Module — Seamless Fallback Alternatives When Local Studio Photos Are Not Yet Uploaded
 */

import {
  PRODUCTS,
  BRAND_LINKS,
  formatRupiah,
  applyImageFallback
} from './data.js';

const LOUPE_ZOOM = 2.2;
const assetAvailabilityCache = new Map();

/**
 * Quietly verify if a local image exists on the server so we load crisp SVG/Mockup alternatives
 * first without triggering broken icons or console 404 noise.
 */
async function resolveAvailableAsset(primaryPath, secondaryPath, fallbackDataUri) {
  const checkSingle = async (path) => {
    if (!path) return false;
    if (path.startsWith('data:')) return true;
    if (typeof window === 'undefined' || window.location.protocol === 'file:') return false;
    if (assetAvailabilityCache.has(path)) return assetAvailabilityCache.get(path);

    try {
      const res = await fetch(path, { method: 'HEAD', cache: 'force-cache' });
      const contentType = res.headers.get('content-type') || '';
      const ok = res.ok && !contentType.includes('text/html');
      assetAvailabilityCache.set(path, ok);
      return ok;
    } catch {
      assetAvailabilityCache.set(path, false);
      return false;
    }
  };

  if (await checkSingle(primaryPath)) return primaryPath;
  if (secondaryPath && (await checkSingle(secondaryPath))) return secondaryPath;
  return fallbackDataUri;
}

/**
 * Determine if a product matches the active filter pill
 */
function matchesFilter(product, filterValue) {
  if (!filterValue || filterValue === 'all') return true;
  if (product.category === filterValue) return true;
  if (product.fabric === filterValue) return true;
  if (Array.isArray(product.fabricTags) && product.fabricTags.includes(filterValue)) return true;
  return false;
}

/**
 * Initialize Bento Grid Catalog, Category/Fabric Filters, Product Detail Modal & 2.2x Fabric Loupe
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

    // Asymmetric 12-col spans on "all", clean even grid when filtered
    gridEl.classList.toggle('is-filtered', filterKey !== 'all');
    gridEl.innerHTML = '';

    items.forEach((product) => {
      const card = document.createElement('article');
      const spanClass = filterKey === 'all' ? product.bentoSpan || 'span-4' : '';
      card.className = `bento-card ${spanClass}`.trim();
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Buka detail ${product.name}`);
      card.dataset.productId = product.id;

      // Immediate alternative image (hero-mockup.jpg for bundle, or crisp SVG product card)
      const initialImgSrc = product.secondaryLocalImage || product.fallbackImage;
      const fabricPillClass = product.fabric === 'Songket' ? 'pill--gold' : 'pill--slate';
      const fabricBadgeText =
        product.fabricTags && product.fabricTags.length > 1
          ? 'Batik & Songket'
          : product.fabric;

      card.innerHTML = `
        <div class="card-glare" aria-hidden="true"></div>
        <div class="bento-card__media">
          <img
            src="${initialImgSrc}"
            alt="${product.name}"
            class="bento-card__img"
            loading="lazy"
          />
          <div class="bento-card__badges">
            <span class="pill pill--cream">${product.badge}</span>
            <span class="pill ${fabricPillClass}">${fabricBadgeText}</span>
          </div>
        </div>
        <div class="bento-card__body">
          <div class="bento-card__meta">
            <span>${product.category}</span>
            <span>•</span>
            <span>${product.style}</span>
          </div>
          <h3 class="bento-card__title">${product.name}</h3>
          <p class="bento-card__desc">${product.shortDesc}</p>
          <div class="bento-card__footer">
            <strong class="bento-card__price">${formatRupiah(product.price)}</strong>
            <span class="btn btn--primary btn--sm">
              <i data-lucide="zoom-in"></i>
              <span>Detail &amp; Serat</span>
            </span>
          </div>
        </div>
      `;

      const imgEl = card.querySelector('.bento-card__img');
      applyImageFallback(imgEl, product.fallbackImage);

      // Upgrade seamlessly if primary local product photo exists
      resolveAvailableAsset(product.image, product.secondaryLocalImage, product.fallbackImage).then(
        (bestSrc) => {
          if (imgEl && bestSrc && imgEl.src !== bestSrc) {
            imgEl.src = bestSrc;
          }
        }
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
     3. PRODUCT DETAIL MODAL & CONVERSION LINKS
     ------------------------------------------------------------------------ */
  const modalImg = document.getElementById('modal-product-img');
  const modalCategory = document.getElementById('modal-product-category');
  const modalFabric = document.getElementById('modal-product-fabric');
  const modalStyle = document.getElementById('modal-product-style');
  const modalTitle = document.getElementById('modal-product-title');
  const modalPrice = document.getElementById('modal-product-price');
  const modalDesc = document.getElementById('modal-product-desc');

  const specMaterial = document.getElementById('modal-spec-material');
  const specHardware = document.getElementById('modal-spec-hardware');
  const specDimensions = document.getElementById('modal-spec-dimensions');
  const specPackaging = document.getElementById('modal-spec-packaging');

  const btnShopee = document.getElementById('modal-btn-shopee');
  const btnWa = document.getElementById('modal-btn-wa');
  const btnLearnFabric = document.getElementById('modal-btn-learn-fabric');
  const learnFabricLabel = document.getElementById('modal-learn-fabric-label');

  const loupeStage = document.getElementById('loupe-container');
  const loupeLens = document.getElementById('fabric-loupe-lens');
  const btnToggleLoupe = document.getElementById('btn-toggle-loupe');

  async function openProductModal(product) {
    activeProduct = product;
    loupePinnedMobile = false;
    loupeStage?.classList.remove('is-loupe-visible');
    btnToggleLoupe?.setAttribute('aria-pressed', 'false');
    btnToggleLoupe?.classList.remove('is-active');

    // Populate Badges & Copy
    if (modalCategory) modalCategory.textContent = product.category;
    if (modalFabric) {
      const label =
        product.fabricTags && product.fabricTags.length > 1
          ? 'Batik & Songket'
          : `Kain ${product.fabric}`;
      modalFabric.textContent = label;
      modalFabric.className = `pill ${product.fabric === 'Songket' ? 'pill--gold' : 'pill--slate'}`;
    }
    if (modalStyle) modalStyle.textContent = product.style;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = formatRupiah(product.price);
    if (modalDesc) modalDesc.textContent = product.shortDesc;

    // Populate Craftsmanship & Packaging Specs
    if (specMaterial) specMaterial.textContent = product.specs?.material || '-';
    if (specHardware) specHardware.textContent = product.specs?.hardware || '-';
    if (specDimensions) specDimensions.textContent = product.specs?.dimensions || '-';
    if (specPackaging) specPackaging.textContent = product.specs?.packaging || '-';

    // Direct Shopee CTA
    if (btnShopee) {
      btnShopee.setAttribute('href', product.shopeeUrl || BRAND_LINKS.shopee);
    }

    // Pre-formatted Polite Indonesian WhatsApp Inquiry CTA
    if (btnWa) {
      const waText = [
        `Halo Kak Admin Lokaku! 👋`,
        `Saya tertarik dengan produk di website Lokaku:`,
        `• Produk: *${product.name}*`,
        `• Kategori / Kain: ${product.category} (${product.fabric})`,
        `• Harga Katalog: ${formatRupiah(product.price)}`,
        ``,
        `Apakah stok motif untuk produk ini masih tersedia Kak? Terima kasih! 🙏`
      ].join('\n');
      btnWa.setAttribute(
        'href',
        `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(waText)}`
      );
    }

    // Cultural Education Deep Link Button
    if (learnFabricLabel) {
      const fabricTitle = product.eduId === 'songket' ? 'Kain Songket' : 'Kain Batik';
      learnFabricLabel.textContent = `Pelajari Filosofi ${fabricTitle} Produk Ini`;
    }

    // Set Modal Main Visual (Alternative first, upgrade if local photo exists)
    if (modalImg) {
      modalImg.src = product.secondaryLocalImage || product.fallbackImage;
      modalImg.alt = product.name;
      applyImageFallback(modalImg, product.fallbackImage);

      resolveAvailableAsset(product.image, product.secondaryLocalImage, product.fallbackImage).then(
        (resolvedImg) => {
          if (activeProduct?.id === product.id && modalImg) {
            modalImg.src = resolvedImg;
          }
        }
      );
    }

    // Set 2.2x Fabric Loupe Texture (High-res SVG weave alternative first, upgrade if kain-*.jpg exists)
    if (loupeLens) {
      loupeLens.style.backgroundImage = `url("${product.fabricTextureFallback}")`;
      resolveAvailableAsset(product.fabricTexture, null, product.fabricTextureFallback).then(
        (resolvedTex) => {
          if (activeProduct?.id === product.id && loupeLens) {
            loupeLens.style.backgroundImage = `url("${resolvedTex}")`;
          }
        }
      );
    }

    openModal('product-modal');
  }

  // "Pelajari Kain Produk Ini" closes modal & smoothly scrolls to matching fabric in #edukasi
  btnLearnFabric?.addEventListener('click', () => {
    const targetEduId = activeProduct?.eduId || 'batik';
    closeModal('product-modal');

    // Notify edukasi.js (Chunk 4) via custom event + trigger matching tab button directly
    window.dispatchEvent(
      new CustomEvent('lokaku:select-fabric', { detail: { fabric: targetEduId } })
    );
    const matchingTab = document.querySelector(`[data-edu-tab="${targetEduId}"]`);
    matchingTab?.click();

    setTimeout(() => {
      smoothScrollTo('#edukasi');
    }, 120);
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE 2.2x FABRIC LOUPE MAGNIFIER (DESKTOP HOVER + MOBILE DRAG)
     ------------------------------------------------------------------------ */
  const updateLoupePosition = (clientX, clientY) => {
    if (!loupeStage || !loupeLens) return;
    const rect = loupeStage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Clamp lens center cleanly inside image bounds
    const rawX = clientX - rect.left;
    const rawY = clientY - rect.top;
    const x = Math.max(16, Math.min(rect.width - 16, rawX));
    const y = Math.max(16, Math.min(rect.height - 16, rawY));

    const lensRadius = loupeLens.offsetWidth / 2 || 77;
    const bgWidth = rect.width * LOUPE_ZOOM;
    const bgHeight = rect.height * LOUPE_ZOOM;
    const bgPosX = -(x * LOUPE_ZOOM - lensRadius);
    const bgPosY = -(y * LOUPE_ZOOM - lensRadius);

    loupeLens.style.left = `${x}px`;
    loupeLens.style.top = `${y}px`;
    loupeLens.style.backgroundSize = `${bgWidth}px ${bgHeight}px`;
    loupeLens.style.backgroundPosition = `${bgPosX}px ${bgPosY}px`;
  };

  if (loupeStage && loupeLens) {
    // Pointer move handles both desktop mouse hover & touch drag smoothly
    loupeStage.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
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

  // Toggle button for mobile users (or desktop pin) to inspect 2.2x weave effortlessly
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
