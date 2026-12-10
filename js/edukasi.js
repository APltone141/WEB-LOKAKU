/**
 * LOKAKU ("Lokal Milikku") — Unified Cultural Education Portal & QR Phygital Engine
 * Powers:
 * 1) Dedicated Standalone Page `edukasi.html` (12 Regional Varieties Atlas, 2.2x Pattern Loupe,
 *    Product Craft Anatomy, Batik vs Songket Matrix, Care Guide, & QR Arrival Experience)
 * 2) Gateway Section & QR Tag Generator on `index.html`
 */

import {
  BRAND_LINKS,
  PRODUCTS,
  CULTURAL_DATA,
  WASTRA_REGION_FILTERS,
  REGIONAL_WASTRA_VARIETIES,
  PRODUCT_CRAFT_ANATOMY,
  WASTRA_COMPARISON_ROWS,
  formatRupiah,
  assetUrl,
  applyImageFallback,
  createCuppaFallbackSVG,
  createLogoFallbackSVG
} from './data.js';

const LOUPE_ZOOM = 2.2;
const textureCheckCache = new Map();

/**
 * Quietly verify if optional local texture photo exists before overriding SVG artwork
 */
async function resolveWastraTexture(localPath, fallbackDataUri) {
  if (!localPath) return fallbackDataUri;
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return fallbackDataUri;
  }
  if (textureCheckCache.has(localPath)) {
    return textureCheckCache.get(localPath) ? localPath : fallbackDataUri;
  }
  try {
    const res = await fetch(localPath, { method: 'HEAD', cache: 'force-cache' });
    const ct = res.headers.get('content-type') || '';
    const exists = res.ok && !ct.includes('text/html');
    textureCheckCache.set(localPath, exists);
    return exists ? localPath : fallbackDataUri;
  } catch {
    textureCheckCache.set(localPath, false);
    return fallbackDataUri;
  }
}

/**
 * Build full QR destination URL pointing directly to dedicated `edukasi.html`
 */
export function buildQrTargetUrl(fabricKey = 'batik') {
  let baseDir = 'https://lokaku.vercel.app/';
  if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
    const path = window.location.pathname;
    const slashIdx = path.lastIndexOf('/');
    const folder = slashIdx >= 0 ? path.slice(0, slashIdx + 1) : '/';
    baseDir = `${window.location.origin}${folder}`;
  }
  const target = new URL('edukasi.html', baseDir);
  target.searchParams.set('kain', fabricKey);
  target.searchParams.set('source', 'qr');
  return target.toString();
}

/**
 * Render a QR code into a container element using QRCode.js or API fallback
 */
function renderQrBox(containerEl, targetUrl, darkColor = '#862921') {
  if (!containerEl) return;
  containerEl.innerHTML = '';

  if (typeof window.QRCode === 'function') {
    new window.QRCode(containerEl, {
      text: targetUrl,
      width: 136,
      height: 136,
      colorDark: darkColor,
      colorLight: '#FFFFFF',
      correctLevel: window.QRCode.CorrectLevel.M
    });
  } else {
    const img = document.createElement('img');
    img.width = 136;
    img.height = 136;
    img.alt = `QR Code ${targetUrl}`;
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=${darkColor.replace(
      '#',
      ''
    )}&data=${encodeURIComponent(targetUrl)}`;
    containerEl.appendChild(img);
  }
}

/* ==========================================================================
   MODE B: GATEWAY PREVIEW & QR MODAL ON MAIN PAGE (index.html)
   ========================================================================== */
export function initEdukasi(helpers = {}) {
  const {
    openModal = (id) => document.getElementById(id)?.removeAttribute('hidden'),
    refreshIcons = () => {}
  } = helpers;

  // If user scanned an older QR pointing to index.html?kain=...&source=qr, forward to edukasi.html!
  const params = new URLSearchParams(window.location.search);
  const hasQrQuery =
    params.get('source') === 'qr' ||
    params.get('kain') === 'batik' ||
    params.get('kain') === 'songket';

  if (hasQrQuery && !window.location.pathname.endsWith('edukasi.html')) {
    window.location.replace(`edukasi.html${window.location.search}`);
    return;
  }

  // Populate 4 highlight regional tiles inside #edu-gateway-tiles on index.html
  const gatewayTiles = document.getElementById('edu-gateway-tiles');
  if (gatewayTiles) {
    const featuredIds = [
      'batik-jogja-kawung',
      'batik-cirebon-megamendung',
      'songket-palembang-lepus',
      'songket-minang-pucukrebung'
    ];
    const picks = featuredIds
      .map((id) => REGIONAL_WASTRA_VARIETIES.find((v) => v.id === id))
      .filter(Boolean);

    gatewayTiles.innerHTML = picks
      .map(
        (v) => `
        <a href="edukasi.html?kain=${v.type}&amp;pola=${v.id}" class="edu-gateway__tile">
          <img src="${v.patternSvg}" alt="${v.patternName} — ${v.city}" loading="lazy" />
          <div class="edu-gateway__tile-caption">
            <strong>${v.patternName}</strong>
            <small>${v.city}, ${v.province}</small>
          </div>
        </a>
      `
      )
      .join('');
  }

  // Populate QR Generator Modal on index.html pointing directly to edukasi.html
  const generateModalQrs = () => {
    const batikUrl = buildQrTargetUrl('batik');
    const songketUrl = buildQrTargetUrl('songket');

    renderQrBox(document.getElementById('qr-canvas-batik'), batikUrl, '#862921');
    renderQrBox(document.getElementById('qr-canvas-songket'), songketUrl, '#633231');

    const urlBatikEl = document.getElementById('qr-url-batik');
    const urlSongketEl = document.getElementById('qr-url-songket');
    const testBatikEl = document.getElementById('qr-test-batik');
    const testSongketEl = document.getElementById('qr-test-songket');

    if (urlBatikEl) urlBatikEl.textContent = batikUrl;
    if (urlSongketEl) urlSongketEl.textContent = songketUrl;
    if (testBatikEl) testBatikEl.setAttribute('href', 'edukasi.html?kain=batik&source=qr');
    if (testSongketEl) testSongketEl.setAttribute('href', 'edukasi.html?kain=songket&source=qr');
  };

  ['btn-open-qr-sim', 'story-qr-btn', 'footer-qr-trigger'].forEach((btnId) => {
    document.getElementById(btnId)?.addEventListener('click', () => {
      generateModalQrs();
      openModal('qr-modal');
    });
  });

  document.getElementById('cuppa-primary-action')?.addEventListener('click', (e) => {
    if (e.currentTarget.getAttribute('data-open-qr') === 'true') {
      generateModalQrs();
    }
  });

  document.getElementById('btn-print-qr')?.addEventListener('click', () => window.print());
  refreshIcons();
}

/* ==========================================================================
   MODE A: DEDICATED STANDALONE PORTAL BOOTSTRAP (edukasi.html)
   ========================================================================== */
function bootstrapStandaloneEdukasiPortal() {
  let lenis = null;

  const refreshIcons = () => {
    if (!window.lucide) return;
    if (window.lucide.icons) {
      window.lucide.createIcons({ icons: window.lucide.icons, attrs: { 'stroke-width': 2 } });
    } else {
      window.lucide.createIcons();
    }
  };

  // 1. Theme Sync (Light Default + Dark Espresso Mode)
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (theme) => {
    const valid = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', valid);
    if (metaTheme) metaTheme.setAttribute('content', valid === 'dark' ? '#1F1212' : '#EBD8C2');
    try {
      localStorage.setItem('lokaku-theme', valid);
    } catch {
      // Ignore
    }
  };

  try {
    const saved = localStorage.getItem('lokaku-theme');
    if (saved) applyTheme(saved);
  } catch {
    // Ignore
  }

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // 2. Lenis Smooth Scroll + GSAP Sync
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  if (window.Lenis && !prefersReduced) {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  const smoothScrollTo = (target, offset = -84) => {
    if (!target) return;
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 3. Modals, Navbar & Brand Asset Fallbacks
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    refreshIcons();
  };

  const closeModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.setAttribute('hidden', '');
    if (!document.querySelector('.modal:not([hidden])')) {
      document.body.style.overflow = '';
      lenis?.start();
    }
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal:not([hidden])').forEach((m) => m.setAttribute('hidden', ''));
    document.body.style.overflow = '';
    lenis?.start();
  };

  const navbar = document.getElementById('navbar');
  const burgerBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');

  window.addEventListener(
    'scroll',
    () => navbar?.classList.toggle('is-scrolled', window.scrollY > 24),
    { passive: true }
  );

  burgerBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const hidden = drawer.hasAttribute('hidden');
    if (hidden) {
      drawer.removeAttribute('hidden');
      burgerBtn.setAttribute('aria-expanded', 'true');
    } else {
      drawer.setAttribute('hidden', '');
      burgerBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', (e) => {
    const hashLink = e.target.closest('a[href^="#"]');
    if (hashLink) {
      const hash = hashLink.getAttribute('href');
      if (hash && hash.length > 1 && document.querySelector(hash)) {
        e.preventDefault();
        drawer?.setAttribute('hidden', '');
        burgerBtn?.setAttribute('aria-expanded', 'false');
        smoothScrollTo(hash);
      }
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.getAttribute('data-close-modal'));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      drawer?.setAttribute('hidden', '');
      document.getElementById('cuppa-bubble')?.setAttribute('hidden', '');
    }
  });

  // Sync Brand Links & Fallbacks
  document.querySelectorAll('[data-shopee-link]').forEach((el) =>
    el.setAttribute('href', BRAND_LINKS.shopee)
  );
  document.querySelectorAll('[data-ig-link]').forEach((el) =>
    el.setAttribute('href', BRAND_LINKS.instagram)
  );
  document.querySelectorAll('[data-tiktok-link]').forEach((el) =>
    el.setAttribute('href', BRAND_LINKS.tiktok)
  );
  document.querySelectorAll('[data-wa-link]').forEach((el) =>
    el.setAttribute('href', `https://wa.me/${BRAND_LINKS.whatsappNumber}`)
  );

  const cuppaFallback = createCuppaFallbackSVG('edu');
  document.querySelectorAll('img[src*="cuppa"]').forEach((img) =>
    applyImageFallback(img, cuppaFallback)
  );
  const logoFallback = createLogoFallbackSVG();
  document.querySelectorAll('img[src*="logo"]').forEach((img) =>
    applyImageFallback(img, logoFallback, BRAND_LINKS.assets.logoFallbackPath)
  );

  // Cuppa Floating Widget Toggle
  const cuppaToggle = document.getElementById('cuppa-toggle-btn');
  const cuppaBubble = document.getElementById('cuppa-bubble');
  cuppaToggle?.addEventListener('click', () => {
    const isHidden = cuppaBubble?.hasAttribute('hidden');
    if (isHidden) {
      cuppaBubble?.removeAttribute('hidden');
      cuppaToggle.setAttribute('aria-expanded', 'true');
    } else {
      cuppaBubble?.setAttribute('hidden', '');
      cuppaToggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.getElementById('cuppa-bubble-close')?.addEventListener('click', () => {
    cuppaBubble?.setAttribute('hidden', '');
    cuppaToggle?.setAttribute('aria-expanded', 'false');
  });

  /* ------------------------------------------------------------------------
     4. HERO DUAL SWATCHES
     ------------------------------------------------------------------------ */
  const heroSwatchesEl = document.getElementById('hero-dual-swatches');
  if (heroSwatchesEl) {
    const jogja = REGIONAL_WASTRA_VARIETIES.find((v) => v.id === 'batik-jogja-kawung');
    const palembang = REGIONAL_WASTRA_VARIETIES.find((v) => v.id === 'songket-palembang-lepus');
    [jogja, palembang].filter(Boolean).forEach((variety) => {
      const tile = document.createElement('div');
      tile.className = 'hero-swatch-tile';
      tile.setAttribute('role', 'button');
      tile.setAttribute('tabindex', '0');
      tile.innerHTML = `
        <img src="${variety.patternSvg}" alt="${variety.patternName}" />
        <div class="hero-swatch-tile__label">${variety.typeLabel} • ${variety.city}</div>
      `;
      tile.addEventListener('click', () => openRegionalModal(variety));
      heroSwatchesEl.appendChild(tile);
    });
  }

  /* ------------------------------------------------------------------------
     5. REGIONAL ATLAS OF 12 BATIK & SONGKET VARIETIES + 2.2x LOUPE MODAL
     ------------------------------------------------------------------------ */
  const atlasGrid = document.getElementById('regional-atlas-grid');
  const regionChipsEl = document.getElementById('atlas-region-chips');
  const searchInput = document.getElementById('atlas-search-input');
  const resultCountEl = document.getElementById('atlas-result-count');
  const resetBtn = document.getElementById('atlas-reset-btn');
  const typeBtns = Array.from(document.querySelectorAll('[data-wastra-type]'));

  const atlasState = {
    type: 'all',
    region: 'all',
    query: ''
  };

  // Regional Modal & 2.2x Loupe State
  const regLoupeStage = document.getElementById('reg-loupe-stage');
  const regLoupeLens = document.getElementById('reg-loupe-lens');
  const regLoupeToggle = document.getElementById('btn-reg-loupe-toggle');
  let regLoupePinned = false;

  const updateRegLoupe = (clientX, clientY) => {
    if (!regLoupeStage || !regLoupeLens) return;
    const rect = regLoupeStage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.max(16, Math.min(rect.width - 16, clientX - rect.left));
    const y = Math.max(16, Math.min(rect.height - 16, clientY - rect.top));
    const r = regLoupeLens.offsetWidth / 2 || 77;

    regLoupeLens.style.left = `${x}px`;
    regLoupeLens.style.top = `${y}px`;
    regLoupeLens.style.backgroundSize = `${rect.width * LOUPE_ZOOM}px ${rect.height * LOUPE_ZOOM}px`;
    regLoupeLens.style.backgroundPosition = `${-(x * LOUPE_ZOOM - r)}px ${-(y * LOUPE_ZOOM - r)}px`;
  };

  if (regLoupeStage && regLoupeLens) {
    regLoupeStage.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        regLoupeStage.classList.add('is-loupe-visible');
        updateRegLoupe(e.clientX, e.clientY);
      }
    });
    regLoupeStage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' || regLoupePinned) {
        regLoupeStage.classList.add('is-loupe-visible');
        updateRegLoupe(e.clientX, e.clientY);
      }
    });
    regLoupeStage.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' && regLoupePinned) {
        regLoupeStage.setPointerCapture?.(e.pointerId);
        updateRegLoupe(e.clientX, e.clientY);
      }
    });
    regLoupeStage.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !regLoupePinned) {
        regLoupeStage.classList.remove('is-loupe-visible');
      }
    });
  }

  regLoupeToggle?.addEventListener('click', () => {
    regLoupePinned = !regLoupePinned;
    regLoupeToggle.setAttribute('aria-pressed', String(regLoupePinned));
    regLoupeToggle.classList.toggle('is-active', regLoupePinned);
    if (regLoupeStage) {
      if (regLoupePinned) {
        regLoupeStage.classList.add('is-loupe-visible');
        const rect = regLoupeStage.getBoundingClientRect();
        updateRegLoupe(rect.left + rect.width / 2, rect.top + rect.height / 2);
      } else {
        regLoupeStage.classList.remove('is-loupe-visible');
      }
    }
  });

  function openRegionalModal(variety) {
    regLoupePinned = false;
    regLoupeStage?.classList.remove('is-loupe-visible');
    regLoupeToggle?.classList.remove('is-active');
    regLoupeToggle?.setAttribute('aria-pressed', 'false');

    const imgEl = document.getElementById('reg-modal-img');
    const typeEl = document.getElementById('reg-modal-type');
    const regionEl = document.getElementById('reg-modal-region');
    const badgeEl = document.getElementById('reg-modal-badge');
    const titleEl = document.getElementById('reg-modal-title');
    const originEl = document.getElementById('reg-modal-origin');
    const visualEl = document.getElementById('reg-modal-visual');
    const philEl = document.getElementById('reg-modal-philosophy');
    const craftEl = document.getElementById('reg-modal-craft');
    const appEl = document.getElementById('reg-modal-app');
    const pairedWrap = document.getElementById('reg-modal-paired-products');
    const customBtn = document.getElementById('reg-modal-custom-btn');

    if (imgEl) {
      imgEl.src = variety.patternSvg;
      imgEl.alt = `${variety.patternName} — ${variety.city}`;
    }
    if (regLoupeLens) {
      regLoupeLens.style.backgroundImage = `url("${variety.patternSvg}")`;
    }
    if (typeEl) {
      typeEl.textContent = variety.typeLabel;
      typeEl.className = `pill ${variety.type === 'songket' ? 'pill--gold' : 'pill--slate'}`;
    }
    if (regionEl) regionEl.textContent = variety.city;
    if (badgeEl) badgeEl.textContent = variety.badge;
    if (titleEl) titleEl.textContent = variety.patternName;
    if (originEl) originEl.textContent = `${variety.city}, Provinsi ${variety.province}`;
    if (visualEl) visualEl.textContent = variety.visualTrait;
    if (philEl) philEl.textContent = variety.philosophy;
    if (craftEl) craftEl.textContent = variety.craftingMethod;
    if (appEl) appEl.textContent = variety.lokakuApplication;

    if (pairedWrap) {
      const matchedProds = (variety.pairedProductIds || [])
        .map((pid) => PRODUCTS.find((p) => p.id === pid))
        .filter(Boolean);
      pairedWrap.innerHTML = matchedProds
        .map(
          (p) => `
          <a href="index.html#katalog" class="pill pill--cream">
            ${p.name} (${formatRupiah(p.price)})
          </a>
        `
        )
        .join('');
    }

    if (customBtn) {
      customBtn.setAttribute(
        'href',
        `index.html?customFabric=${encodeURIComponent(variety.customizerFabricId)}#custom-studio`
      );
    }

    openModal('regional-modal');
  }

  // Render Region Filter Chips
  if (regionChipsEl) {
    regionChipsEl.innerHTML = WASTRA_REGION_FILTERS.map(
      (rf, idx) => `
        <button type="button" class="region-chip ${idx === 0 ? 'is-active' : ''}" data-region-cluster="${rf.id}">
          ${rf.label}
        </button>
      `
    ).join('');

    regionChipsEl.querySelectorAll('.region-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        atlasState.region = chip.getAttribute('data-region-cluster') || 'all';
        regionChipsEl
          .querySelectorAll('.region-chip')
          .forEach((c) => c.classList.toggle('is-active', c === chip));
        renderRegionalAtlas(true);
      });
    });
  }

  const renderRegionalAtlas = (animate = false) => {
    if (!atlasGrid) return;
    const q = atlasState.query.toLowerCase().trim();

    const filtered = REGIONAL_WASTRA_VARIETIES.filter((v) => {
      if (atlasState.type !== 'all' && v.type !== atlasState.type) return false;
      if (atlasState.region !== 'all' && v.regionCluster !== atlasState.region) return false;
      if (q) {
        const haystack =
          `${v.city} ${v.province} ${v.patternName} ${v.philosophy} ${v.visualTrait} ${v.typeLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const isFiltered =
      atlasState.type !== 'all' || atlasState.region !== 'all' || q.length > 0;
    if (resetBtn) {
      if (isFiltered) resetBtn.removeAttribute('hidden');
      else resetBtn.setAttribute('hidden', '');
    }
    if (resultCountEl) {
      resultCountEl.innerHTML = `Menampilkan <strong>${filtered.length} variasi pola khas daerah</strong> dari 12 koleksi Nusantara`;
    }

    if (filtered.length === 0) {
      atlasGrid.innerHTML = `
        <div class="atlas-empty">
          <h3>Pola Daerah Tidak Ditemukan</h3>
          <p>Coba kata kunci lain seperti <em>Kawung</em>, <em>Palembang</em>, <em>Mega Mendung</em>, atau <em>Lombok</em>.</p>
        </div>
      `;
      return;
    }

    atlasGrid.innerHTML = '';
    filtered.forEach((v) => {
      const card = document.createElement('article');
      card.className = 'reg-card';
      const typePillClass = v.type === 'songket' ? 'pill--gold' : 'pill--slate';

      card.innerHTML = `
        <div class="reg-card__media" role="button" tabindex="0" aria-label="Perbesar pola ${v.patternName}">
          <img src="${v.patternSvg}" alt="${v.patternName} — ${v.city}" class="reg-card__img" loading="lazy" />
          <div class="reg-card__top-badges">
            <span class="pill pill--cream">${v.badge}</span>
            <span class="pill ${typePillClass}">${v.typeLabel}</span>
          </div>
          <div class="reg-card__bottom-bar">
            <span class="reg-card__origin">
              <i data-lucide="map-pin"></i>
              <span>${v.city}, ${v.province}</span>
            </span>
            <div class="reg-card__dots">
              ${v.dominantColors.map((hex) => `<span style="background:${hex}"></span>`).join('')}
            </div>
          </div>
        </div>

        <div class="reg-card__body">
          <h3 class="reg-card__title">${v.patternName}</h3>
          <p class="reg-card__trait"><strong>Ciri Pola:</strong> ${v.visualTrait}</p>
          <p class="reg-card__phil">${v.philosophy}</p>

          <div class="reg-card__app-box">
            <strong>Implementasi Produk LOKAKU</strong>
            <span>${v.lokakuApplication}</span>
          </div>

          <div class="reg-card__footer">
            <button type="button" class="btn btn--primary btn--sm js-open-reg-modal">
              <i data-lucide="zoom-in"></i>
              <span>Lensa 2.2x &amp; Info</span>
            </button>
            <a
              href="index.html?customFabric=${encodeURIComponent(v.customizerFabricId)}#custom-studio"
              class="btn btn--outline btn--sm"
            >
              <span>Custom Kain Ini</span>
            </a>
          </div>
        </div>
      `;

      card.querySelector('.reg-card__media')?.addEventListener('click', () => openRegionalModal(v));
      card.querySelector('.js-open-reg-modal')?.addEventListener('click', () => openRegionalModal(v));
      atlasGrid.appendChild(card);
    });

    refreshIcons();

    if (animate && window.gsap) {
      window.gsap.fromTo(
        atlasGrid.querySelectorAll('.reg-card'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, stagger: 0.045, ease: 'power2.out' }
      );
    }
  };

  typeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      atlasState.type = btn.getAttribute('data-wastra-type') || 'all';
      typeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderRegionalAtlas(true);
    });
  });

  searchInput?.addEventListener('input', () => {
    atlasState.query = searchInput.value || '';
    renderRegionalAtlas(false);
  });

  resetBtn?.addEventListener('click', () => {
    atlasState.type = 'all';
    atlasState.region = 'all';
    atlasState.query = '';
    if (searchInput) searchInput.value = '';
    typeBtns.forEach((b, i) => b.classList.toggle('is-active', i === 0));
    regionChipsEl
      ?.querySelectorAll('.region-chip')
      .forEach((c, i) => c.classList.toggle('is-active', i === 0));
    renderRegionalAtlas(true);
  });

  /* ------------------------------------------------------------------------
     6. CORE ENCYCLOPEDIA TABS, STORY CARDS & MOTIF CHIPS
     ------------------------------------------------------------------------ */
  const eduTabs = Array.from(document.querySelectorAll('[data-edu-tab]'));
  const storyCardsGrid = document.getElementById('edu-story-cards');
  const motifChipsWrap = document.getElementById('motif-chips');
  const motifDetailPanel = document.getElementById('motif-detail-panel');
  const swatchImgEl = document.getElementById('edu-fabric-swatch-img');

  const selectCoreEncyclopediaTab = (fabricKey, motifId = '') => {
    const key = fabricKey === 'songket' ? 'songket' : 'batik';
    const data = CULTURAL_DATA[key];
    if (!data) return;

    eduTabs.forEach((btn) => {
      const active = btn.getAttribute('data-edu-tab') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const badgeEl = document.getElementById('edu-unesco-badge');
    const headingEl = document.getElementById('edu-fabric-heading');
    const subEl = document.getElementById('edu-fabric-subtitle');
    const quoteEl = document.getElementById('edu-cuppa-quote');

    if (badgeEl) {
      badgeEl.textContent = data.badgeLabel;
      badgeEl.className = `pill ${key === 'songket' ? 'pill--gold' : 'pill--slate'}`;
    }
    if (headingEl) headingEl.textContent = data.name;
    if (subEl) subEl.textContent = data.heroSubtitle;
    if (quoteEl) quoteEl.textContent = `“${data.cuppaQuote}”`;

    if (swatchImgEl) {
      swatchImgEl.src = data.textureFallback;
      resolveWastraTexture(data.textureImage, data.textureFallback).then((best) => {
        if (swatchImgEl) swatchImgEl.src = best;
      });
    }

    if (storyCardsGrid) {
      storyCardsGrid.innerHTML = '';
      data.storyCards.forEach((sc) => {
        const card = document.createElement('article');
        card.className = 'edu-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.innerHTML = `
          <div class="edu-card__icon"><i data-lucide="${sc.icon}"></i></div>
          <span class="edu-card__label">${sc.label}</span>
          <h4 class="edu-card__title">${sc.title}</h4>
          <p class="edu-card__summary">${sc.summary}</p>
          <span class="edu-card__more">
            <span>Baca Selengkapnya</span>
            <i data-lucide="arrow-up-right"></i>
          </span>
        `;
        card.addEventListener('click', () => {
          document.getElementById('edu-modal-badge').textContent = `${data.shortName} • ${sc.label}`;
          document.getElementById('edu-modal-title').textContent = sc.title;
          document.getElementById('edu-modal-summary').textContent = sc.summary;
          document.getElementById('edu-modal-body').innerHTML = `<p>${sc.detail}</p>`;
          openModal('edu-modal');
        });
        storyCardsGrid.appendChild(card);
      });
    }

    const renderMotif = (motif) => {
      if (!motifDetailPanel || !motif) return;
      const relatedProducts = PRODUCTS.filter((p) => p.motifKey === motif.id);
      motifDetailPanel.innerHTML = `
        ${
          motif.image
            ? `<figure class="motif-detail__photo"><img src="${assetUrl(motif.image)}" alt="Close-up kain ${motif.name}" loading="lazy" onerror="this.closest('figure').remove()" /></figure>`
            : ''
        }
        <div class="motif-detail__top">
          <strong>${motif.name}</strong>
          <span class="pill pill--taupe">${motif.origin}</span>
        </div>
        <div class="motif-detail__keywords">
          ${motif.keywords.map((kw) => `<span class="pill pill--pink">${kw}</span>`).join('')}
        </div>
        <p>${motif.meaning}</p>
        <small class="motif-detail__note">✨ Di Koleksi Lokaku: ${motif.lokakuNote}</small>
        ${
          relatedProducts.length
            ? `<div class="motif-detail__products">${relatedProducts
                .map((p) => `<a href="index.html#katalog" class="pill pill--cream">${p.name}</a>`)
                .join('')}</div>`
            : ''
        }
      `;
    };

    const initialMotif = data.motifs.find((m) => m.id === motifId) || data.motifs[0];

    if (motifChipsWrap) {
      motifChipsWrap.innerHTML = '';
      data.motifs.forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `motif-chip ${m === initialMotif ? 'is-active' : ''}`;
        btn.dataset.motifId = m.id;
        btn.textContent = m.name;
        btn.addEventListener('click', () => {
          motifChipsWrap.querySelectorAll('.motif-chip').forEach((c) => c.classList.toggle('is-active', c === btn));
          renderMotif(m);
        });
        motifChipsWrap.appendChild(btn);
      });
    }
    renderMotif(initialMotif);
    refreshIcons();
  };

  eduTabs.forEach((btn) => {
    btn.addEventListener('click', () =>
      selectCoreEncyclopediaTab(btn.getAttribute('data-edu-tab') || 'batik')
    );
  });

  /* ------------------------------------------------------------------------
     7. PRODUCT ANATOMY, LINKED PRODUCTS & COMPARISON MATRIX
     ------------------------------------------------------------------------ */
  const anatomyGrid = document.getElementById('anatomy-grid');
  if (anatomyGrid) {
    anatomyGrid.innerHTML = PRODUCT_CRAFT_ANATOMY.map(
      (item) => `
        <article class="anatomy-card">
          <div class="anatomy-card__head">
            <div class="anatomy-card__icon"><i data-lucide="${item.icon}"></i></div>
            <div>
              <span class="pill pill--gold">${item.badge}</span>
            </div>
          </div>
          <h3>${item.title}</h3>
          <p class="anatomy-card__sub">${item.subtitle}</p>
          <ul class="anatomy-card__list">
            ${item.points
              .map(
                (pt) => `
                <li>
                  <i data-lucide="check-circle-2"></i>
                  <span>${pt}</span>
                </li>
              `
              )
              .join('')}
          </ul>
          <a href="${item.ctaHref}" class="btn btn--outline btn--sm anatomy-card__cta">
            <span>${item.ctaText}</span>
            <i data-lucide="arrow-right"></i>
          </a>
        </article>
      `
    ).join('');
  }

  const linkedProductsGrid = document.getElementById('edu-linked-products-grid');
  if (linkedProductsGrid) {
    linkedProductsGrid.innerHTML = PRODUCTS.map((p) => {
      return `
        <a href="index.html#katalog" class="edu-mini-prod">
          <img src="${assetUrl(p.image)}" alt="${p.name}" loading="lazy" data-fallback-id="${p.id}" />
          <div>
            <strong>${p.name}</strong>
            <span>${p.category} • Kain ${p.fabric}</span>
            <em>${formatRupiah(p.price)}</em>
          </div>
        </a>
      `;
    }).join('');
    linkedProductsGrid.querySelectorAll('img[data-fallback-id]').forEach((img) => {
      const prod = PRODUCTS.find((p) => p.id === img.dataset.fallbackId);
      if (prod) applyImageFallback(img, prod.fallbackImage);
    });
  }

  const comparisonTbody = document.getElementById('comparison-tbody');
  if (comparisonTbody) {
    comparisonTbody.innerHTML = WASTRA_COMPARISON_ROWS.map(
      (row) => `
        <tr>
          <td>${row.aspect}</td>
          <td>${row.batik}</td>
          <td>${row.songket}</td>
        </tr>
      `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     8. CARE GUIDE TABS & EMBEDDED + MODAL LIVE QR CODES
     ------------------------------------------------------------------------ */
  const careAccordion = document.getElementById('care-accordion');
  const careBtns = Array.from(document.querySelectorAll('[data-care-tab]'));

  const renderCareGuide = (fabricKey) => {
    const key = fabricKey === 'songket' ? 'songket' : 'batik';
    const data = CULTURAL_DATA[key];
    careBtns.forEach((b) =>
      b.classList.toggle('is-active', b.getAttribute('data-care-tab') === key)
    );
    if (!careAccordion || !data) return;

    careAccordion.innerHTML = data.careGuide
      .map(
        (cg, idx) => `
        <details class="care-item" ${idx === 0 ? 'open' : ''}>
          <summary class="care-item__summary">
            <span>${cg.question}</span>
            <i data-lucide="chevron-down"></i>
          </summary>
          <div class="care-item__body"><p>${cg.answer}</p></div>
        </details>
      `
      )
      .join('');
    refreshIcons();
  };

  careBtns.forEach((btn) => {
    btn.addEventListener('click', () =>
      renderCareGuide(btn.getAttribute('data-care-tab') || 'batik')
    );
  });

  // Render Inline & Modal QR Codes
  const renderAllQrCodes = () => {
    const batikUrl = buildQrTargetUrl('batik');
    const songketUrl = buildQrTargetUrl('songket');

    renderQrBox(document.getElementById('inline-qr-batik'), batikUrl, '#862921');
    renderQrBox(document.getElementById('inline-qr-songket'), songketUrl, '#633231');
    renderQrBox(document.getElementById('qr-canvas-batik'), batikUrl, '#862921');
    renderQrBox(document.getElementById('qr-canvas-songket'), songketUrl, '#633231');

    const urlB = document.getElementById('qr-url-batik');
    const urlS = document.getElementById('qr-url-songket');
    if (urlB) urlB.textContent = batikUrl;
    if (urlS) urlS.textContent = songketUrl;
  };

  document.getElementById('btn-open-qr-sim')?.addEventListener('click', () => {
    renderAllQrCodes();
    openModal('qr-modal');
  });
  document.getElementById('btn-print-qr')?.addEventListener('click', () => window.print());

  /* ------------------------------------------------------------------------
     9. DEEP-LINK ARRIVAL HANDLER (?kain=..., ?source=qr, ?produk=..., ?pola=...)
     ------------------------------------------------------------------------ */
  const activatePortalDeepLink = ({ kain, source, produkId, polaId, motifId = '', scroll = false }) => {
    const resolvedFabric = kain === 'songket' ? 'songket' : kain === 'batik' ? 'batik' : null;

    if (resolvedFabric) {
      atlasState.type = resolvedFabric;
      typeBtns.forEach((b) =>
        b.classList.toggle('is-active', b.getAttribute('data-wastra-type') === resolvedFabric)
      );
      selectCoreEncyclopediaTab(resolvedFabric, motifId);
      renderCareGuide(resolvedFabric);
    } else {
      selectCoreEncyclopediaTab('batik', motifId);
      renderCareGuide('batik');
    }

    renderRegionalAtlas(false);

    const qrToast = document.getElementById('qr-toast');
    const qrBanner = document.getElementById('edukasi-qr-banner');
    const linkedStrip = document.getElementById('qr-linked-product-strip');

    if (source === 'qr' || resolvedFabric || produkId) {
      const fabricLabel = resolvedFabric === 'songket' ? 'Kain Songket' : 'Kain Batik';
      qrBanner?.removeAttribute('hidden');

      if (source === 'qr') {
        qrToast?.removeAttribute('hidden');
        document.getElementById('qr-toast-title').textContent =
          `Kamu Baru Saja Memindai Tag QR ${fabricLabel} Lokaku!`;
        document.getElementById('qr-banner-heading').textContent =
          `Selamat Datang! Kamu Baru Saja Memindai Tag QR Kemasan — Edisi ${fabricLabel}.`;
      } else if (produkId) {
        const prod = PRODUCTS.find((p) => p.id === produkId);
        if (prod) {
          document.getElementById('qr-banner-eyebrow').textContent = 'INFORMASI KAIN & PRODUK TERHUBUNG';
          document.getElementById('qr-banner-heading').textContent =
            `Mengenal Karakter ${fabricLabel} di Balik ${prod.name}`;
          if (linkedStrip) {
            linkedStrip.removeAttribute('hidden');
            linkedStrip.innerHTML = `
              <img src="${assetUrl(prod.image)}" alt="${prod.name}" onerror="this.onerror=null;this.style.display='none'" />
              <div>
                <strong>${prod.name} • ${formatRupiah(prod.price)}</strong>
                <span>${prod.specs.material} — ${prod.specs.kemasan}</span>
              </div>
            `;
          }
        }
      }
    }

    if (polaId) {
      const targetVariety = REGIONAL_WASTRA_VARIETIES.find((v) => v.id === polaId);
      if (targetVariety) {
        setTimeout(() => openRegionalModal(targetVariety), 320);
      }
    } else if (motifId) {
      // Product "Pelajari Cerita Motif Ini" deep link → scroll to Ensiklopedia & highlight the motif chip
      setTimeout(() => {
        smoothScrollTo('#ensiklopedia-inti');
        const chip = document.querySelector(`#motif-chips .motif-chip[data-motif-id="${motifId}"]`);
        if (chip) {
          chip.classList.add('is-deeplinked');
          setTimeout(() => chip.classList.remove('is-deeplinked'), 2600);
        }
      }, 450);
    } else if (scroll && (source === 'qr' || resolvedFabric)) {
      setTimeout(() => smoothScrollTo('#atlas-daerah'), 450);
    }
  };

  document.getElementById('qr-toast-close')?.addEventListener('click', () => {
    document.getElementById('qr-toast')?.setAttribute('hidden', '');
  });

  // Wire instant in-page simulation buttons
  document.querySelectorAll('[data-sim-qr]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const fab = btn.getAttribute('data-sim-qr') || 'batik';
      closeModal('qr-modal');
      if (window.history?.pushState) {
        window.history.pushState({}, '', `edukasi.html?kain=${fab}&source=qr`);
      }
      activatePortalDeepLink({ kain: fab, source: 'qr', scroll: true });
    });
  });

  // Read initial query parameters
  const urlParams = new URLSearchParams(window.location.search);
  activatePortalDeepLink({
    kain: (urlParams.get('kain') || '').toLowerCase(),
    source: (urlParams.get('source') || '').toLowerCase(),
    produkId: urlParams.get('produk') || '',
    polaId: urlParams.get('pola') || '',
    motifId: urlParams.get('motif') || '',
    scroll: urlParams.get('source') === 'qr'
  });

  renderAllQrCodes();
  refreshIcons();
}

// Auto-boot when loaded as standalone page entry on edukasi.html
if (typeof document !== 'undefined' && document.body?.dataset.page === 'edukasi') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapStandaloneEdukasiPortal);
  } else {
    bootstrapStandaloneEdukasiPortal();
  }
}
