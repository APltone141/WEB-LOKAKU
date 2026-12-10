/**
 * LOKAKU ("Lokal Milikku") — Main Motion, Interaction & Mascot Orchestrator
 * Features:
 * - Lenis Smooth Scroll synced with GSAP 3 ScrollTrigger
 * - Preloader Curtain Reveal + Editorial Split-Text Hero Stagger
 * - 3D WebGL Stage Mode Controls & Craftsmanship Panel Sync
 * - Pointer-based 3D Perspective Tilt + Glare Sheen on .bento-card
 * - Persistent Dark / Light Theme Toggle
 * - Contextual Floating Cuppa Mascot Assistant
 * - Progressive Module Loader & Resilient Asset Alternatives
 */

import {
  BRAND_LINKS,
  CULTURAL_DATA,
  CUPPA_SECTION_TIPS,
  applyImageFallback,
  createCuppaFallbackSVG,
  createLogoFallbackSVG
} from './data.js';

import {
  initThreeScenes,
  switch3DModel,
  set3DAutoRotate,
  reset3DCamera,
  zoom3DCamera,
  set3DLightingTheme
} from './three-scene.js';

import { initCatalog } from './catalog.js';
import { initCustomizer } from './customizer.js';
import { initEdukasi } from './edukasi.js';

let lenisInstance = null;

/* ==========================================================================
   1. THEME PERSISTENCE (LIGHT DEFAULT + ESPRESSO DARK MODE)
   ========================================================================== */
function initThemeToggle() {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const validTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', validTheme);
    if (metaTheme) {
      metaTheme.setAttribute('content', validTheme === 'dark' ? '#1F1212' : '#EBD8C2');
    }
    try {
      localStorage.setItem('lokaku-theme', validTheme);
    } catch {
      // Ignore storage restrictions
    }
  };

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('lokaku-theme');
  } catch {
    savedTheme = null;
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  }

  themeBtn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ==========================================================================
   2. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SYNC
   ========================================================================== */
export function getLenis() {
  return lenisInstance;
}

export function smoothScrollTo(target, offset = -84) {
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initLenisAndGSAP() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (window.Lenis && !prefersReduced) {
    lenisInstance = new window.Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    if (window.gsap && window.ScrollTrigger) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }
}

/* ==========================================================================
   3. GLOBAL MODAL & NAVIGATION CONTROLLER
   ========================================================================== */
export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  lenisInstance?.stop();
  refreshIcons(modal);
}

export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.setAttribute('hidden', '');

  const anyOpen = document.querySelector('.modal:not([hidden])');
  if (!anyOpen) {
    document.body.style.overflow = '';
    lenisInstance?.start();
  }
}

export function closeAllModals() {
  document.querySelectorAll('.modal:not([hidden])').forEach((m) => {
    m.setAttribute('hidden', '');
  });
  document.body.style.overflow = '';
  lenisInstance?.start();
}

export function refreshIcons() {
  if (!window.lucide) return;
  if (window.lucide.icons) {
    window.lucide.createIcons({
      icons: window.lucide.icons,
      attrs: { 'stroke-width': 2 }
    });
  } else {
    window.lucide.createIcons();
  }
}

function initNavbarAndModalEvents() {
  const navbar = document.getElementById('navbar');
  const burgerBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');

  const closeMobileDrawer = () => {
    if (!drawer || drawer.hasAttribute('hidden')) return;
    drawer.setAttribute('hidden', '');
    burgerBtn?.setAttribute('aria-expanded', 'false');
  };

  burgerBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const willOpen = drawer.hasAttribute('hidden');
    if (willOpen) {
      drawer.removeAttribute('hidden');
      burgerBtn.setAttribute('aria-expanded', 'true');
    } else {
      closeMobileDrawer();
    }
  });

  // Sticky glass elevation & active nav link highlight
  const navLinks = Array.from(document.querySelectorAll('.navbar__link'));
  const onScroll = () => {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight active navbar link by section
  if ('IntersectionObserver' in window && navLinks.length > 0) {
    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    document.querySelectorAll('main section[id], footer[id]').forEach((sec) => secObserver.observe(sec));
  }

  // Smooth in-page hash navigation
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const targetHash = anchor.getAttribute('href');
      if (targetHash && targetHash.length > 1) {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          e.preventDefault();
          closeMobileDrawer();
          smoothScrollTo(targetEl);
        }
      }
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const id = closeBtn.getAttribute('data-close-modal');
      if (id) closeModal(id);
    }
  });

  // Esc closes modals, mobile drawer, and Cuppa bubble
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileDrawer();
      const bubble = document.getElementById('cuppa-bubble');
      const trigger = document.getElementById('cuppa-toggle-btn');
      if (bubble && !bubble.hasAttribute('hidden')) {
        bubble.setAttribute('hidden', '');
        trigger?.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

/* ==========================================================================
   4. SYNC BRAND LINKS & ASSET FALLBACKS
   ========================================================================== */
function initBrandLinksAndAssetFallbacks() {
  document.querySelectorAll('[data-shopee-link]').forEach((el) => {
    el.setAttribute('href', BRAND_LINKS.shopee);
  });
  document.querySelectorAll('[data-ig-link]').forEach((el) => {
    el.setAttribute('href', BRAND_LINKS.instagram);
  });
  document.querySelectorAll('[data-tiktok-link]').forEach((el) => {
    el.setAttribute('href', BRAND_LINKS.tiktok);
  });
  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    el.setAttribute('href', `https://wa.me/${BRAND_LINKS.whatsappNumber}`);
  });

  const cuppaFallback = createCuppaFallbackSVG();
  document.querySelectorAll('img[src*="cuppa"]').forEach((img) => {
    applyImageFallback(img, cuppaFallback);
    if (img.complete && img.naturalWidth === 0) img.src = cuppaFallback;
  });

  const logoFallback = createLogoFallbackSVG();
  document.querySelectorAll('img[src*="logo"]').forEach((img) => {
    applyImageFallback(img, logoFallback, BRAND_LINKS.assets.logoFallbackPath);
  });

  const swatchImg = document.getElementById('edu-fabric-swatch-img');
  if (swatchImg) {
    applyImageFallback(swatchImg, CULTURAL_DATA.batik.textureFallback);
    if (swatchImg.complete && swatchImg.naturalWidth === 0) {
      swatchImg.src = CULTURAL_DATA.batik.textureFallback;
    }
  }
}

/* ==========================================================================
   5. 3D STAGE CONTROLS & CRAFTSMANSHIP SIDE PANEL
   ========================================================================== */
function init3DStageControls() {
  const modeButtons = document.querySelectorAll('.mode-btn[data-3d-mode]');
  const badgeEl = document.getElementById('stage-active-badge');
  const tagEl = document.getElementById('stage-info-tag');
  const titleEl = document.getElementById('stage-info-title');
  const descEl = document.getElementById('stage-info-desc');
  const listEl = document.getElementById('stage-info-highlights');
  const eduBtn = document.getElementById('stage-btn-edu');

  const autoRotateBtn = document.getElementById('toggle-autorotate');
  const resetCamBtn = document.getElementById('reset-3d-camera');
  const zoomInBtn = document.getElementById('zoom-3d-in');
  const zoomOutBtn = document.getElementById('zoom-3d-out');
  const lightingBtn = document.getElementById('toggle-3d-lighting');
  const lightingLabel = document.getElementById('lighting-3d-label');

  const syncStageUI = (modeId, meta, animateCard = true) => {
    modeButtons.forEach((b) => {
      const isMatch = b.getAttribute('data-3d-mode') === modeId;
      b.classList.toggle('is-active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });

    if (!meta) return;
    if (badgeEl) badgeEl.textContent = meta.badge;
    if (tagEl) {
      tagEl.textContent = meta.tag || meta.fabric;
      tagEl.className = `pill ${meta.eduId === 'songket' ? 'pill--gold' : 'pill--slate'}`;
    }
    if (titleEl) titleEl.textContent = meta.title;
    if (descEl) descEl.textContent = meta.desc;

    if (eduBtn && meta.eduId) {
      const params = new URLSearchParams({
        kain: meta.eduId,
        motif: meta.motifKey || '',
        produk: meta.catalogId || ''
      });
      eduBtn.setAttribute('href', `edukasi.html?${params.toString()}#ensiklopedia-inti`);
    }

    if (listEl && Array.isArray(meta.highlights)) {
      listEl.innerHTML = meta.highlights
        .map(
          (item) => `
          <li>
            <i data-lucide="check-circle-2"></i>
            <span>${item}</span>
          </li>
        `
        )
        .join('');
      refreshIcons(listEl);
    }

    if (animateCard && window.gsap) {
      window.gsap.fromTo(
        '#stage-info-card > *',
        { y: 10, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.05, ease: 'power2.out' }
      );
    }
  };

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-3d-mode') || 'scrunchie-songket';
      switch3DModel(mode);
    });
  });

  // Sync HUD pills & info card whenever switch3DModel is called (from pills OR Catalog modal)
  window.addEventListener('lokaku:3d-model-change', (e) => {
    const { id, meta } = e.detail || {};
    syncStageUI(id, meta, true);
  });

  autoRotateBtn?.addEventListener('click', () => {
    const currentlyActive = autoRotateBtn.getAttribute('aria-pressed') === 'true';
    const nextState = set3DAutoRotate(!currentlyActive);
    autoRotateBtn.setAttribute('aria-pressed', String(nextState));
    autoRotateBtn.classList.toggle('is-active', nextState);
  });

  resetCamBtn?.addEventListener('click', () => {
    reset3DCamera();
  });

  zoomInBtn?.addEventListener('click', () => zoom3DCamera('in'));
  zoomOutBtn?.addEventListener('click', () => zoom3DCamera('out'));

  lightingBtn?.addEventListener('click', () => {
    const isDark = lightingBtn.getAttribute('aria-pressed') === 'true';
    const nextTheme = set3DLightingTheme(isDark ? 'light' : 'dark');
    const nowDark = nextTheme === 'dark';
    lightingBtn.setAttribute('aria-pressed', String(nowDark));
    lightingBtn.classList.toggle('is-active', nowDark);
    if (lightingLabel) {
      lightingLabel.textContent = nowDark ? 'Dramatis Gelap' : 'Studio Terang';
    }
    const iconEl = lightingBtn.querySelector('i, svg');
    if (iconEl) {
      const nextIcon = document.createElement('i');
      nextIcon.setAttribute('data-lucide', nowDark ? 'moon' : 'sun');
      iconEl.replaceWith(nextIcon);
      refreshIcons(lightingBtn);
    }
  });
}

/* ==========================================================================
   6. 3D PERSPECTIVE TILT MICRO-INTERACTION ON .bento-card
   ========================================================================== */
export function bindBentoCardTilt(scope = document) {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || prefersReduced) return;

  const cards = scope.querySelectorAll('.bento-card:not([data-tilt-bound])');
  cards.forEach((card) => {
    card.setAttribute('data-tilt-bound', 'true');

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const rotateY = (relX - 0.5) * 9; // max ±4.5 deg
      const rotateX = (0.5 - relY) * 8; // max ±4 deg

      card.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* ==========================================================================
   7. PRELOADER CURTAIN REVEAL & GSAP SCROLLTRIGGER CHOREOGRAPHY
   ========================================================================== */
function prepareHeroSplitText() {
  const titleEl = document.querySelector('[data-split-hero]');
  if (!titleEl || titleEl.dataset.splitReady) return;
  titleEl.dataset.splitReady = 'true';

  const wrapTextNodes = (node) => {
    const childNodes = Array.from(node.childNodes);
    childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent || '';
        const parts = text.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'hero-word';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrapTextNodes(child);
      }
    });
  };

  wrapTextNodes(titleEl);
}

function runPreloaderAndHeroChoreography() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const pct = document.getElementById('preloader-percent');

  prepareHeroSplitText();

  let progress = 12;
  const tick = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 18) + 14);
    if (bar) bar.style.width = `${progress}%`;
    if (pct) pct.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        preloader?.classList.add('is-hidden');
        animateHeroEntrance();
      }, 200);
    }
  }, 80);
}

function animateHeroEntrance() {
  if (!window.gsap) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const tl = window.gsap.timeline({ defaults: { ease: 'expo.out' } });

  tl.from('.hero__eyebrow-row > *', {
    y: 18,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08
  })
    .from(
      '.hero-word',
      {
        y: 34,
        opacity: 0,
        rotateX: -28,
        duration: 0.78,
        stagger: 0.045
      },
      '-=0.45'
    )
    .from(
      ['.hero__tagline', '.hero__desc', '.hero__cta-group', '.hero__trust-strip'],
      {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09
      },
      '-=0.52'
    )
    .from(
      '.hero__frame',
      {
        scale: 0.94,
        y: 28,
        opacity: 0,
        duration: 0.9
      },
      '-=0.68'
    )
    .from(
      '.cuppa-hero-badge',
      {
        y: 20,
        opacity: 0,
        duration: 0.65
      },
      '-=0.5'
    );
}

export function initScrollReveals() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Section Headers
  window.gsap.utils.toArray('.section-header').forEach((header) => {
    window.gsap.from(header, {
      y: 30,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 86%',
        once: true
      }
    });
  });

  // 3D Stage & Craftsmanship Info
  window.gsap.from(['.stage-card', '.stage-info'], {
    y: 36,
    opacity: 0,
    duration: 0.85,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#showcase-3d',
      start: 'top 80%',
      once: true
    }
  });

  // Bento Cards Stagger
  const bentoCards = document.querySelectorAll('#bento-grid .bento-card');
  if (bentoCards.length > 0) {
    window.gsap.from(bentoCards, {
      y: 34,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#bento-grid',
        start: 'top 84%',
        once: true
      }
    });
  }

  // Packaging Comparison Strip
  window.gsap.from('.packaging-strip .pack-card', {
    y: 28,
    opacity: 0,
    duration: 0.72,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.packaging-strip',
      start: 'top 85%',
      once: true
    }
  });

  // Custom Studio Steps & Live Preview Ticket
  window.gsap.from('.studio-step', {
    y: 26,
    opacity: 0,
    duration: 0.68,
    stagger: 0.09,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#custom-studio',
      start: 'top 80%',
      once: true
    }
  });

  window.gsap.from('#custom-preview-card', {
    y: 32,
    opacity: 0,
    duration: 0.82,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#custom-studio',
      start: 'top 78%',
      once: true
    }
  });

  // Cultural Education Gateway Section
  const eduGateway = document.querySelector('.edu-gateway');
  if (eduGateway) {
    window.gsap.from(eduGateway, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#edukasi',
        start: 'top 82%',
        once: true
      }
    });
  }

  // Brand Story & SDG Impact Badges
  window.gsap.from('.story-card', {
    y: 34,
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#brand-story',
      start: 'top 82%',
      once: true
    }
  });
}

/* ==========================================================================
   8. FLOATING CUPPA MASCOT ASSISTANT WIDGET
   ========================================================================== */
function initCuppaAssistant() {
  const toggleBtn = document.getElementById('cuppa-toggle-btn');
  const closeBtn = document.getElementById('cuppa-bubble-close');
  const bubble = document.getElementById('cuppa-bubble');
  const badgeEl = document.getElementById('cuppa-tip-badge');
  const textEl = document.getElementById('cuppa-tip-text');
  const primaryActionEl = document.getElementById('cuppa-primary-action');

  if (!toggleBtn || !bubble) return;

  let userDismissed = false;

  const setBubbleOpen = (open) => {
    if (open) {
      bubble.removeAttribute('hidden');
      toggleBtn.setAttribute('aria-expanded', 'true');
    } else {
      bubble.setAttribute('hidden', '');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isHidden = bubble.hasAttribute('hidden');
    setBubbleOpen(isHidden);
  });

  closeBtn?.addEventListener('click', () => {
    userDismissed = true;
    setBubbleOpen(false);
  });

  // Update contextual message as user scrolls sections
  const applySectionTip = (sectionKey) => {
    const tip = CUPPA_SECTION_TIPS[sectionKey];
    if (!tip) return;

    if (badgeEl) badgeEl.textContent = tip.badge;
    if (textEl) textEl.textContent = tip.message;

    if (primaryActionEl) {
      primaryActionEl.textContent = tip.ctaLabel;
      if (tip.ctaTarget === 'shopee') {
        primaryActionEl.setAttribute('href', BRAND_LINKS.shopee);
        primaryActionEl.setAttribute('target', '_blank');
        primaryActionEl.setAttribute('rel', 'noopener noreferrer');
        primaryActionEl.removeAttribute('data-open-qr');
      } else if (tip.ctaTarget === 'qr-modal') {
        primaryActionEl.setAttribute('href', '#edukasi');
        primaryActionEl.removeAttribute('target');
        primaryActionEl.setAttribute('data-open-qr', 'true');
      } else {
        primaryActionEl.setAttribute('href', tip.ctaTarget);
        primaryActionEl.removeAttribute('target');
        primaryActionEl.removeAttribute('data-open-qr');
      }
    }
  };

  primaryActionEl?.addEventListener('click', (e) => {
    if (primaryActionEl.getAttribute('data-open-qr') === 'true') {
      e.preventDefault();
      openModal('qr-modal');
    }
  });

  // Observe sections for contextual Cuppa tips
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute('data-section');
            if (key) applySectionTip(key);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    document.querySelectorAll('[data-section]').forEach((sec) => observer.observe(sec));
  }

  // Gentle auto-greeting on desktop 2.8s after load if not dismissed
  if (window.innerWidth >= 900) {
    setTimeout(() => {
      if (!userDismissed && bubble.hasAttribute('hidden')) {
        setBubbleOpen(true);
      }
    }, 2800);
  }
}

/* ==========================================================================
   9. BOOTSTRAP APPLICATION (ALL MODULES INTEGRATED)
   ========================================================================== */
function bootstrapLokakuApp() {
  initThemeToggle();
  initBrandLinksAndAssetFallbacks();
  initLenisAndGSAP();
  initNavbarAndModalEvents();

  // Boot WebGL Scenes (Hero Flowing Fabric + 360° Product Showcase)
  initThreeScenes();
  init3DStageControls();

  // Boot Catalog + Loupe, Customizer Studio, and Cultural Education + QR Deep-Link Hub
  initCatalog({ openModal, closeModal, smoothScrollTo, bindBentoCardTilt, refreshIcons });
  initCustomizer({ refreshIcons });
  initEdukasi({ openModal, closeModal, smoothScrollTo, refreshIcons });

  refreshIcons();
  initCuppaAssistant();
  initScrollReveals();
  runPreloaderAndHeroChoreography();

  if (window.ScrollTrigger) {
    window.addEventListener('load', () => window.ScrollTrigger.refresh());
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapLokakuApp);
} else {
  bootstrapLokakuApp();
}
