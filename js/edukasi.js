/**
 * LOKAKU ("Lokal Milikku") — Cultural Education Hub & Phygital QR Deep-Link Engine
 * Features:
 * - URL Query Deep-Link Handler (?kain=batik, ?kain=songket, ?source=qr)
 * - Cuppa-Guided Welcome Toast & QR Arrival Banner
 * - Interactive Tabbed Batik & Songket Encyclopedia + Story Deep-Dive Modal
 * - Interactive Motif Philosophy Explorer Chips
 * - Smooth Care Guide Accordion
 * - Live Scannable QR Code Tag Generator & Print Sheet for PMW Pitch / Packaging Team
 */

import {
  CULTURAL_DATA,
  BRAND_LINKS,
  applyImageFallback
} from './data.js';

const textureCheckCache = new Map();

/**
 * Check if local kain-batik.jpg / kain-songket.jpg exists so we use crisp SVG weave alternatives
 * first without triggering 404 console errors when optional photos are not yet uploaded.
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
 * Build target QR deep-link URL cleanly from current origin or fallback domain
 */
function buildQrTargetUrl(fabricKey, customBase = '') {
  let base = customBase.trim();
  if (!base) {
    if (
      typeof window !== 'undefined' &&
      window.location.protocol.startsWith('http')
    ) {
      base = `${window.location.origin}${window.location.pathname}`;
    } else {
      base = BRAND_LINKS.websiteUrl || 'https://lokaku-id.vercel.app/';
    }
  }
  const url = new URL(base, 'https://lokaku-id.vercel.app/');
  url.searchParams.set('kain', fabricKey);
  url.searchParams.set('source', 'qr');
  return url.toString();
}

/**
 * Initialize Cultural Education Hub, QR Deep-Link Handler & QR Tag Generator Modal
 */
export function initEdukasi(helpers = {}) {
  const {
    openModal = (id) => document.getElementById(id)?.removeAttribute('hidden'),
    closeModal = (id) => document.getElementById(id)?.setAttribute('hidden', ''),
    smoothScrollTo = (el) => document.querySelector(el)?.scrollIntoView({ behavior: 'smooth' }),
    refreshIcons = () => {}
  } = helpers;

  const eduSection = document.getElementById('edukasi');
  if (!eduSection) return;

  // Encyclopedia DOM Nodes
  const tabButtons = Array.from(document.querySelectorAll('[data-edu-tab]'));
  const cuppaQuoteEl = document.getElementById('edu-cuppa-quote');
  const unescoBadgeEl = document.getElementById('edu-unesco-badge');
  const fabricHeadingEl = document.getElementById('edu-fabric-heading');
  const fabricSubtitleEl = document.getElementById('edu-fabric-subtitle');
  const swatchImgEl = document.getElementById('edu-fabric-swatch-img');
  const storyCardsGrid = document.getElementById('edu-story-cards');
  const motifChipsWrap = document.getElementById('motif-chips');
  const motifDetailPanel = document.getElementById('motif-detail-panel');
  const careAccordionWrap = document.getElementById('care-accordion');

  // Education Deep-Dive Modal Nodes
  const eduModalBadge = document.getElementById('edu-modal-badge');
  const eduModalTitle = document.getElementById('edu-modal-title');
  const eduModalSummary = document.getElementById('edu-modal-summary');
  const eduModalBody = document.getElementById('edu-modal-body');

  // QR Deep-Link Banner & Toast Nodes
  const qrToast = document.getElementById('qr-toast');
  const qrToastTitle = document.getElementById('qr-toast-title');
  const qrToastDesc = document.getElementById('qr-toast-desc');
  const qrToastClose = document.getElementById('qr-toast-close');
  const qrArrivalBanner = document.getElementById('edukasi-qr-banner');
  const qrBannerHeading = document.getElementById('qr-banner-heading');
  const qrBannerSubtext = document.getElementById('qr-banner-subtext');

  let activeFabricKey = 'batik';

  /* ------------------------------------------------------------------------
     1. RENDER ACTIVE FABRIC ENCYCLOPEDIA (BATIK / SONGKET)
     ------------------------------------------------------------------------ */
  const openStoryModal = (storyCard, fabricData) => {
    if (eduModalBadge) {
      eduModalBadge.textContent = `${fabricData.shortName} • ${storyCard.label}`;
      eduModalBadge.className = `pill ${
        fabricData.id === 'songket' ? 'pill--gold' : 'pill--slate'
      }`;
    }
    if (eduModalTitle) eduModalTitle.textContent = storyCard.title;
    if (eduModalSummary) eduModalSummary.textContent = storyCard.summary;
    if (eduModalBody) {
      eduModalBody.innerHTML = `
        <p>${storyCard.detail}</p>
        <p><strong>Pesan Cuppa:</strong> Dengan mengenakan aksesoris ${fabricData.shortName} Lokaku dalam aktivitas harian, kamu turut menjaga eksistensi pengrajin dan memperkenalkan kekayaan wastra Indonesia kepada teman-teman di sekitarmu.</p>
      `;
    }
    openModal('edu-modal');
  };

  const renderMotifPhilosophy = (motif, animate = false) => {
    if (!motifDetailPanel || !motif) return;
    motifDetailPanel.innerHTML = `
      <div class="motif-detail__top">
        <strong>${motif.name}</strong>
        <span class="pill pill--taupe">${motif.origin}</span>
      </div>
      <div class="motif-detail__keywords">
        ${motif.keywords.map((kw) => `<span class="pill pill--pink">${kw}</span>`).join('')}
      </div>
      <p>${motif.meaning}</p>
      <small class="motif-detail__note">✨ Di Koleksi Lokaku: ${motif.lokakuNote}</small>
    `;

    if (animate && window.gsap) {
      window.gsap.fromTo(
        motifDetailPanel,
        { y: 8, opacity: 0.45 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
    }
  };

  const selectFabricTab = (fabricKey, animate = false) => {
    const normalizedKey = fabricKey === 'songket' ? 'songket' : 'batik';
    activeFabricKey = normalizedKey;
    const data = CULTURAL_DATA[normalizedKey];
    if (!data) return;

    // Sync Tab Active States
    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-edu-tab') === normalizedKey;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    // Update Cuppa Story Bubble & Overview Header
    if (cuppaQuoteEl) cuppaQuoteEl.textContent = `“${data.cuppaQuote}”`;
    if (unescoBadgeEl) {
      unescoBadgeEl.textContent = data.badgeLabel;
      unescoBadgeEl.className = `pill ${
        normalizedKey === 'songket' ? 'pill--gold' : 'pill--slate'
      }`;
    }
    if (fabricHeadingEl) fabricHeadingEl.textContent = data.name;
    if (fabricSubtitleEl) fabricSubtitleEl.textContent = data.heroSubtitle;

    // Set Swatch Image (Alternative SVG weave immediately, upgrade if local photo exists)
    if (swatchImgEl) {
      swatchImgEl.src = data.textureFallback;
      swatchImgEl.alt = `Tekstur ${data.name}`;
      applyImageFallback(swatchImgEl, data.textureFallback);
      resolveWastraTexture(data.textureImage, data.textureFallback).then((bestTex) => {
        if (activeFabricKey === normalizedKey && swatchImgEl) {
          swatchImgEl.src = bestTex;
        }
      });
    }

    // Render 4 Interactive Story Cards
    if (storyCardsGrid) {
      storyCardsGrid.innerHTML = '';
      data.storyCards.forEach((sc) => {
        const card = document.createElement('article');
        card.className = 'edu-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Baca cerita lengkap: ${sc.title}`);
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

        const handleOpen = () => openStoryModal(sc, data);
        card.addEventListener('click', handleOpen);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        });

        storyCardsGrid.appendChild(card);
      });
    }

    // Render Interactive Motif Chips
    if (motifChipsWrap) {
      motifChipsWrap.innerHTML = '';
      data.motifs.forEach((motif, idx) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `motif-chip ${idx === 0 ? 'is-active' : ''}`;
        chip.setAttribute('role', 'tab');
        chip.setAttribute('aria-selected', String(idx === 0));
        chip.textContent = motif.name;

        chip.addEventListener('click', () => {
          motifChipsWrap.querySelectorAll('.motif-chip').forEach((c) => {
            const active = c === chip;
            c.classList.toggle('is-active', active);
            c.setAttribute('aria-selected', String(active));
          });
          renderMotifPhilosophy(motif, true);
        });

        motifChipsWrap.appendChild(chip);
      });
    }

    renderMotifPhilosophy(data.motifs[0], false);

    // Render Exclusive Single-Open Care Guide Accordion
    if (careAccordionWrap) {
      careAccordionWrap.innerHTML = '';
      data.careGuide.forEach((item, idx) => {
        const details = document.createElement('details');
        details.className = 'care-item';
        if (idx === 0) details.open = true;

        details.innerHTML = `
          <summary class="care-item__summary">
            <span>${item.question}</span>
            <i data-lucide="chevron-down"></i>
          </summary>
          <div class="care-item__body">
            <p>${item.answer}</p>
          </div>
        `;

        details.addEventListener('toggle', () => {
          if (details.open) {
            careAccordionWrap.querySelectorAll('.care-item').forEach((other) => {
              if (other !== details) other.open = false;
            });
          }
        });

        careAccordionWrap.appendChild(details);
      });
    }

    refreshIcons(eduSection);

    if (animate && window.gsap) {
      window.gsap.fromTo(
        ['#edu-overview-header', '#edu-story-cards .edu-card'],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power2.out' }
      );
    }
  };

  // Tab Click Listeners
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetKey = btn.getAttribute('data-edu-tab') || 'batik';
      if (targetKey !== activeFabricKey) {
        selectFabricTab(targetKey, true);
      }
    });
  });

  // Listen to cross-module fabric selection (from Catalog Modal & Cuppa Assistant)
  window.addEventListener('lokaku:select-fabric', (e) => {
    const requestedFabric = e.detail?.fabric;
    if (requestedFabric) {
      selectFabricTab(requestedFabric, true);
    }
  });

  document.querySelectorAll('[data-cuppa-edu]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetFabric = el.getAttribute('data-cuppa-edu') || 'songket';
      selectFabricTab(targetFabric, true);
    });
  });

  /* ------------------------------------------------------------------------
     2. QR CODE DEEP-LINK HANDLER (?kain=batik | ?kain=songket | ?source=qr)
     ------------------------------------------------------------------------ */
  const activateQrArrivalExperience = (fabricParam, shouldScroll = true) => {
    const resolvedFabric =
      fabricParam && fabricParam.toLowerCase() === 'songket' ? 'songket' : 'batik';
    const fabricDisplay = resolvedFabric === 'songket' ? 'Kain Songket' : 'Kain Batik';

    selectFabricTab(resolvedFabric, true);

    // Reveal Top Toast Guided by Cuppa
    if (qrToast) {
      qrToast.removeAttribute('hidden');
      if (qrToastTitle) {
        qrToastTitle.textContent = `Kamu Baru Saja Memindai Tag QR ${fabricDisplay} Lokaku!`;
      }
      if (qrToastDesc) {
        qrToastDesc.textContent = `Cuppa sudah menyiapkan cerita asal-usul, makna motif, & tips merawat ${fabricDisplay} khusus untukmu.`;
      }
    }

    // Reveal Rich Arrival Banner Inside #edukasi
    if (qrArrivalBanner) {
      qrArrivalBanner.removeAttribute('hidden');
      if (qrBannerHeading) {
        qrBannerHeading.textContent = `Kamu Baru Saja Memindai Tag QR Lokaku — Edisi ${fabricDisplay}!`;
      }
      if (qrBannerSubtext) {
        qrBannerSubtext.textContent = `Selamat datang di ruang cerita Lokal Milikku! Yuk kenali filosofi luhur di balik produk ${fabricDisplay} yang sedang kamu pegang sebelum menjelajahi katalog lainnya.`;
      }
    }

    refreshIcons(qrToast || document);
    refreshIcons(qrArrivalBanner || document);

    if (shouldScroll) {
      setTimeout(() => {
        smoothScrollTo('#edukasi');
      }, 650);
    }
  };

  qrToastClose?.addEventListener('click', () => {
    qrToast?.setAttribute('hidden', '');
  });

  const handleUrlQueryParameters = () => {
    const params = new URLSearchParams(window.location.search);
    const kainParam = (params.get('kain') || '').toLowerCase();
    const sourceParam = (params.get('source') || '').toLowerCase();

    const isQrScan =
      sourceParam === 'qr' || kainParam === 'batik' || kainParam === 'songket';

    if (isQrScan) {
      activateQrArrivalExperience(kainParam || 'batik', true);
    } else {
      selectFabricTab('batik', false);
    }
  };

  /* ------------------------------------------------------------------------
     3. BUILT-IN LIVE QR TAG GENERATOR MODAL (FOR PMW DEMO & TEAM PRINTING)
     ------------------------------------------------------------------------ */
  const qrCanvasBatik = document.getElementById('qr-canvas-batik');
  const qrCanvasSongket = document.getElementById('qr-canvas-songket');
  const qrUrlBatik = document.getElementById('qr-url-batik');
  const qrUrlSongket = document.getElementById('qr-url-songket');
  const qrTestBatik = document.getElementById('qr-test-batik');
  const qrTestSongket = document.getElementById('qr-test-songket');
  const btnPrintQr = document.getElementById('btn-print-qr');

  const renderSingleQrBox = (containerEl, targetUrl, darkColor) => {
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
      // Lightweight fallback via public QR image API if qrcodejs script was offline
      const fallbackImg = document.createElement('img');
      fallbackImg.width = 136;
      fallbackImg.height = 136;
      fallbackImg.alt = `QR Code ${targetUrl}`;
      fallbackImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=${darkColor.replace(
        '#',
        ''
      )}&data=${encodeURIComponent(targetUrl)}`;
      containerEl.appendChild(fallbackImg);
    }
  };

  const generateLiveQrTags = () => {
    const batikUrl = buildQrTargetUrl('batik');
    const songketUrl = buildQrTargetUrl('songket');

    renderSingleQrBox(qrCanvasBatik, batikUrl, '#862921');
    renderSingleQrBox(qrCanvasSongket, songketUrl, '#633231');

    if (qrUrlBatik) qrUrlBatik.textContent = batikUrl;
    if (qrUrlSongket) qrUrlSongket.textContent = songketUrl;
    if (qrTestBatik) qrTestBatik.setAttribute('href', '?kain=batik&source=qr');
    if (qrTestSongket) qrTestSongket.setAttribute('href', '?kain=songket&source=qr');
  };

  // Instant in-page QR scan simulation when clicking "Simulasikan Scan ... Sekarang" inside modal
  [
    { el: qrTestBatik, fabric: 'batik' },
    { el: qrTestSongket, fabric: 'songket' }
  ].forEach(({ el, fabric }) => {
    el?.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal('qr-modal');
      // Update browser address bar cleanly without reload so judges see the exact deep-link URL!
      if (window.history?.pushState) {
        const nextUrl = `${window.location.pathname}?kain=${fabric}&source=qr`;
        window.history.pushState({ kain: fabric, source: 'qr' }, '', nextUrl);
      }
      activateQrArrivalExperience(fabric, true);
    });
  });

  // Also wire footer test links for instant SPA feel + URL update
  document.querySelectorAll('.footer__bottom-links a[href^="?kain="]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href') || '?kain=batik&source=qr';
      const params = new URLSearchParams(href.replace(/^\?/, ''));
      const fab = params.get('kain') || 'batik';
      if (window.history?.pushState) {
        window.history.pushState({ kain: fab, source: 'qr' }, '', `${window.location.pathname}${href}`);
      }
      activateQrArrivalExperience(fab, true);
    });
  });

  const openQrGeneratorModal = () => {
    generateLiveQrTags();
    openModal('qr-modal');
  };

  ['btn-open-qr-sim', 'story-qr-btn', 'footer-qr-trigger'].forEach((btnId) => {
    document.getElementById(btnId)?.addEventListener('click', openQrGeneratorModal);
  });

  // Listen for Cuppa widget QR trigger too
  document.getElementById('cuppa-primary-action')?.addEventListener('click', (e) => {
    if (e.currentTarget.getAttribute('data-open-qr') === 'true') {
      generateLiveQrTags();
    }
  });

  btnPrintQr?.addEventListener('click', () => {
    window.print();
  });

  // Initialize URL check & default Batik view
  handleUrlQueryParameters();
}
