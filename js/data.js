/**
 * LOKAKU ("Lokal Milikku") — Centralized Brand, Product & Cultural Data Module
 * Tagline: "Fear Of Missing One – Lokal Trendy"
 * Pure ES6 Module — Zero build tools required.
 */

export const LOKAKU_PALETTE = {
  bgCream: '#EBD8C2',
  taupe: '#B2A092',
  olive: '#675F4F',
  goldSongket: '#947D4D',
  slateBatik: '#5E767E',
  maroonPrimary: '#862921',
  pinkPastel: '#FFD0D0',
  plumAccent: '#5A4A60',
  dustyRose: '#9F7771',
  deepEspresso: '#633231'
};

export const BRAND_INFO = {
  name: 'LOKAKU',
  meaning: 'Lokal Milikku',
  tagline: 'Fear Of Missing One – Lokal Trendy',
  mascotName: 'Cuppa',
  mascotMeaning: 'Culture & Appreciation',
  description:
    'Brand aksesoris fesyen kreatif Indonesia yang memadukan pesona kain Batik & Songket Nusantara ke dalam Scrunchie dan Fabric Keychain kekinian lengkap dengan Tag QR Edukasi Budaya.',
  location: 'Indonesia',
  year: 2026
};

export const BRAND_LINKS = {
  shopee: 'https://shopee.co.id/lokaku.official',
  instagram: 'https://www.instagram.com/lokaku.id',
  instagramHandle: '@lokaku.id',
  tiktok: 'https://www.tiktok.com/@lokaku.id',
  tiktokHandle: '@lokaku.id',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  websiteUrl:
    typeof window !== 'undefined' &&
    window.location &&
    window.location.origin &&
    window.location.origin !== 'null'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://lokaku.vercel.app/',
  assets: {
    logoPrimary: 'assets/images/logo.png',
    logoFallbackPath: 'assets/images/logo-lokaku.png',
    cuppaMain: 'assets/images/cuppa-main.png',
    cuppaEdu: 'assets/images/cuppa-edu.png',
    heroMockup: 'assets/images/hero-mockup.jpg',
    kainBatik: 'assets/images/kain-batik.jpg',
    kainSongket: 'assets/images/kain-songket.jpg',
    glbModel: 'assets/models/lokaku-product.glb'
  }
};

/**
 * Format IDR currency neatly (e.g. Rp 18.000)
 */
export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  return 'Rp ' + numeric.toLocaleString('id-ID');
}

/**
 * Safely encodes an SVG string into a UTF-8 data URI
 */
function svgToDataUri(svgMarkup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgMarkup.trim())}`;
}

/**
 * Generates high-resolution SVG fabric weave/motif textures as graceful alternatives
 * for Education Swatches and the 2.2x Interactive Fabric Loupe.
 */
export function createFabricTextureFallback(fabricType = 'batik', variant = 'classic') {
  if (fabricType === 'songket') {
    const bg = variant === 'plum' ? '#5A4A60' : '#633231';
    const maroon = '#862921';
    const gold = '#D4B475';
    const goldMuted = '#947D4D';
    const cream = '#EBD8C2';

    return svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 320 320">
        <defs>
          <linearGradient id="sgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg}"/>
            <stop offset="50%" stop-color="${maroon}"/>
            <stop offset="100%" stop-color="#3E1E1D"/>
          </linearGradient>
          <pattern id="songketWeave" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="none"/>
            <path d="M0 20 H80 M0 40 H80 M0 60 H80 M20 0 V80 M40 0 V80 M60 0 V80" stroke="${goldMuted}" stroke-width="0.55" stroke-opacity="0.35"/>
            <polygon points="40,6 74,40 40,74 6,40" fill="none" stroke="${gold}" stroke-width="1.8"/>
            <polygon points="40,15 65,40 40,65 15,40" fill="none" stroke="${cream}" stroke-width="1" stroke-dasharray="3 2"/>
            <polygon points="40,26 54,40 40,54 26,40" fill="${gold}" fill-opacity="0.24" stroke="${gold}" stroke-width="1.2"/>
            <circle cx="40" cy="40" r="4.5" fill="${cream}"/>
            <circle cx="40" cy="40" r="2" fill="${maroon}"/>
            <path d="M40 6 L44 12 L40 18 L36 12 Z M40 62 L44 68 L40 74 L36 68 Z M6 40 L12 36 L18 40 L12 44 Z M62 40 L68 36 L74 40 L68 44 Z" fill="${gold}"/>
            <circle cx="0" cy="0" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="80" cy="0" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="0" cy="80" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
            <circle cx="80" cy="80" r="6" fill="none" stroke="${gold}" stroke-width="1.4"/>
          </pattern>
        </defs>
        <rect width="320" height="320" fill="url(#sgBg)"/>
        <rect width="320" height="320" fill="url(#songketWeave)"/>
      </svg>
    `);
  }

  const bgCream = variant === 'slate' ? '#5E767E' : '#F2E2CE';
  const primaryMotif = variant === 'slate' ? '#EBD8C2' : '#862921';
  const secondaryMotif = variant === 'slate' ? '#FFD0D0' : '#633231';
  const accentDot = '#947D4D';

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 320 320">
      <defs>
        <pattern id="batikKawung" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="${bgCream}"/>
          <path d="M0 40 Q20 20 40 40 Q20 60 0 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 40 Q60 20 80 40 Q60 60 40 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 0 Q60 20 40 40 Q20 20 40 0 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M40 40 Q60 60 40 80 Q20 60 40 40 Z" fill="${primaryMotif}" fill-opacity="0.88"/>
          <path d="M10 40 Q20 31 30 40 Q20 49 10 40 Z M50 40 Q60 31 70 40 Q60 49 50 40 Z M40 10 Q49 20 40 30 Q31 20 40 10 Z M40 50 Q49 60 40 70 Q31 60 40 50 Z" fill="${bgCream}" fill-opacity="0.85"/>
          <circle cx="20" cy="40" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="60" cy="40" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="20" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="60" r="2.2" fill="${secondaryMotif}"/>
          <circle cx="40" cy="40" r="5" fill="${accentDot}"/>
          <circle cx="40" cy="40" r="2.2" fill="${bgCream}"/>
          <circle cx="14" cy="14" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="66" cy="14" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="14" cy="66" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
          <circle cx="66" cy="66" r="3" fill="${secondaryMotif}" fill-opacity="0.55"/>
        </pattern>
      </defs>
      <rect width="320" height="320" fill="url(#batikKawung)"/>
    </svg>
  `);
}

/**
 * Generates cute Cuppa (thread spool mascot with Nusantara scarf) SVG fallback
 */
export function createCuppaFallbackSVG(pose = 'main') {
  const isEdu = pose === 'edu';
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <defs>
        <linearGradient id="spoolWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#B68263"/>
          <stop offset="100%" stop-color="#7B4B36"/>
        </linearGradient>
        <linearGradient id="threadBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E7BA86"/>
          <stop offset="50%" stop-color="#FCE5C8"/>
          <stop offset="100%" stop-color="#DCA870"/>
        </linearGradient>
      </defs>
      <g transform="translate(120,118) rotate(${isEdu ? '-4' : '-8'})">
        <ellipse cx="-16" cy="66" rx="11" ry="16" fill="#FFF3E6" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="18" cy="64" rx="11" ry="15" fill="#FFF3E6" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="0" cy="50" rx="52" ry="14" fill="url(#spoolWood)" stroke="#4A2522" stroke-width="3.5"/>
        <rect x="-42" y="-44" width="84" height="92" rx="14" fill="url(#threadBody)" stroke="#4A2522" stroke-width="3.5"/>
        <path d="M-40 -26 Q0 -18 40 -30 M-40 28 Q0 36 40 24" stroke="#C9925B" stroke-width="2.2" fill="none"/>
        <path d="${isEdu ? 'M-22 -4 Q-15 3 -8 -4' : 'M-22 -6 Q-15 -15 -8 -6'}" stroke="#3E1E1D" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="${isEdu ? 'M8 -4 Q15 3 22 -4' : 'M8 -6 Q15 -15 22 -6'}" stroke="#3E1E1D" stroke-width="4" stroke-linecap="round" fill="none"/>
        <ellipse cx="-24" cy="4" rx="7" ry="4.5" fill="#FF9E9E" fill-opacity="0.7"/>
        <ellipse cx="24" cy="4" rx="7" ry="4.5" fill="#FF9E9E" fill-opacity="0.7"/>
        <path d="${isEdu ? 'M-5 3 Q0 7 5 3' : 'M-7 1 Q0 13 7 1 Z'}" fill="${isEdu ? 'none' : '#C84B4B'}" stroke="#3E1E1D" stroke-width="3" stroke-linecap="round"/>
        <path d="M-46 14 Q0 28 46 14 L58 48 Q34 56 24 34 Q0 38 -24 34 Q-36 56 -58 46 Z" fill="#6E466E" stroke="#3E1E1D" stroke-width="3.5"/>
        <circle cx="0" cy="24" r="11" fill="#855585" stroke="#3E1E1D" stroke-width="3"/>
        <ellipse cx="0" cy="-46" rx="54" ry="15" fill="url(#spoolWood)" stroke="#4A2522" stroke-width="3.5"/>
        <ellipse cx="0" cy="-46" rx="18" ry="5" fill="#633231"/>
      </g>
    </svg>
  `);
}

/**
 * Generates clean editorial Lokaku Logo SVG fallback if logo PNG is missing
 */
export function createLogoFallbackSVG() {
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="92" viewBox="0 0 320 92">
      <rect width="320" height="92" rx="16" fill="none"/>
      <text x="18" y="56" font-family="Georgia, serif" font-weight="800" font-size="46" fill="#862921">L</text>
      <text x="50" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#9F7771">o</text>
      <text x="78" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#5A4A60">k</text>
      <text x="108" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#9F7771">a</text>
      <text x="136" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#5E767E">k</text>
      <text x="166" y="56" font-family="Georgia, serif" font-weight="800" font-size="42" fill="#862921">u</text>
      <text x="20" y="76" font-family="Georgia, serif" font-style="italic" font-size="12.5" fill="#633231">Fear Of Missing One – Lokal Trendy</text>
    </svg>
  `);
}

/**
 * Generates bespoke studio product illustration SVG alternatives for Catalog & Customizer Studio
 */
export function createProductIllustrationSVG(options = {}) {
  const {
    kind = 'scrunchie',
    title = 'LOKAKU HANDMADE',
    subtitle = 'Batik & Songket Nusantara',
    primary = '#862921',
    secondary = '#947D4D',
    bg = '#F6E8D8'
  } = options;

  let artwork = '';

  if (kind === 'scrunchie') {
    artwork = `
      <g transform="translate(260, 186)">
        <rect x="-82" y="-116" width="164" height="222" rx="28" fill="#FFF9F2" stroke="#D7C3B0" stroke-width="2"/>
        <text x="0" y="-84" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#862921">LOKAKU</text>
        <circle cx="0" cy="14" r="84" fill="${primary}" opacity="0.14"/>
        <path d="M0,-72 C24,-80 46,-62 64,-50 C84,-36 90,-12 82,12 C92,36 74,60 54,74 C34,90 8,86 -16,84 C-40,90 -64,76 -76,52 C-90,32 -84,4 -78,-18 C-84,-44 -62,-64 -40,-70 C-20,-80 -10,-68 0,-72 Z"
              fill="${primary}" stroke="#633231" stroke-width="3"/>
        <path d="M0,-54 C18,-60 40,-44 50,-32 C64,-16 62,8 54,24 C60,44 44,58 24,64 C6,72 -16,66 -34,58 C-52,50 -60,28 -54,10 C-62,-12 -48,-34 -32,-44 C-16,-56 -8,-50 0,-54 Z"
              fill="#F8EBD9" fill-opacity="0.88" stroke="${secondary}" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="0" cy="12" r="32" fill="#FFF9F2" stroke="#633231" stroke-width="2.5"/>
        <text x="0" y="15" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#633231">SCRUNCHIE</text>
      </g>
    `;
  } else if (kind === 'flower') {
    artwork = `
      <g transform="translate(260, 188)">
        <rect x="-84" y="-118" width="168" height="226" rx="28" fill="#FFF9F2" stroke="#D7C3B0" stroke-width="2"/>
        <ellipse cx="0" cy="-88" rx="13" ry="18" fill="none" stroke="#C59B57" stroke-width="4.5"/>
        <circle cx="0" cy="-64" r="9" fill="none" stroke="#947D4D" stroke-width="3.8"/>
        <g transform="translate(0, 8)">
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(60)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(120)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(180)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(240)"/>
          <ellipse cx="0" cy="-38" rx="22" ry="35" fill="${primary}" stroke="#4A1E1B" stroke-width="2.2" transform="rotate(300)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(30)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(90)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(150)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(210)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(270)"/>
          <circle cx="0" cy="-32" r="3" fill="#FFD0D0" transform="rotate(330)"/>
          <circle cx="0" cy="0" r="15" fill="#FFFDF9" stroke="#D8C7B8" stroke-width="2"/>
          <circle cx="-4" cy="-4" r="4" fill="#FFFFFF"/>
        </g>
        <text x="0" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#633231">FLOWER KEYCHAIN</text>
      </g>
    `;
  } else if (kind === 'tag') {
    artwork = `
      <g transform="translate(260, 188)">
        <ellipse cx="0" cy="-102" rx="13" ry="18" fill="none" stroke="#C59B57" stroke-width="4.5"/>
        <circle cx="0" cy="-74" r="13" fill="none" stroke="#947D4D" stroke-width="4.2"/>
        <rect x="-44" y="-64" width="88" height="168" rx="24" fill="${primary}" stroke="#633231" stroke-width="3"/>
        <rect x="-34" y="-52" width="68" height="142" rx="18" fill="none" stroke="#EBD8C2" stroke-width="1.6" stroke-dasharray="5 4"/>
        <polygon points="0,-28 22,-6 0,16 -22,-6" fill="${secondary}" fill-opacity="0.55" stroke="#EBD8C2" stroke-width="1.8"/>
        <polygon points="0,20 22,42 0,64 -22,42" fill="${secondary}" fill-opacity="0.55" stroke="#EBD8C2" stroke-width="1.8"/>
        <rect x="-28" y="72" width="56" height="17" rx="6" fill="#FFF8EE"/>
        <text x="0" y="84" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9.5" fill="#633231">LOKAKU</text>
      </g>
    `;
  } else if (kind === 'patchwork') {
    artwork = `
      <g transform="translate(260, 188)">
        <circle cx="0" cy="-86" r="14" fill="none" stroke="#947D4D" stroke-width="4.5"/>
        <rect x="-54" y="-60" width="74" height="148" rx="18" transform="rotate(-10)" fill="${secondary}" stroke="#633231" stroke-width="2.5"/>
        <rect x="-18" y="-60" width="76" height="152" rx="18" transform="rotate(8)" fill="${primary}" stroke="#633231" stroke-width="2.5"/>
        <path d="M-2,-34 L24,-8 L-2,18 L-28,-8 Z" fill="#FFD0D0" fill-opacity="0.88"/>
        <circle cx="-2" cy="-8" r="6" fill="#862921"/>
        <circle cx="10" cy="46" r="17" fill="#FFF8EE" stroke="#947D4D" stroke-width="2"/>
        <text x="10" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="7.5" fill="#633231">QR TAG</text>
      </g>
    `;
  } else {
    // SOS Bag Kraft Gift Bundle
    artwork = `
      <g transform="translate(260, 194)">
        <path d="M-86,-76 L86,-76 L94,96 Q94,108 82,108 L-82,108 Q-94,108 -94,96 Z" fill="#C69F79" stroke="#633231" stroke-width="3"/>
        <rect x="-88" y="-86" width="176" height="34" rx="6" fill="#B58C67" stroke="#633231" stroke-width="2.5"/>
        <path d="M0,-68 C-34,-98 -74,-86 -64,-56 C-56,-38 -22,-50 0,-62 Z" fill="#9F7771" stroke="#633231" stroke-width="2.2"/>
        <path d="M0,-68 C34,-98 74,-86 64,-56 C56,-38 22,-50 0,-62 Z" fill="#9F7771" stroke="#633231" stroke-width="2.2"/>
        <path d="M-8,-60 L-46,-14 L-22,-10 L-2,-52 Z" fill="#9F7771" stroke="#633231" stroke-width="2"/>
        <path d="M8,-60 L46,-14 L22,-10 L2,-52 Z" fill="#9F7771" stroke="#633231" stroke-width="2"/>
        <rect x="-10" y="-74" width="20" height="16" rx="5" fill="#B58982" stroke="#633231" stroke-width="2"/>
        <circle cx="0" cy="-14" r="26" fill="#F8EBD9" stroke="#947D4D" stroke-width="2"/>
        <rect x="-8" y="-14" width="16" height="16" rx="2" fill="${primary}"/>
        <text x="0" y="52" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="28" fill="#862921">Lokaku</text>
        <text x="0" y="72" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#633231">GIFT PACK 4–5 PCS + QR TAG</text>
      </g>
    `;
  }

  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="390" viewBox="0 0 520 390">
      <defs>
        <radialGradient id="studioGlow" cx="50%" cy="44%" r="62%">
          <stop offset="0%" stop-color="#FFFDF9"/>
          <stop offset="100%" stop-color="${bg}"/>
        </radialGradient>
      </defs>
      <rect width="520" height="390" fill="url(#studioGlow)"/>
      <circle cx="80" cy="68" r="52" fill="#FFD0D0" fill-opacity="0.34"/>
      <circle cx="442" cy="322" r="64" fill="${secondary}" fill-opacity="0.16"/>
      ${artwork}
      <rect x="26" y="336" width="468" height="38" rx="19" fill="#FFF9F2" fill-opacity="0.9" stroke="#D7C3B0"/>
      <text x="260" y="353" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#633231">${title}</text>
      <text x="260" y="367" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#675F4F">${subtitle}</text>
    </svg>
  `);
}

/**
 * Attaches graceful fallback behavior to an <img> element so missing local images
 * never leave broken icons in the browser.
 */
export function applyImageFallback(imgEl, fallbackDataUri, optionalAltLocalSrc = null) {
  if (!imgEl || !fallbackDataUri) return;
  imgEl.onerror = () => {
    if (optionalAltLocalSrc && !imgEl.dataset.triedAltLocal) {
      imgEl.dataset.triedAltLocal = '1';
      imgEl.src = optionalAltLocalSrc;
      return;
    }
    imgEl.onerror = null;
    imgEl.src = fallbackDataUri;
    imgEl.classList.add('is-fallback-visual');
  };
}

export const FALLBACK_TEXTURES = {
  batikClassic: createFabricTextureFallback('batik', 'classic'),
  batikSlate: createFabricTextureFallback('batik', 'slate'),
  songketGold: createFabricTextureFallback('songket', 'gold'),
  songketPlum: createFabricTextureFallback('songket', 'plum'),
  cuppaMain: createCuppaFallbackSVG('main'),
  cuppaEdu: createCuppaFallbackSVG('edu')
};

/**
 * 5 Signature Design Styles of LOKAKU
 */
export const DESIGN_STYLES = [
  {
    id: 'minimal-local',
    name: 'Minimal Local',
    tagline: 'Clean, effortless, sentuhan etnik subtil',
    accentColor: '#675F4F',
    palette: ['#EBD8C2', '#B2A092', '#675F4F'],
    recommendedNote:
      'Potongan clean dengan motif simetris bernuansa krem, taupe, dan olive untuk daily wear.',
    priceModifier: 0
  },
  {
    id: 'cute-playful',
    name: 'Cute & Playful',
    tagline: 'Manis, gemas, penuh ekspresi Gen-Z',
    accentColor: '#9F7771',
    palette: ['#FFD0D0', '#9F7771', '#862921'],
    recommendedNote:
      'Perpaduan kelopak bunga kain, aksen mutiara, dan palet pink pastel–maroon khas maskot Cuppa.',
    priceModifier: 2000
  },
  {
    id: 'premium-local',
    name: 'Premium Local',
    tagline: 'Kilau benang emas Songket yang anggun',
    accentColor: '#947D4D',
    palette: ['#947D4D', '#862921', '#EBD8C2'],
    recommendedNote:
      'Menonjolkan tenun Songket berkilau hangat dengan pengait warna gold untuk acara spesial & kado.',
    priceModifier: 4000
  },
  {
    id: 'streetwear-culture',
    name: 'Streetwear Culture',
    tagline: 'Bold patchwork dengan karakter urban',
    accentColor: '#5E767E',
    palette: ['#5E767E', '#5A4A60', '#EBD8C2'],
    recommendedNote:
      'Eksplorasi tabrak tekstur Batik & aksen slate-plum yang standout di backpack atau belt loop.',
    priceModifier: 3000
  },
  {
    id: 'modern-heritage',
    name: 'Modern Heritage',
    tagline: 'Harmoni klasik Nusantara yang timeless',
    accentColor: '#633231',
    palette: ['#862921', '#633231', '#947D4D'],
    recommendedNote:
      'Kurasi warna maroon tua dan espresso klasik yang merayakan filosofi asli motif Batik & Songket.',
    priceModifier: 3000
  }
];

/**
 * Centralized Product Catalog (6 Signature Items)
 */
export const PRODUCTS = [
  {
    id: 'scrunchie-batik-kawung',
    name: 'Scrunchie Batik Sekar Kawung',
    category: 'Scrunchie',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    style: 'Cute & Playful',
    price: 18000,
    priceFormatted: 'Rp 18.000',
    badge: 'Best Seller',
    bentoSpan: 'span-7',
    image: 'assets/images/prod-scrunchie.jpg',
    secondaryLocalImage: null,
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Batik Sekar Kawung',
      subtitle: 'Katun Primisima Lembut • Backing Card Cuppa + QR Tag',
      primary: '#862921',
      secondary: '#947D4D'
    }),
    fabricTexture: 'assets/images/kain-batik.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Ikat rambut handmade berbahan katun Batik halus dengan karet elastis lembut anti-pusing, dikemas manis bersama backing card Cuppa & Tag QR cerita motif.',
    specs: {
      material: 'Katun Primisima Batik Halus & Karet Elastis Premium',
      hardware: 'Jahitan lipit dalam rapi tanpa sambungan tajam',
      dimensions: 'Diameter luar ±11,5 cm (nyaman 2–3x ikat rambut)',
      packaging: 'Satuan: Plastik OPP Bening + Backing Card Cuppa + Tag QR Budaya'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik'
  },
  {
    id: 'keychain-flower-maroon',
    name: 'Keychain Bunga Mutiara Maroon',
    category: 'Keychain',
    fabric: 'Batik',
    fabricTags: ['Batik'],
    style: 'Cute & Playful',
    price: 21000,
    priceFormatted: 'Rp 21.000',
    badge: 'Favorit Gen-Z',
    bentoSpan: 'span-5',
    image: 'assets/images/prod-keychain-flower.jpg',
    secondaryLocalImage: null,
    fallbackImage: createProductIllustrationSVG({
      kind: 'flower',
      title: 'Keychain Bunga Mutiara Maroon',
      subtitle: 'Kelopak Kain Batik 6 Lapis • Gold Lobster Clasp',
      primary: '#862921',
      secondary: '#9F7771'
    }),
    fabricTexture: 'assets/images/kain-batik.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.batikClassic,
    shortDesc:
      'Gantungan kunci kelopak bunga 6 lapis dari kain Batik maroon dengan aksen mutiara di tengah serta kait lobster warna emas yang estetik untuk tas maupun kunci.',
    specs: {
      material: 'Kain Batik Pilihan + Mutiara Sintetis Berkualitas',
      hardware: 'Gold-Plated Lobster Clasp + Ring Putar 360° Anti-Karat',
      dimensions: 'Diameter bunga ±6,5 cm • Tinggi total ±11 cm',
      packaging: 'Satuan: Plastik OPP Bening + Backing Card Cuppa + Tag QR Budaya'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik'
  },
  {
    id: 'scrunchie-songket-emas',
    name: 'Scrunchie Songket Mahkota Emas',
    category: 'Scrunchie',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    style: 'Premium Local',
    price: 22000,
    priceFormatted: 'Rp 22.000',
    badge: 'Edisi Elegan',
    bentoSpan: 'span-4',
    image: 'assets/images/prod-scrunchie.jpg',
    secondaryLocalImage: null,
    fallbackImage: createProductIllustrationSVG({
      kind: 'scrunchie',
      title: 'Scrunchie Songket Mahkota Emas',
      subtitle: 'Tenun Motif Songket • Furing Halus Ramah Rambut',
      primary: '#947D4D',
      secondary: '#862921'
    }),
    fabricTexture: 'assets/images/kain-songket.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Scrunchie bervolume anggun dengan kilau tenun motif Songket bernuansa emas-maroon dan lapisan furing lembut agar nyaman dipakai seharian.',
    specs: {
      material: 'Tenun Motif Songket Berpadu Furing Lembut Ramah Rambut',
      hardware: 'Karet elastis pipih berdaya regang awet',
      dimensions: 'Diameter luar ±12 cm (volume medium-full)',
      packaging: 'Satuan: Plastik OPP Bening + Backing Card Cuppa + Tag QR Budaya'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket'
  },
  {
    id: 'keychain-everyday-tag',
    name: 'Keychain Everyday Wastra Tag',
    category: 'Keychain',
    fabric: 'Songket',
    fabricTags: ['Songket'],
    style: 'Minimal Local',
    price: 19000,
    priceFormatted: 'Rp 19.000',
    badge: 'Unisex Pick',
    bentoSpan: 'span-4',
    image: 'assets/images/prod-keychain-tag.jpg',
    secondaryLocalImage: null,
    fallbackImage: createProductIllustrationSVG({
      kind: 'tag',
      title: 'Keychain Everyday Wastra Tag',
      subtitle: 'Strap Tenun Songket Kokoh • Unisex Bag & Key Charm',
      primary: '#633231',
      secondary: '#947D4D'
    }),
    fabricTexture: 'assets/images/kain-songket.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.songketPlum,
    shortDesc:
      'Strap tag kain Songket bergaya minimalis modern yang ringan, kokoh, dan mudah dipadukan pada totebag, ransel kampus, tumbler strap, atau kunci kendaraan.',
    specs: {
      material: 'Tenun Songket Berpelapis Interfacing Kokoh + Label Woven Lokaku',
      hardware: 'Ring Pipih + Lobster Clasp Gold Anti-Karat',
      dimensions: 'Lebar strap ±3,2 cm • Panjang ±12,5 cm',
      packaging: 'Satuan: Plastik OPP Bening + Backing Card Cuppa + Tag QR Budaya'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket'
  },
  {
    id: 'keychain-layered-patchwork',
    name: 'Keychain Patchwork Dwi-Wastra',
    category: 'Keychain',
    fabric: 'Batik',
    fabricTags: ['Batik', 'Songket'],
    style: 'Streetwear Culture',
    price: 23000,
    priceFormatted: 'Rp 23.000',
    badge: 'Zero-Waste Craft',
    bentoSpan: 'span-4',
    image: 'assets/images/prod-keychain-tag.jpg',
    secondaryLocalImage: null,
    fallbackImage: createProductIllustrationSVG({
      kind: 'patchwork',
      title: 'Keychain Patchwork Dwi-Wastra',
      subtitle: 'Kombinasi Kurasi Batik × Songket • Edisi Unik',
      primary: '#5A4A60',
      secondary: '#5E767E'
    }),
    fabricTexture: 'assets/images/kain-batik.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.batikSlate,
    shortDesc:
      'Charm berlapis hasil kurasi kreatif potongan kain Batik & Songket pilihan dalam nuansa slate-plum yang unik—tiap keping memiliki letak motif berbeda.',
    specs: {
      material: 'Kombinasi Potongan Kurasi Batik & Songket (Upcycled Artisan Cut)',
      hardware: 'Swivel Clasp Gold + Charm Mini Tag',
      dimensions: 'Dimensi ±5 cm × 11,5 cm',
      packaging: 'Satuan: Plastik OPP Bening + Backing Card Cuppa + Tag QR Budaya'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'batik'
  },
  {
    id: 'bundle-sosbag-kraft',
    name: 'Lokaku Heritage Gift Pack (4–5 Pcs + SOS Bag Kraft)',
    category: 'Bundle SOS Bag',
    fabric: 'Songket',
    fabricTags: ['Batik', 'Songket'],
    style: 'Modern Heritage',
    price: 79000,
    priceFormatted: 'Rp 79.000',
    badge: 'Hemat & Siap Kado',
    bentoSpan: 'span-12',
    image: 'assets/images/pack-sosbag.jpg',
    secondaryLocalImage: 'assets/images/hero-mockup.jpg',
    fallbackImage: createProductIllustrationSVG({
      kind: 'sosbag',
      title: 'Lokaku Heritage Gift Pack (4–5 Pcs)',
      subtitle: 'Kraft SOS Bag + Pita Satin Dusty Rose + Hangtag QR',
      primary: '#862921',
      secondary: '#9F7771'
    }),
    fabricTexture: 'assets/images/kain-songket.jpg',
    fabricTextureFallback: FALLBACK_TEXTURES.songketGold,
    shortDesc:
      'Paket spesial berisi 4–5 pcs kombinasi Scrunchie & Fabric Keychain Batik/Songket pilihanmu, dikemas eksklusif dalam Kraft SOS Bag berpita satin Dusty Rose & Kartu Cerita QR Nusantara.',
    specs: {
      material: 'Bebas pilih 4–5 pcs (Scrunchie / Keychain Bunga / Keychain Tag)',
      hardware: 'Termasuk Kartu Cerita Wastra Cetak + Hangtag Bulat Thank You QR',
      dimensions: 'Kemasan Kraft SOS Bag ±15 × 9 × 21 cm berpita satin',
      packaging: 'Paket 4–5 pcs: Kraft SOS Bag + Pita Dusty Rose + Tali Rami + Kartu QR'
    },
    shopeeUrl: 'https://shopee.co.id/lokaku.official',
    eduId: 'songket'
  }
];

/**
 * Customizer Studio Configuration (#custom-studio)
 */
export const CUSTOMIZER_CONFIG = {
  productTypes: [
    {
      id: 'scrunchie',
      name: 'Scrunchie Wastra',
      unitLabel: '1 pcs Ecer / Custom Banyak',
      baseMin: 18000,
      baseMax: 22000,
      previewKind: 'scrunchie'
    },
    {
      id: 'keychain-flower',
      name: 'Keychain Bunga Mutiara',
      unitLabel: '1 pcs Charm Bunga 6 Kelopak',
      baseMin: 20000,
      baseMax: 24000,
      previewKind: 'flower'
    },
    {
      id: 'keychain-tag',
      name: 'Keychain Everyday Tag',
      unitLabel: '1 pcs Strap Tenun Unisex',
      baseMin: 19000,
      baseMax: 23000,
      previewKind: 'tag'
    },
    {
      id: 'bundle-4-5',
      name: 'Paket Bundling 4–5 pcs',
      unitLabel: 'Bebas Mix Scrunchie & Keychain',
      baseMin: 79000,
      baseMax: 95000,
      previewKind: 'sosbag'
    }
  ],
  fabrics: [
    {
      id: 'batik-klasik',
      name: 'Batik Klasik',
      swatchColor: '#862921',
      desc: 'Nuansa sogan, maroon, & krem hangat bermotif filosofis klasik.',
      priceAdd: 0
    },
    {
      id: 'batik-modern',
      name: 'Batik Modern',
      swatchColor: '#5E767E',
      desc: 'Sentuhan warna slate biru-abu & dusty rose yang segar kontemporer.',
      priceAdd: 1500
    },
    {
      id: 'songket-palembang',
      name: 'Songket Palembang Elegan',
      swatchColor: '#947D4D',
      desc: 'Tenun bertekstur benang emas berkilau mewah khas Sumatera Selatan.',
      priceAdd: 3500
    },
    {
      id: 'mix-batik-songket',
      name: 'Mix Batik + Songket',
      swatchColor: '#5A4A60',
      desc: 'Perpaduan patchwork unik dua wastra Nusantara dalam satu karya.',
      priceAdd: 3000
    }
  ],
  packagingOptions: [
    {
      id: 'opp-satuan',
      name: 'Satuan — Plastik OPP + Backing Card + Tag QR',
      shortLabel: 'OPP Sleeve + Backing Card QR',
      priceAdd: 0
    },
    {
      id: 'sos-kraft-gift',
      name: 'Paket Hadiah — SOS Bag Kraft + Pita + Hangtag QR',
      shortLabel: 'Kraft SOS Bag + Pita Dusty Rose + QR',
      priceAdd: 7000
    }
  ]
};

/**
 * Rich Cultural Encyclopedia Data for Batik & Songket (#edukasi & QR Deep-Links)
 */
export const CULTURAL_DATA = {
  batik: {
    id: 'batik',
    name: 'Kain Batik Nusantara',
    shortName: 'Kain Batik',
    badgeLabel: 'Warisan Budaya Takbenda UNESCO (2 Oktober 2009)',
    heroSubtitle:
      'Seni melukis titik dan garis malam (lilin) di atas helai kain yang merangkum doa, kesabaran, dan pandangan hidup masyarakat Nusantara.',
    cuppaQuote:
      'Tahukah kamu? Kata "Batik" berakar dari kata Jawa "Amba" (menulis/lebar) dan "Titik"! Saat memakai Scrunchie atau Keychain Batik Lokaku, kamu sedang membawa karya seni titik penuh makna!',
    textureImage: 'assets/images/kain-batik.jpg',
    textureFallback: FALLBACK_TEXTURES.batikClassic,
    storyCards: [
      {
        id: 'batik-origin',
        icon: 'map-pin',
        label: 'Asal Daerah',
        title: 'Jejak Keraton hingga Pesisir',
        summary:
          'Berkembang dari Yogyakarta & Surakarta bernuansa soga teduh hingga Pekalongan, Cirebon, dan Lasem yang kaya warna.',
        detail:
          'Batik pedalaman (Yogyakarta dan Surakarta) sarat dengan filosofi kontemplatif dalam palet cokelat soga, krem, dan nila. Sementara Batik pesisir utara Jawa seperti Cirebon, Pekalongan, hingga Madura dan Jambi tumbuh dinamis menyerap akulturasi maritim Nusantara dengan warna merah maroon dan ragam flora yang hidup.'
      },
      {
        id: 'batik-philosophy',
        icon: 'sparkles',
        label: 'Filosofi Motif',
        title: 'Doa Baik yang Dikenakan',
        summary:
          'Setiap lengkung, garis miring, dan titik cecek bukan sekadar dekorasi, melainkan pesan moral dan harapan mulia.',
        detail:
          'Dalam tradisi Nusantara, sehelai kain Batik dipilih berdasarkan doa yang ingin disampaikan—mulai dari keteguhan hati menghadapi tantangan (Parang), kemurnian niat dan manfaat bagi sesama (Kawung), hingga keteduhan jiwa (Mega Mendung).'
      },
      {
        id: 'batik-process',
        icon: 'flame',
        label: 'Proses Pembuatan',
        title: 'Teknik Rintang Warna Malam',
        summary:
          'Menggunakan lilin malam hangat lewat canting tulis maupun cap tembaga untuk menjaga kemurnian pola warna.',
        detail:
          'Ciri khas sejati Batik terletak pada teknik perintangan warna menggunakan malam (lilin lebah & damar). Bagian kain yang ditutup malam akan mempertahankan warna aslinya saat dicelup, lalu malam dilepaskan lewat proses pelorodan hingga menghasilkan motif tajam di kedua sisi kain.'
      },
      {
        id: 'batik-unesco',
        icon: 'award',
        label: 'Fakta Budaya / UNESCO',
        title: 'Pengakuan Dunia Sejak 2009',
        summary:
          'Ditetapkan UNESCO pada 2 Oktober 2009 sebagai Warisan Budaya Takbenda Kemanusiaan asal Indonesia.',
        detail:
          'UNESCO mengukuhkan Batik Indonesia karena keterkaitannya yang erat dengan siklus kehidupan masyarakat serta kekayaan simbolismenya. Lewat Lokaku, generasi muda dapat merayakan Batik setiap hari tanpa harus menunggu acara resmi.'
      }
    ],
    motifs: [
      {
        id: 'kawung',
        name: 'Motif Kawung',
        origin: 'Yogyakarta & Jawa Tengah',
        keywords: ['Kemurnian Hati', 'Keseimbangan', 'Bermanfaat'],
        meaning:
          'Terinspirasi dari buah kolang-kaling (pohon aren) yang tersusun empat penjuru simetris. Melambangkan pengendalian diri, hati yang bersih, dan harapan agar pemakainya bermanfaat dari ujung ke ujung layaknya pohon aren.',
        lokakuNote:
          'Menjadi inspirasi utama Scrunchie Batik Sekar Kawung & Keychain Bunga Maroon Lokaku.'
      },
      {
        id: 'parang',
        name: 'Motif Parang',
        origin: 'Mataram (Solo & Yogyakarta)',
        keywords: ['Pantang Menyerah', 'Konsistensi', 'Ketangguhan'],
        meaning:
          'Jalinan garis diagonal berkesinambungan bagaikan ombak samudra yang tak pernah lelah menerjang karang. Mengingatkan generasi muda untuk terus bertumbuh, belajar, dan pantang menyerah.',
        lokakuNote:
          'Sangat populer untuk lini Keychain Everyday Tag bergaya Minimal Local & Streetwear.'
      },
      {
        id: 'mega-mendung',
        name: 'Mega Mendung',
        origin: 'Cirebon, Jawa Barat',
        keywords: ['Ketenangan', 'Kesabaran', 'Jiwa Teduh'],
        meaning:
          'Tujuh gradasi lengkung awan pembawa hujan kesejukan. Mengajarkan kebijaksanaan untuk tetap tenang, sabar, dan menyejukkan suasana di tengah kesibukan kuliah maupun kerja.',
        lokakuNote:
          'Dipadukan dengan palet Slate Batik (#5E767E) pada seri Batik Modern Lokaku.'
      },
      {
        id: 'sekar-jagad',
        name: 'Sekar Jagad',
        origin: 'Jawa Klasik',
        keywords: ['Keberagaman', 'Keindahan', 'Harmoni'],
        meaning:
          'Berasal dari kata "Sekar" (bunga) dan "Jagad" (dunia)—merayakan betapa indahnya perpaduan berbagai motif dan karakter yang bersatu secara harmonis.',
        lokakuNote:
          'Mewakili filosofi utama koleksi Patchwork ramah lingkungan dari Lokaku.'
      }
    ],
    careGuide: [
      {
        question: 'Bagaimana cara mencuci Scrunchie & Keychain Batik agar tidak luntur?',
        answer:
          'Cuci lembut menggunakan tangan (handwash) dengan air suhu ruang dan sedikit sabun cair lembut, sampo bayi, atau lerak. Hindari merendam lebih dari 5 menit dan jangan digosok dengan sikat kasar.'
      },
      {
        question: 'Bolehkah memakai deterjen pemutih atau mesin pengering?',
        answer:
          'Tidak disarankan. Bahan pemutih dapat merusak serat warna Batik, sedangkan putaran mesin pengering berisiko mengurangi kelenturan karet scrunchie maupun bentuk kelopak bunga keychain.'
      },
      {
        question: 'Bagaimana cara menjemur produk kain Batik yang benar?',
        answer:
          'Cukup tekan perlahan dengan handuk kering untuk menyerap kelebihan air tanpa dipelintir, lalu angin-anginkan di tempat teduh yang tidak terkena sinar matahari terik secara langsung.'
      },
      {
        question: 'Bagaimana merawat pengait emas (Lobster Clasp) & mutiara pada Keychain?',
        answer:
          'Seka bagian logam pengait dengan tisu atau kain kering lembut setelah terkena air hujan atau keringat, lalu simpan di tempat kering agar kilau emasnya tetap awet.'
      }
    ]
  },

  songket: {
    id: 'songket',
    name: 'Kain Songket Nusantara',
    shortName: 'Kain Songket',
    badgeLabel: 'Warisan Budaya Takbenda & Ratu Segala Kain',
    heroSubtitle:
      'Mahakarya tenun tangan Nusantara yang menyungkit helai benang lungsin untuk menyelipkan kilau benang emas dan perak penuh wibawa.',
    cuppaQuote:
      'Tahukah kamu? Kata "Songket" berasal dari kata "Sungkit" atau "Jungkit"—karena penenun mengangkat helai benang satu per satu sebelum menyelipkan benang emas! Mewah banget kan?',
    textureImage: 'assets/images/kain-songket.jpg',
    textureFallback: FALLBACK_TEXTURES.songketGold,
    storyCards: [
      {
        id: 'songket-origin',
        icon: 'compass',
        label: 'Asal Daerah',
        title: 'Kemilau Sriwijaya hingga Minangkabau',
        summary:
          'Tumbuh megah sejak era Kedatuan Sriwijaya di Palembang, Pandai Sikek & Silungkang (Sumbar), hingga Bali dan Lombok.',
        detail:
          'Songket lekat dengan sejarah jalur perdagangan maritim Nusantara sejak zaman Sriwijaya di Sumatera Selatan dan berkembang pesat di Sumatera Barat, Riau, Kalimantan, hingga Bali. Perpaduan warna merah maroon dan benang emas melambangkan keberanian, kemuliaan, dan sambutan hangat.'
      },
      {
        id: 'songket-philosophy',
        icon: 'crown',
        label: 'Filosofi Motif',
        title: 'Kearifan Alam dalam Jalinan Emas',
        summary:
          'Ragam hias flora, pucuk bambu, dan bintang berantai mengajarkan kerendahan hati, pertumbuhan, serta persaudaraan.',
        detail:
          'Pepatah penenun mengajarkan "alam takambang jadi guru"—alam terbentang menjadi guru. Motif tunas bambu, bunga tanjung, dan bintang geometris mengingatkan manusia agar tumbuh memberi manfaat dan menjaga ikatan persaudaraan.'
      },
      {
        id: 'songket-process',
        icon: 'layers',
        label: 'Proses Pembuatan',
        title: 'Seni Menyungkit Helai Benang',
        summary:
          'Menghitung dan menjungkit benang dasar secara presisi untuk menyelipkan benang pakan metalik bertekstur timbul.',
        detail:
          'Berbeda dari kain cetak, keindahan Songket lahir dari struktur tenunan timbul tiga dimensi. Penenun menghitung benang lungsin secara teliti menggunakan bilah lidi/bambu sebelum memasukkan benang emas sehingga motifnya tampak berkilau saat terkena cahaya.'
      },
      {
        id: 'songket-unesco',
        icon: 'gem',
        label: 'Fakta Budaya / UNESCO',
        title: 'Dari Busana Adat ke Gaya Harian',
        summary:
          'Dijuluki "Queen of Fabrics", tradisi Songket diakui sebagai Warisan Budaya Takbenda Indonesia & UNESCO.',
        detail:
          'Dahulu Songket hanya dikenakan pada perhelatan adat agung. Melalui desain Scrunchie berfuring lembut dan Keychain Everyday Tag dari Lokaku, kemewahan Songket kini nyaman dan terjangkau untuk menemani gaya kasual anak muda setiap hari.'
      }
    ],
    motifs: [
      {
        id: 'songket-lepus',
        name: 'Songket Lepus',
        origin: 'Palembang, Sumatera Selatan',
        keywords: ['Kemuliaan', 'Dedikasi Penuh', 'Klasik Agung'],
        meaning:
          '"Lepus" berarti menutupi hampir seluruh bidang kain dengan anyaman benang emas geometris yang rapat dan megah. Melambangkan ketuntasan berkarya, kehormatan, dan kualitas terbaik.',
        lokakuNote:
          'Menjadi inspirasi palet Gold Songket (#947D4D) & Maroon (#862921) pada identitas visual Lokaku.'
      },
      {
        id: 'bungo-pacik',
        name: 'Bungo Pacik',
        origin: 'Sumatera Selatan',
        keywords: ['Keramahan', 'Ketulusan', 'Anggun'],
        meaning:
          'Susunan bunga bintang simetris berpadu benang kapas putih/krem dan emas yang tampak manis tanpa berlebihan. Melambangkan keramahan tutur kata dan keharuman budi pekerti.',
        lokakuNote:
          'Tampil menawan pada Scrunchie Songket Mahkota Emas & Paket Gift SOS Bag Lokaku.'
      },
      {
        id: 'pucuk-rebung',
        name: 'Pucuk Rebung',
        origin: 'Palembang & Minangkabau',
        keywords: ['Pertumbuhan Muda', 'Harapan', 'Kokoh'],
        meaning:
          'Melambangkan tunas bambu muda yang tumbuh lurus ke atas dan lentur menghadapi terpaan angin—simbol semangat generasi muda yang adaptif namun tetap berakar kuat pada budayanya.',
        lokakuNote:
          'Motif geometris segitiga favorit pada ujung Keychain Everyday Wastra Tag.'
      },
      {
        id: 'nago-besaung',
        name: 'Bintang & Nago Besaung',
        origin: 'Warisan Klasik Sumatera',
        keywords: ['Persatuan', 'Keberuntungan', 'Harmoni'],
        meaning:
          'Kisi bintang segi delapan yang saling bertautan harmonis, menyimbolkan sinergi yang saling menguatkan antara pengrajin tradisi dan apresiator muda masa kini.',
        lokakuNote:
          'Diterjemahkan ke tekstur 3D interaktif pada panggung WebGL Lokaku.'
      }
    ],
    careGuide: [
      {
        question: 'Bagaimana cara membersihkan aksesoris berbahan Songket?',
        answer:
          'Gunakan teknik spot-clean: tepuk perlahan area yang kotor menggunakan kain lembap lembut dengan sedikit sabun cair ringan. Hindari menyikat permukaan benang emas agar jalinan tenun tidak terangkat.'
      },
      {
        question: 'Apakah produk Songket boleh diperas kuat atau disetrika panas?',
        answer:
          'Jangan memelintir kain Songket. Bila ingin merapikan lipatan, lapisi bagian atasnya dengan kain katun tipis dan gunakan suhu hangat rendah agar kilau benang metalik tetap terjaga.'
      },
      {
        question: 'Bagaimana agar benang tenun Songket tidak mudah tersangkut?',
        answer:
          'Jauhkan permukaan kain Songket dari perekat velcro kasar, peniti terbuka, atau ujung logam tajam di dalam tas.'
      },
      {
        question: 'Apa tempat penyimpanan terbaik saat tidak dipakai?',
        answer:
          'Simpan kembali di dalam kemasan Plastik OPP bersih atau Kraft SOS Bag Lokaku di tempat kering dan sejuk supaya benang emas serta pengait logam bebas lembap.'
      }
    ]
  }
};

/**
 * Contextual Cuppa Mascot Tips per Scroll Section (Used by js/main.js)
 */
export const CUPPA_SECTION_TIPS = {
  hero: {
    badge: 'Sapa Cuppa',
    message:
      'Halo! Aku Cuppa, sahabat benang bersyal Nusantara. Yuk kenalan sama koleksi Batik & Songket Lokaku!',
    ctaLabel: 'Jelajahi Katalog',
    ctaTarget: '#katalog'
  },
  'showcase-3d': {
    badge: 'Tips 3D Stage',
    message:
      'Coba geser objek 360° di panggung atau klik tombol Scrunchie & SOS Bag untuk lihat detail lipatannya!',
    ctaLabel: 'Mau custom?',
    ctaTarget: '#custom-studio'
  },
  katalog: {
    badge: 'Info Hemat Cuppa',
    message:
      'Beli satuan hemat pakai kemasan OPP Cuppa, atau ambil 4–5 pcs langsung gratis Gift SOS Bag Kraft berpita!',
    ctaLabel: 'Ke Shopee?',
    ctaTarget: 'shopee'
  },
  'custom-studio': {
    badge: 'Studio Custom',
    message:
      'Mau suvenir kepanitiaan, wisuda, atau kado sahabat? Racik gayamu di sini, pesanannya langsung rapi ke WA!',
    ctaLabel: 'Baca cerita Songket?',
    ctaTarget: '#edukasi'
  },
  edukasi: {
    badge: 'Pojok Budaya QR',
    message:
      'Klik keping nama motif seperti Kawung atau Songket Lepus untuk membaca doa baik di balik tiap helai kain!',
    ctaLabel: 'Simulasi QR',
    ctaTarget: 'qr-modal'
  },
  'brand-story': {
    badge: 'Lokal Milikku',
    message:
      'Terima kasih sudah mendukung karya lokal ramah lingkungan! Yuk intip toko resmi Lokaku di Shopee.',
    ctaLabel: 'Belanja di Shopee',
    ctaTarget: 'shopee'
  }
};
