/**
 * LOKAKU ("Lokal Milikku") — Interactive Bespoke & Souvenir Custom Studio
 * Features:
 * - 4-Step Live Configurator (Product, Wastra Fabric, 5 Lokaku Styles, Packaging) + Custom Note
 * - Real-time Reactive SVG Preview Illustration, Color Swatches & Dynamic Price Range
 * - Auto-formatted Polite Indonesian WhatsApp Order Link + 1-Click Copy Summary
 */

import {
  BRAND_LINKS,
  DESIGN_STYLES,
  CUSTOMIZER_CONFIG,
  formatRupiah,
  createProductIllustrationSVG
} from './data.js';

/**
 * Copy text to clipboard with graceful fallback for older mobile webviews
 */
async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const tempArea = document.createElement('textarea');
  tempArea.value = text;
  tempArea.style.position = 'fixed';
  tempArea.style.left = '-9999px';
  document.body.appendChild(tempArea);
  tempArea.focus();
  tempArea.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } finally {
    document.body.removeChild(tempArea);
  }
  return copied;
}

/**
 * Initialize Lokaku Custom Studio (#custom-studio)
 */
export function initCustomizer(helpers = {}) {
  const { refreshIcons = () => {} } = helpers;

  const form = document.getElementById('customizer-form');
  if (!form) return;

  // Preview DOM Elements
  const previewBanner = document.getElementById('preview-banner');
  const paletteDotsEl = document.getElementById('preview-palette-dots');
  const styleBadgeEl = document.getElementById('preview-style-badge');
  const previewImgEl = document.getElementById('preview-illustration');
  const fabricPillEl = document.getElementById('preview-fabric-pill');
  const packPillEl = document.getElementById('preview-pack-pill');
  const titleEl = document.getElementById('preview-product-title');
  const descEl = document.getElementById('preview-summary-desc');
  const noteBoxEl = document.getElementById('preview-note-box');
  const noteTextEl = document.getElementById('preview-note-text');
  const priceEstimateEl = document.getElementById('custom-price-estimate');
  const styleHintEl = document.getElementById('custom-style-hint');
  const sosAddonLabel = document.getElementById('sos-addon-label');

  const noteInput = document.getElementById('custom-note');
  const btnOrderWa = document.getElementById('btn-order-wa');
  const btnCopySummary = document.getElementById('btn-copy-summary');
  const copySummaryLabel = document.getElementById('copy-summary-label');

  // Lookup Maps from data.js
  const productMap = new Map(CUSTOMIZER_CONFIG.productTypes.map((p) => [p.id, p]));
  const fabricMap = new Map(CUSTOMIZER_CONFIG.fabrics.map((f) => [f.id, f]));
  const styleMap = new Map(DESIGN_STYLES.map((s) => [s.id, s]));
  const packMap = new Map(CUSTOMIZER_CONFIG.packagingOptions.map((pk) => [pk.id, pk]));

  /**
   * Read current form state cleanly
   */
  const getSelectionState = () => {
    const prodVal =
      form.querySelector('input[name="productType"]:checked')?.value || 'scrunchie';
    const fabVal =
      form.querySelector('input[name="fabricType"]:checked')?.value || 'batik-klasik';
    const styleVal =
      form.querySelector('input[name="designStyle"]:checked')?.value || 'minimal-local';
    let packVal =
      form.querySelector('input[name="packagingOption"]:checked')?.value || 'opp-satuan';

    // When 4–5 pcs Bundle is selected, Kraft SOS Bag is automatically included for free
    if (prodVal === 'bundle-4-5' && packVal === 'opp-satuan') {
      const sosRadio = form.querySelector('input[name="packagingOption"][value="sos-kraft-gift"]');
      if (sosRadio) {
        sosRadio.checked = true;
        packVal = 'sos-kraft-gift';
      }
    }

    const product = productMap.get(prodVal) || CUSTOMIZER_CONFIG.productTypes[0];
    const fabric = fabricMap.get(fabVal) || CUSTOMIZER_CONFIG.fabrics[0];
    const style = styleMap.get(styleVal) || DESIGN_STYLES[0];
    const packaging = packMap.get(packVal) || CUSTOMIZER_CONFIG.packagingOptions[0];
    const note = (noteInput?.value || '').trim();

    // Calculate dynamic estimated price range
    const isBundle = product.id === 'bundle-4-5';
    const fabricMultiplier = isBundle ? 2 : 1;
    const packAdd =
      packaging.id === 'sos-kraft-gift' && isBundle ? 0 : packaging.priceAdd;

    const minPrice =
      product.baseMin + fabric.priceAdd * fabricMultiplier + style.priceModifier + packAdd;
    const maxPrice =
      product.baseMax + fabric.priceAdd * fabricMultiplier + style.priceModifier + packAdd;

    const priceRangeText = `${formatRupiah(minPrice)} – ${formatRupiah(maxPrice)}`;

    return {
      product,
      fabric,
      style,
      packaging,
      note,
      isBundle,
      minPrice,
      maxPrice,
      priceRangeText
    };
  };

  /**
   * Format clean, polite Indonesian WhatsApp order & summary message
   */
  const buildOrderMessage = (state) => {
    const lines = [
      `Halo Kak Admin *LOKAKU (Lokal Milikku)*! 👋✨`,
      `Saya ingin memesan / konsultasi produk *Custom Studio* dengan rincian berikut:`,
      ``,
      `🧵 *DETAIL RACIKAN CUSTOM LOKAKU*`,
      `• Jenis Produk: *${state.product.name}* (${state.product.unitLabel})`,
      `• Pilihan Kain: *${state.fabric.name}*`,
      `• Karakter Gaya: *${state.style.name}*`,
      `• Kemasan: *${state.packaging.shortLabel}* (+ Tag QR Edukasi)`,
      `• Estimasi Harga Web: *${state.priceRangeText}*`
    ];

    if (state.note) {
      lines.push(`• Catatan / Request Khusus: _"${state.note}"_`);
    }

    lines.push(
      ``,
      `Mohon info ketersediaan motif kain yang senada ya Kak. Terima kasih! 🙏🌺`
    );

    return lines.join('\n');
  };

  /**
   * Sync selected visual classes on option cards & style chips
   */
  const syncActiveOptionClasses = () => {
    form.querySelectorAll('.option-card, .style-chip').forEach((labelEl) => {
      const input = labelEl.querySelector('input[type="radio"]');
      if (input) {
        labelEl.classList.toggle('is-selected', input.checked);
      }
    });
  };

  /**
   * Render Live Preview Card & Update WhatsApp Deep Link
   */
  const updateLivePreview = (animateCard = false) => {
    const state = getSelectionState();
    syncActiveOptionClasses();

    // Update SOS Bag addon badge for bundle vs satuan
    if (sosAddonLabel) {
      sosAddonLabel.textContent = state.isBundle ? 'Termasuk Gratis!' : '+Rp 7.000';
    }

    // Update Step 3 Style Hint
    if (styleHintEl) {
      styleHintEl.textContent = state.style.recommendedNote;
    }

    // Update Banner Gradient & 3 Palette Dots
    if (previewBanner) {
      previewBanner.style.background = `linear-gradient(95deg, ${state.fabric.swatchColor}, ${state.style.accentColor})`;
    }
    if (paletteDotsEl && Array.isArray(state.style.palette)) {
      paletteDotsEl.innerHTML = state.style.palette
        .map((hex) => `<span style="background:${hex}"></span>`)
        .join('');
    }
    if (styleBadgeEl) {
      styleBadgeEl.textContent = state.style.name;
    }

    // Generate Live Reactive Product Illustration Alternative
    if (previewImgEl) {
      const secondaryAccent = state.style.palette?.[1] || '#947D4D';
      const customSvg = createProductIllustrationSVG({
        kind: state.product.previewKind,
        title: `${state.product.name} • ${state.style.name}`,
        subtitle: `${state.fabric.name} | ${state.packaging.shortLabel}`,
        primary: state.fabric.swatchColor,
        secondary: secondaryAccent,
        bg: '#F6E8D8'
      });
      previewImgEl.src = customSvg;
      previewImgEl.alt = `Pratinjau ${state.product.name} ${state.fabric.name} bergaya ${state.style.name}`;
    }

    // Update Pills, Title & Description
    if (fabricPillEl) {
      fabricPillEl.textContent = state.fabric.name;
      fabricPillEl.style.backgroundColor = state.fabric.swatchColor;
      fabricPillEl.style.color = '#FFF8F2';
    }

    if (packPillEl) {
      packPillEl.textContent = state.packaging.shortLabel;
    }

    if (titleEl) {
      titleEl.textContent = `${state.product.name} — ${state.style.name}`;
    }

    if (descEl) {
      descEl.textContent = `${state.fabric.desc} ${state.style.recommendedNote}`;
    }

    // Live Custom Note Preview
    if (noteBoxEl && noteTextEl) {
      if (state.note.length > 0) {
        noteBoxEl.removeAttribute('hidden');
        noteTextEl.textContent = state.note;
      } else {
        noteBoxEl.setAttribute('hidden', '');
        noteTextEl.textContent = '';
      }
    }

    // Dynamic Price Range
    if (priceEstimateEl) {
      priceEstimateEl.textContent = state.priceRangeText;
    }

    // Update Direct WhatsApp Order URL
    const orderMessage = buildOrderMessage(state);
    if (btnOrderWa) {
      btnOrderWa.setAttribute(
        'href',
        `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`
      );
    }

    // Subtle micro-bounce feedback on selection change
    if (animateCard && window.gsap && previewImgEl) {
      window.gsap.fromTo(
        previewImgEl,
        { scale: 0.97, opacity: 0.78 },
        { scale: 1, opacity: 1, duration: 0.32, ease: 'power2.out' }
      );
    }
  };

  // Listen to radio & note changes
  form.addEventListener('change', (e) => {
    if (e.target.matches('input[type="radio"]')) {
      updateLivePreview(true);
    }
  });

  noteInput?.addEventListener('input', () => {
    updateLivePreview(false);
  });

  // 1-Click Copy Order Summary Button
  let copyResetTimer = null;
  btnCopySummary?.addEventListener('click', async () => {
    const state = getSelectionState();
    const message = buildOrderMessage(state);

    try {
      await copyTextSafe(message);
      if (copySummaryLabel) {
        copySummaryLabel.textContent = 'Ringkasan Pesanan Tersalin! ✓';
      }
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        if (copySummaryLabel) {
          copySummaryLabel.textContent = 'Salin Ringkasan Pesanan';
        }
      }, 2400);
    } catch {
      if (copySummaryLabel) {
        copySummaryLabel.textContent = 'Gagal menyalin otomatis';
      }
    }
  });

  // Pre-select fabric if navigated from edukasi.html (?customFabric=...)
  const queryFabric = new URLSearchParams(window.location.search).get('customFabric');
  if (queryFabric && fabricMap.has(queryFabric)) {
    const targetRadio = form.querySelector(`input[name="fabricType"][value="${queryFabric}"]`);
    if (targetRadio) targetRadio.checked = true;
  }

  // Initial Studio Render
  updateLivePreview(false);
  refreshIcons(document.getElementById('custom-studio'));
}
